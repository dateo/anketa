#!/usr/bin/env python3
from pathlib import Path
import yaml
import re
import os
import docx
from simplify_docx import simplify

sectionMatch = re.compile(r'\b(([A-Z]{3,})\.(([0-9]+\.)*[0-9]+))\s*([^\r\n]*)$')
emphasisMatch = re.compile(r'\b((DARF|SOLLTEN?|M[UÜ]SS|NICHT|NUR|KEIN)[A-ZÄÖÜß]*)\b')
reRequirement = re.compile(r'([A-Z]{3,}(\.[A\d]+)+)\s(.+?)\s(\([BSH]\))(\s\[([^\]]+)\])?')

PATH_SEPARATOR = '.'
chapters = []

def newMessage(text):
    return [{
        'language': 'de',
        'message': text
    }]

def newChapter(id, title):
  return {
      'id': toId(id),
      'type':  'Section',
      'sectionType': 'Chapter',
      'title': newMessage(id + ': '+title),
      'children': [{
        'id': 'anforderungen',
        'type':  'Matrix',
        'title': newMessage('Anforderungen'),
        'children': []
      }]
  }

def toId(id):
    return id.replace('.', '_').replace('-','_')

def emphasize(match_obj):
    if match_obj.group() is not None:
        return '*' + match_obj.group() + '*'

def appendMessage(current, text):
    text = text.replace('"', 'ˮ')

    text = emphasisMatch.sub(emphasize, text)

    for chapter in chapters:
        text = text.replace(chapter, '*'  + chapter + '*')

    if not 'description' in current:
        current['description'] = newMessage(text)
    else:
        current['description'][0]['message'] = current['description'][0]['message'] + text


documents = []
allRoles = []
currentRoles = []

index = {
    # https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/BSI_Standards/standard_200_1.pdf?__blob=publicationFile&v=2
    # https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/BSI_Standards/standard_200_2.pdf?__blob=publicationFile&v=2
    # https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Zertifizierung-und-Anerkennung/Zertifizierung-von-Managementsystemen/ISO-27001-Basis-IT-Grundschutz/ErteilteZertifikate/iso27001zertifikate_node.html
    'id': 'index',
    'type':  'Section',
    'sectionType': 'Volume',
    'title': newMessage('Index'),
    'children': [
      {
      'id': 'prozesse',
      'type':  'Section',
      'sectionType': 'Chapter',
      'title': newMessage('Prozesse'),
      'children': [
          newChapter('ISMS', 'Sicherheitsmanagement'),
          newChapter('ORP', 'Organisation und Personal'),
          newChapter('CON', 'Konzeption und Vorgehensweise'),
          newChapter('OPS', 'Betrieb'),
          newChapter('DER', 'Detektion und Reaktion')
        ]
      },
      {
      'id': 'systeme',
      'type':  'Section',
      'sectionType': 'Chapter',
      'title': newMessage('Systeme'),
      'children': [
          newChapter('APP','Anwendungen'),
          newChapter('SYS','IT-Systeme'),
          newChapter('IND','Industrielle IT'),
          newChapter('NET','Netze und Kommunikation'),
          newChapter('INF','Infrastruktur'),
        ]
      }
    ]
}

def newControl():
  return {
      'id': 'assessment',
      'type':  'Group',
      'title': newMessage("Assessment"),
      'children': [  {
        'id': 'responsible',
        'type':  'Question',
        'questionType': 'Open',
        'title': newMessage("Verantwortlicher"),
        'fact': {
          'value': 0
        },
        'validator': {
            'type': 'Text',
            'subType': 'Name'
        }},
        {
        'id': 'compliance',
        'type':  'Question',
        'questionType': 'Likert',
        'title': newMessage("Erfüllungsgrad"),
        'options': 'default.options.degree_of_fulfillment_6',
        'fact': {
          'value': 0
        }},
        {
        'id': 'comment',
        'type':  'Question',
        'questionType': 'Open',
        'title': newMessage("Bemerkung"),
        'validator': {
            'type': 'Markdown'
        }}
      ]
  }

def newSubChapter(id, title, requirementLevel):
  section = id.split('.')[0]

  subChapter = {
      'id': toId(id),
      'type':  'Question',
      'questionType': 'Likert',
      'title': newMessage(title),
      'options': 'default.options.protection_level_4',
      'fact': {
       'value': requirementLevel
      }
  }

  for child in index['children']:
    for subChild in child['children']:
      if subChild['id'] == toId(section):
          subChild['children'][0]['children'].append(subChapter)
          break

documents.append(index)

def getRoles(roleList):
    result = []
    for role in roleList:
      if role == 'Rollen':
          role = role
      if role == 'Informationssicherheitsbeauftragte':
          role = 'Informationssicherheitsbeauftragte (ISB)'
      if not role in allRoles:
        allRoles.append(role)
        allRoles.sort()
      if not role in currentRoles:
        currentRoles.append(role)
        currentRoles.sort()

      result.append(role)

    return result


def readDocument(srcFile):
    print('Reading', srcFile)
    # coerce to JSON using the standard options
    simplified = simplify(docx.Document(srcFile), {
                          'ignore-empty-paragraphs': True, 'friendly-names': True})
    sourceElements = simplified['VALUE'][0]['VALUE']

    document = None
    chapter = {}
    sections = []

    subChapters = []
    paragraphs = []
    current = None
    lastWasBullet = False

    for element in sourceElements:

        if element['TYPE'] == 'table':
            tableData = []
            for row in element['VALUE']:
                if row['TYPE'] != 'table-row':
                    continue
                rowData = []
                for cell in row['VALUE']:
                    if cell['TYPE'] != 'table-cell':
                        continue
                    for para in cell['VALUE']:
                        if para['TYPE'] == 'paragraph':
                            for txt in para['VALUE']:
                                if txt['TYPE'] == 'text':
                                    rowData.append(txt['VALUE'])
                                    break
                tableData.append(rowData)

            if len(tableData) > 1:
                tblDef = ''
                for heading in tableData[0]:
                    tblDef += '| ' + heading
                tblDef += ' |\n'
                for heading in tableData[0]:
                    tblDef += '|------'
                tblDef += '|\n'
                for i in range(len(tableData) - 1):
                    rowDef = ''
                    for dataPoint in tableData[i+1]:
                        rowDef += ' | ' + dataPoint
                    rowDef += ' |'
                    tblDef += rowDef.strip() + '\n'
                appendMessage(current, '\n' + tblDef + '\n<br/>\n\n')
                if len(tableData) > 1 and len(tableData[0]) > 1 and tableData[0][1] == 'Rollen':
                    responsibleRoles = getRoles(tableData[1][1].replace(', ', ',').split(','))
                    participatingRoles = getRoles(tableData[2][1].replace(', ', ',').split(','))

                    current['attributes'] = {
                        'responsibleRole': responsibleRoles,
                        'participatingRoles': participatingRoles
                    }


        if element['TYPE'] == 'paragraph':
            paraElem = element['VALUE']
            if hasattr(paraElem, '__len__'):
                cpy = paraElem
                for p in cpy:
                    paraElem = p
                    if paraElem['TYPE'] == 'text':
                        break
#      if paraElem['TYPE'] != 'text':
#        print(paraElem['TYPE'])

            text = str(paraElem['VALUE']).strip()
            styleName = 'Normal'
            if 'style' in element is not None and 'name' in element['style'] is not None:
                styleName = element['style']['name']

        if document is None:
            titleMatch = sectionMatch.match(text)
            document = {
                'id': toId(titleMatch.group(1)),
                'type':  'Section',
                'sectionType': 'Volume',
                'title': newMessage(text),
                'children': sections,
                'expanded': False,
                # 'visible': '{index.'+  titleMatch.group(1).split('.')[0] + '.' + toId(titleMatch.group(1)) + '.value > 0}'
            }
            if document['id'].startswith('ISMS_') or document['id'].startswith('ORP_') or document['id'].startswith('CON_') or document['id'].startswith('OPS_') or document['id'].startswith('DER_'):
                chapter = 'prozesse.'
            else:
                chapter = 'systeme.'
            document['visible'] = '{index.'+ chapter + document['id'].split('_')[0] + '.anforderungen.' + document['id'] + '.value > 0}'
            newSubChapter(titleMatch.group(1), text, 1)
            current = document

        elif styleName == 'heading 1':
            subChapters = []
            chapter = {
                'id': toId(str(len(sections)+1)),
                'type':  'Section',
                'sectionType': 'Chapter',
                'title': newMessage(text),
                'children':  subChapters
            }
            if text.find('Anforderungen') == -1:
                chapter['expanded'] = False
            current = chapter
            sections.append(chapter)

        elif styleName == 'heading 2':
            paragraphs = []
            subChapter = {
                'id': toId(str(len(subChapters)+1)),
                'type':  'Section',
                'sectionType': 'SubChapter',
                'title': newMessage(text),
                'children': paragraphs
            }
            if text.find('Anforderungen') > -1:
                if document['id'].startswith('ISMS_') or document['id'].startswith('ORP_') or document['id'].startswith('CON_') or document['id'].startswith('OPS_') or document['id'].startswith('DER_'):
                    chapter = 'prozesse.'
                else:
                    chapter = 'systeme.'
                if text.find('Basis-Anforderungen') > -1:
                  subChapter['id'] = 'basis'
                  subChapter['navVisible'] = '{index.'+ chapter + document['id'].split('_')[0] + '.anforderungen.' + document['id'] + '.value > 0}'
                if text.find('Standard-Anforderungen') > -1:
                  subChapter['id'] = 'standard'
                  subChapter['navVisible'] = '{index.'+ chapter + document['id'].split('_')[0] + '.anforderungen.' + document['id'] + '.value > 1}'
                if text.find('erhöht') > -1:
                  subChapter['id'] = 'erhoeht'
                  subChapter['navVisible'] = '{index.'+ chapter + document['id'].split('_')[0] + '.anforderungen.' + document['id'] + '.value > 2}'
                subChapter['expanded']: True
            current = subChapter
            subChapters.append(subChapter)
        elif styleName == 'heading 3':
            requirementMatch = reRequirement.match(text)
            reqId = requirementMatch.group(1)
            aPos = reqId.index('A',4)
            if reqId[aPos-1] != '.':
              fixeId = reqId[0:aPos] + '.' + reqId[aPos]
              text = text.replace(reqId, fixeId)
              reqId = fixeId

            text =  reqId+ ' - ' + requirementMatch.group(3)

            paragraph = {
                'id': toId(str(len(paragraphs)+1)),
                'type':  'Section',
                'sectionType': 'Paragraph',
                'title': newMessage(text),
                'attributes': {
                  'id': reqId,
                  'type': requirementMatch.group(4)[1],
                }
            }
            if requirementMatch.group(4) != None:
              grps = requirementMatch.group(4).strip()
              grps = grps[1:len(grps)-1]
              paragraph['attributes']['roles'] = grps.split(',')

            if text.find('ENTFALLEN') != -1:
                paragraph['visible'] = False
            else:
              paragraph['children'] = [newControl()]


            idx = text.index('A')
            if idx > 0:
                paragraph['id'] = text[idx:].split(' ')[0]
            else:
              if titleMatch:
                paragraph['id'] = toId(titleMatch.group(
                    1) + '-' + str(len(paragraphs)+1))
            current = paragraph
            paragraphs.append(paragraph)
        elif styleName == 'Normal':
            if 'style' in element is not None and 'numPr' in element['style'] is not None:
                appendMessage(current, ' * ' + text.strip() + '\n')
                lastWasBullet = True
            else:
                if lastWasBullet:
                    text = '\n' + text.strip()
                    lastWasBullet = False
                else:
                    text = text.strip()

                appendMessage(current, text + '\n\n')
        else:
            print(text)
            print('-----------------')

    if len(currentRoles) > 0 :
      document['attributes'] = {
        'roles': currentRoles.copy()
      }
      currentRoles.clear()
    documents.append(document)


def removeEmptyChildren(current):
    if current is not None and 'children' in current:
        if len(current['children']) == 0:
            del current['children']
        else:
            for child in current['children']:
                removeEmptyChildren(child)

reNumber = re.compile(r'[A-Z]+\.(\d{1,2}).*')
def getSortKey(x):
  name = x.name
  match =  reNumber.match(name)
  return  int(match.group(1))

sections = ['ISMS', 'ORP', 'CCON', 'OPS', 'DER', 'APP', 'SYS', 'IND', 'NET', 'INF']
for section in sections:
  files = sorted(Path('Edition_2023_Word').glob(section + '.*.docx'), key=getSortKey)
  for file in files:
      chapters.append(os.path.splitext(os.path.basename(file))[0])
  for file in files:
      readDocument(file)

# readDocument('Edition_2023_Word/APP.1.1 Office-Produkte.docx')

catalog = {
    'id': 'bsi2023',
    'type': 'Catalog',
    'title': newMessage('BSI Katalog 2023 Edition'),
    'attributes': {
      'roles': allRoles
    },
    'children': documents
}
removeEmptyChildren(catalog)

def str_presenter(dumper, data):
    data = data.strip()
    if '\m' in data or len(data.splitlines()) > 1:  # check for multiline string
        return dumper.represent_scalar('tag:yaml.org,2002:str', data, style='|')
    return dumper.represent_scalar('tag:yaml.org,2002:str', data)


yaml.add_representer(str, str_presenter)
yaml.default_flow_style = False

with open('../bsi2023.yml', 'w') as f:
    f.write(yaml.dump(catalog, sort_keys=False,
            allow_unicode=True, width=100000, line_break='\n'))


with open('../anketa-ui/src/bsi2023.ts', 'w') as f:
    f.write('import { CatalogObject, ComplexFactory, Translation, Link, User } from \'anketa-core\'\n')
    f.write('import { load as ymlLoad } from \'js-yaml\'\n')
    f.write('export class Bsi2023Catalog extends CatalogObject {\n')
    f.write('  private static _instance: Bsi2023Catalog\n\n')

    f.write('  constructor () {\n')
    f.write(
        '    super(\'bsi2023\', new Translation(\'de\', \'BSI Katalog 2023 Edition\'))\n')
    f.write('  }\n\n')

    f.write('  public static get instance (): Bsi2023Catalog {\n')
    f.write('    if (Bsi2023Catalog._instance !== undefined) {\n')
    f.write('      ComplexFactory.registerClass({ name: \'Link\', Constructor: Link as new (init?: any) => Link, form: Link.getForm })\n')
    f.write('      ComplexFactory.registerClass({ name: \'User\', Constructor: User as new (init?: any) => User, form: User.getForm })\n')
    f.write('      return Bsi2023Catalog._instance\n')
    f.write('    }\n')
    f.write('    /* eslint-disable no-useless-escape */\n')
    f.write('    const src = `' + yaml.dump(catalog, sort_keys=False,
            allow_unicode=True, width=100000, line_break='\n') + '`\n')
    f.write('    Bsi2023Catalog._instance = new Bsi2023Catalog()\n')
    f.write('    Bsi2023Catalog._instance.read(ymlLoad(src))\n')
    f.write('    return Bsi2023Catalog._instance\n')
    f.write('  }\n')
    f.write('}\n')
