#!/bin/python3

from openpyxl import load_workbook
import json
import yaml
import re


def col_id(i):
    result = ""
    more = int(i / 26)
    if more > 0: 
        result = chr( more + 64)
    return result + chr( (i+65) - (more * 26))
    

def range_col(start, stop):
    return (col_id(n) for n in range(start, stop + 1))


wb = load_workbook('./data/Audit-Documentation.xlsm')
checklist = wb['Checkliste 27001']

questions = []
messages = []
questionRefs = {}
messageRefs = {}
colMap = {}

hMessages = { }
hQuestions = { }

def hierAdd(target, path, item):
    sepIdx = -1
    key = path
    if "." in path:
        sepIdx = path.index('.')
    else:
        if "-" in path:
            sepIdx = path.index('-')
    if sepIdx > -1:
        key = path[0:sepIdx].strip()
        rest = path[sepIdx+1:].strip()
        if not key in target:
            target[key] = { 
                "type": "Group",
            }
        hierAdd(target[key], rest,item)
    else:
        item["id"] = path
        del item["_id"]
        if "parent" in item:
            del item["parent"]
        target[path] = item


for colId in range_col(0, 27):
    cellId = "%s1" % (colId)
    cell = checklist[cellId]
    colMap[colId] = cell.value


for rowId in range(2, 367):
    question = {
        "_id": rowId,
        "title": {
            "de": None,
            "en": None,
        },
        "attributes": {
        }

    }
    message = {
        "_id": rowId
    }
    for colId in range_col(0, 25):
        cellId = "%s%d" % (colId, rowId)
        cell = checklist[cellId]
        # print("%s -> %s" % (cellId, cell.value) )
        if cell.value:
            match colId:
                case "A":
                    match cell.value:
                        case "SA": 
                            t="system_analysis"
                        case "SA (F)": 
                            t="surveilance"
                        case _: 
                            t = "Group"
                    question["type"] = t
                case "B":
                     if cell.value[0] == "=":
                        line = re.search('(\d+)(?=\))', cell.value)
                        if line:
                            line = line.group()
                            if "%d" % rowId != line:
                                question["parent"] = line;
                case "D":
                    if cell.value[0] == "=":
                        if "$" in cell.value:
                            line = cell.value[4:]
                        else:
                            line = cell.value[2:]
                        if "%d" % rowId !=  line:
                            refCell = questionRefs[line]
                            question["parent"] = line
                            # question["group"]["ref"] = cell.value
                case "C":
                    question["attributes"]["changes"] = cell.value
                case "E":
                    question["attributes"]["section"] = cell.value
                case "F":
                    question["attributes"]["structure"] = cell.value.replace(" ", "")
                case "G":
                    message["de"] = cell.value
                    question["title"]["de"] = cell.value
                case "H":
                    message["en"] = cell.value
                    question["title"]["en"] = cell.value
                case "K":
                    question["_result"] = cell.value
#!                case "L":
#!                   question["marking"] = cell.value
#!                case "M":
#!                    question["maturity"] = cell.value
#                case "W":
#                    if not "headline" in question:
#                        question["headline"] = {}
#                    question["headline"]["de"] = cell.value
#                case "X":
#                    if not "headline" in question:
#                        question["headline"] = {}
#                    question["headline"]["en"] = cell.value
                case "Y":
                    if not "assessment" in question:
                        question["assessment"] = {}
                    question["assessment"]["de"] = cell.value
                case "Z":
                    if not "assessment" in question:
                        question["assessment"] = {}
                    question["assessment"]["en"] = cell.value
 #               case _:
 #                   question["_"+colId] = cell.value
    if rowId == 4:
        question["parent"] = 3
    questionRefs["%d" % rowId] = question
    messageRefs["%d" % rowId] = message
    hierAdd(hQuestions, question["attributes"]["structure"], question)
    hierAdd(hMessages, question["attributes"]["structure"], message)

#print(json.dumps(hMessages, indent=2, ensure_ascii=False))
#print(json.dumps(hQuestions, indent=2, ensure_ascii=False))
 
print(yaml.dump(hQuestions, indent=2, allow_unicode=True))

# print(yaml.dump(hMessages, indent=2, allow_unicode=True))
