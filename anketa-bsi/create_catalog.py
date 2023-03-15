#!/usr/bin/env python3
from pathlib import Path
import yaml
import re
import os
import docx
from simplify_docx import simplify

sectionMatch = re.compile(r'\b(([A-Z]{3})\.(([0-9]+\.)*[0-9]+))\s*([^\r\n]*)$')
emphasisMatch = re.compile(r'\b((DARF|SOLLTEN?|M[UÜ]SS|NICHT)[A-ZÄÖÜß]*)\b')
chapters = []

def newMessage(text):
    return [{
        'language': 'de',
        'message': text
    }]


def emphasize(match_obj):
    if match_obj.group() is not None:
        return "*" + match_obj.group() + "*"

def appendMessage(current, text):
    text = text.replace('"', 'ˮ')

    text = emphasisMatch.sub(emphasize, text)

    for chapter in chapters:
        text = text.replace(chapter, "*"  + chapter + "*")

    if not 'description' in current:
        current['description'] = newMessage(text)
    else:
        current['description'][0]['message'] = current['description'][0]['message'] + text


documents = []


def readDocument(srcFile):
    print("Rading", srcFile)
    # coerce to JSON using the standard options
    simplified = simplify(docx.Document(srcFile), {
                          "ignore-empty-paragraphs": True, "friendly-names": True})
    sourceElements = simplified['VALUE'][0]['VALUE']

    document = None
    chapter = {}
    sections = []

    subChapters = []
    paragraphs = []
    current = None
    lastWasBullet = False

    for element in sourceElements:

        if element["TYPE"] == "table":
            tableData = []
            for row in element["VALUE"]:
                if row["TYPE"] != "table-row":
                    continue
                rowData = []
                for cell in row["VALUE"]:
                    if cell["TYPE"] != "table-cell":
                        continue
                    for para in cell["VALUE"]:
                        if para["TYPE"] == "paragraph":
                            for txt in para["VALUE"]:
                                if txt["TYPE"] == "text":
                                    rowData.append(txt["VALUE"])
                                    break
                tableData.append(rowData)

            if len(tableData) > 1:
                tblDef = ""
                for heading in tableData[0]:
                    tblDef += '| ' + heading
                tblDef += ' |\n'
                for heading in tableData[0]:
                    tblDef += '|------'
                tblDef += '|\n'
                for i in range(len(tableData) - 1):
                    rowDef = ""
                    for dataPoint in tableData[i+1]:
                        rowDef += ' | ' + dataPoint
                    rowDef += ' |'
                    tblDef += rowDef.strip() + '\n'

                appendMessage(current, '\n' + tblDef + '\n<br/>\n\n')

        if element["TYPE"] == "paragraph":
            paraElem = element["VALUE"]
            if hasattr(paraElem, "__len__"):
                cpy = paraElem
                for p in cpy:
                    paraElem = p
                    if paraElem["TYPE"] == "text":
                        break
#      if paraElem["TYPE"] != "text":
#        print(paraElem["TYPE"])

            text = str(paraElem["VALUE"]).strip()
            styleName = "Normal"
            if "style" in element is not None and "name" in element["style"] is not None:
                styleName = element["style"]["name"]

        if document is None:
            titleMatch = sectionMatch.match(text)
            document = {
                'id': titleMatch.group(1),
                'type':  'Section',
                'sectionType': 'Volume',
                'title': newMessage(text),
                'children': sections,
                'expanded': False
            }
            current = document

        elif styleName == 'heading 1':
            subChapters = []
            chapter = {
                'id': str(len(sections)+1),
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
                'id': str(len(subChapters)+1),
                'type':  'Section',
                'sectionType': 'SubChapter',
                'title': newMessage(text),
                'children': paragraphs
            }
            if text.find('Anforderungen') > -1:
                subChapter['expanded']: True
            current = subChapter
            subChapters.append(subChapter)
        elif styleName == 'heading 3':
            paragraph = {
                'id': str(len(paragraphs)+1),
                'type':  'Section',
                'sectionType': 'Paragraph',
                'title': newMessage(text)
            }
            if text.find('ENTFALLEN') != -1:
                paragraph['visible'] = False

            if titleMatch:
                paragraph["id"] = titleMatch.group(
                    1) + "-" + str(len(paragraphs)+1)
            current = paragraph
            paragraphs.append(paragraph)
        elif styleName == 'Normal':
            if "style" in element is not None and "numPr" in element["style"] is not None:
                appendMessage(current, " * " + text.strip() + '\n')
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

    documents.append(document)


def removeEmptyChildren(current):
    if current is not None and "children" in current:
        if len(current["children"]) == 0:
            del current["children"]
        else:
            for child in current["children"]:
                removeEmptyChildren(child)


files = sorted(Path("Edition_2023_Word").glob('???.*.docx'))
for file in files:
    chapters.append(os.path.splitext(os.path.basename(file))[0])
for file in files:
    readDocument(file)

# readDocument('Edition_2023_Word/APP.1.1 Office-Produkte.docx')

catalog = {
    'id': 'bsi2023',
    'type': 'Catalog',
    'title': newMessage('BSI Katalog 2023 Edition'),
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

with open('bsi2023.yml', 'w') as f:
    f.write(yaml.dump(catalog, sort_keys=False,
            allow_unicode=True, width=100000, line_break='\n'))


with open('../anketa-ui/src/bsi2023.ts', 'w') as f:
    f.write('import { Catalog, Translation } from \'anketa-core\'\n')
    f.write('import { load as ymlLoad } from \'js-yaml\'\n\n')
    f.write('export class Bsi2023Catalog extends Catalog {\n')
    f.write('  private static _instance: Bsi2023Catalog\n\n')

    f.write('  constructor () {\n')
    f.write(
        '    super(\'bsi2023\', new Translation(\'de\', \'BSI Katalog 2023 Edition\'))\n')
    f.write('  }\n\n')

    f.write('  public static get instance (): Bsi2023Catalog {\n')
    f.write('    if (Bsi2023Catalog._instance !== undefined) {\n')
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
