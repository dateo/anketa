#!/bin/python3

from openpyxl import load_workbook
import json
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
questionRefs = {}
colMap = {}

for colId in range_col(0, 27):
    cellId = "%s1" % (colId)
    cell = checklist[cellId]
    colMap[colId] = cell.value


for rowId in range(2, 367):
    question = {
        "rowId": rowId
    }
    for colId in range_col(0, 25):
        cellId = "%s%d" % (colId, rowId)
        cell = checklist[cellId]
        # print("%s -> %s" % (cellId, cell.value) )
        if cell.value:
            match colId:
                case "A":
                    question["sig"] = cell.value
                case "B":
                     if cell.value[0] == "=":
                        line = re.search('(\d+)(?=\))', cell.value)
                        if line:
                            line = line.group()
                            if "%d" % rowId !=  line:
                                refCell = questionRefs[line]
                                if refCell and "headline" in refCell:
                                    question["parent_headline"] = refCell["headline"]
                                else:
                                    question["parent_headline"] = {}
                                question["parent_headline"]["ref"] = cell.value
                case "D":
                    if cell.value[0] == "=":
                        if "$" in cell.value:
                            line = cell.value[4:]
                        else:
                            line = cell.value[2:]
                        if "%d" % rowId !=  line:
                            refCell = questionRefs[line]
                            question["parent"] = line
                            if refCell and "headline" in refCell:
                                question["group"] = refCell["headline"]
                            else:
                                question["group"] = {}
                            question["group"]["ref"] = cell.value
                case "C":
                    question["changes"] = cell.value
                case "E":
                    question["section"] = cell.value
                case "F":
                    question["structure"] = cell.value
                case "G":
                    if not "description" in question:
                        question["description"] = {}
                    question["description"]["de"] = cell.value
                case "H":
                    if not "description" in question:
                        question["description"] = {}
                    question["description"]["en"] = cell.value
                case "K":
                    question["_result"] = cell.value
                case "L":
                    question["marking"] = cell.value
                case "M":
                    question["maturity"] = cell.value
                case "W":
                    if not "headline" in question:
                        question["headline"] = {}
                    question["headline"]["de"] = cell.value
                case "X":
                    if not "headline" in question:
                        question["headline"] = {}
                    question["headline"]["en"] = cell.value
                case "Y":
                    if not "assessment" in question:
                        question["assessment"] = {}
                    question["assessment"]["de"] = cell.value
                case "Z":
                    if not "assessment" in question:
                        question["assessment"] = {}
                    question["assessment"]["en"] = cell.value
                case _:
                    question[colId] = cell.value
    questionRefs["%d" % rowId] = question
    questions.append(question)
 
print(json.dumps(questions, indent=2, ensure_ascii=False))
 