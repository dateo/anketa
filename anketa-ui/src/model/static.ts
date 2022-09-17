
export const anketa_catalog_raw = [

]

export const anketa_iso_raw = [
  {
    "_id": 2,
    "type": "group",
    "changes": "c",
    "section": "H1",
    "structure": "4 -0",
    "description": {
      "de": "4 Kontext der Organisation",
      "en": "4 Context of the organization"
    },
    "_I": "Einträge bitte nur hier in den farbig gekennzeichneten Feldern vornehmen ! Eingabe der Audit Nachweise werden automatisch in das Formular PaperPrintout und Det. Bericht übernommen",
    "maturity": "=AVERAGE(M3,M5,M7,M11)",
    "_Q": 2,
    "_S": "V",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "assessment": {
      "de": "Systembegutachtung",
      "en": "Initial assessment"
    }
  },
  {
    "_id": 3,
    "type": "group",
    "parent": "2",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "section": "h",
    "structure": "4.1 -0",
    "description": {
      "de": "4.1 Verständnis der Organisation und ihres Kontexts",
      "en": "4.1 Understanding the organization and its context"
    },
    "_I": "Write your results only here within the coloured fields ! Your documentation of audit evidence will be copied automatically to spreadsheet PaperPrintout and Det.Report!",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M4)),\"\",SUBTOTAL(101,M4))",
    "_Q": 3,
    "_S": "NA",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    },
    "assessment": {
      "de": "Begutachtung zur Systemförderung",
      "en": "Advancement assessment"
    }
  },
  {
    "_id": 4,
    "type": "system_analysis",
    "parent": "3",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "section": "r",
    "structure": "4.1 -1",
    "description": {
      "de": "Die Organisation muss ermitteln, welche externen und internen Aspekte für ihren Zweck relevant sind und sich auf ihre Fähigkeit auswirken, die beabsichtigten Ergebnisse ihres Informationssicherheitsmanagementsystems zu erreichen.",
      "en": "The organization shall determine external and internal issues that are relevant to its purpose and that affect its ability to achieve the intended outcome(s) of its information security management system."
    },
    "marking": "=IF(K4=\"\",\"\",(IF(K4=0,\"not audited\",IF(K4=1,\"\",IF(K4=2,\"V\",IF(K4=3,\"NA\",IF(K4=4,\"HA\",IF(K4=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K4=\"\",0,(IF(K4=1,1,(IF(K4=2,0.8,(IF(K4=3,0.5,IF(K4=4,0,(IF(K4=0,1,(IF(K4=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K4>0,M4,\"x\")",
    "_Q": 4,
    "_S": "HA",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    },
    "assessment": {
      "de": "Wiederholungsbegutachtung",
      "en": "Re-assessment"
    }
  },
  {
    "_id": 5,
    "type": "group",
    "parent": "2",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "changes": "n",
    "section": "h",
    "structure": "4.2 -0",
    "description": {
      "de": "4.2 Berücksichtigung der Bedürfnisse und Erwartungen interessierter Parteien",
      "en": "4.2 Understanding the needs and expectations of interested parties"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M6)),\"\",SUBTOTAL(101,M6))",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$5"
    },
    "assessment": {
      "de": "Nachbegutachtung",
      "en": "Follow-up assessment"
    }
  },
  {
    "_id": 6,
    "type": "system_analysis",
    "parent": "5",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$5"
    },
    "section": "r",
    "structure": "4.2 -1",
    "description": {
      "de": "Die Organisation muss Folgendes ermitteln: a) interessierte Parteien, die im Hinblick auf das Informationssicherheitsmanagementsystem relevant sind; und b) die Forderungen dieser interessierten Parteien in Bezug auf die Informationssicherheit.",
      "en": "The organization shall determine:\na) interested parties that are relevant to the information security management system; and\nb) the requirements of these interested parties relevant to information security."
    },
    "marking": "=IF(K6=\"\",\"\",(IF(K6=0,\"not audited\",IF(K6=1,\"\",IF(K6=2,\"V\",IF(K6=3,\"NA\",IF(K6=4,\"HA\",IF(K6=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K6=\"\",0,(IF(K6=1,1,(IF(K6=2,0.8,(IF(K6=3,0.5,IF(K6=4,0,(IF(K6=0,1,(IF(K6=\"n.a.\",1,\"\"))))))))))))",
    "_Q": "n.a.",
    "assessment": {
      "de": "Vorbegutachtung",
      "en": "Pre-assessment"
    }
  },
  {
    "_id": 7,
    "type": "group",
    "parent": "2",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "changes": "n",
    "section": "h",
    "structure": "4.3 -0",
    "description": {
      "de": "4.3 Festlegung des Geltungsbereichs des Informationssicherheitsmanagementsystems",
      "en": "4.3 Determining the scope of the information security management system"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M8:M10)),\"\",SUBTOTAL(101,M8:M10))",
    "_P": "=IF(K7>0,M7,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$7"
    }
  },
  {
    "_id": 8,
    "type": "system_analysis",
    "parent": "7",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$7"
    },
    "section": "r",
    "structure": "4.3 -1",
    "description": {
      "de": "Die Organisation muss die Grenzen und die Anwendbarkeit des Informationssicherheitsmanagementsystems festlegen und damit seinen Geltungsbereich bestimmen.",
      "en": "The organization shall determine the boundaries and applicability of the information security management system to establish its scope."
    },
    "marking": "=IF(K8=\"\",\"\",(IF(K8=0,\"not audited\",IF(K8=1,\"\",IF(K8=2,\"V\",IF(K8=3,\"NA\",IF(K8=4,\"HA\",IF(K8=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K8=\"\",0,(IF(K8=1,1,(IF(K8=2,0.8,(IF(K8=3,0.5,IF(K8=4,0,(IF(K8=0,1,(IF(K8=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K8>0,M8,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 9,
    "type": "system_analysis",
    "parent": "7",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$7"
    },
    "section": "r",
    "structure": "4.3 -2",
    "description": {
      "de": "Bei der Festlegung des Geltungsbereichs muss die Organisation Folgendes berücksichtigen: a) die in 4.1 genannten externen und internen Aspekte; b) die in 4.2 genannten Anforderungen; und c) Schnittstellen und Abhängigkeitverhältnisse zwischen Tätigkeiten, die von der Organisation selbst durchgeführt werden, und Tätigkeiten anderer Organisationen.",
      "en": "When determining this scope, the organization shall consider:\na) the external and internal issues referred to in 4.1;\nb) the requirements referred to in 4.2; and\nc) interfaces and dependencies between activities performed by the organization, and those that are performed by other organizations."
    },
    "marking": "=IF(K9=\"\",\"\",(IF(K9=0,\"not audited\",IF(K9=1,\"\",IF(K9=2,\"V\",IF(K9=3,\"NA\",IF(K9=4,\"HA\",IF(K9=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K9=\"\",0,(IF(K9=1,1,(IF(K9=2,0.8,(IF(K9=3,0.5,IF(K9=4,0,(IF(K9=0,1,(IF(K9=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K9>0,M9,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 10,
    "type": "system_analysis",
    "parent": "7",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$7"
    },
    "section": "r",
    "structure": "4.3 -3",
    "description": {
      "de": "Der Geltungsbereich muss als dokumentierte Information verfügbar sein.",
      "en": "The scope shall be available as documented information."
    },
    "marking": "=IF(K10=\"\",\"\",(IF(K10=0,\"not audited\",IF(K10=1,\"\",IF(K10=2,\"V\",IF(K10=3,\"NA\",IF(K10=4,\"HA\",IF(K10=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K10=\"\",0,(IF(K10=1,1,(IF(K10=2,0.8,(IF(K10=3,0.5,IF(K10=4,0,(IF(K10=0,1,(IF(K10=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K10>0,M10,\"x\")",
    "_S": 1,
    "_T": 2,
    "_U": 3,
    "_V": 4,
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 11,
    "type": "group",
    "parent": "2",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "section": "h",
    "structure": "4.4 -0",
    "description": {
      "de": "4.4 Informationssicherheitsmanagementsystem",
      "en": "4.4 Information security management system"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M12)),\"\",SUBTOTAL(101,M12))",
    "_P": "=IF(K11>0,M11,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$11"
    }
  },
  {
    "_id": 12,
    "type": "surveilance",
    "parent": "11",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$2,$H$2)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$11"
    },
    "section": "r",
    "structure": "4.4 -1",
    "description": {
      "de": "Die Organisation muss ein Informationssicherheitsmanagementsystem gemäß den Anforderungen dieser Internationalen Norm einrichten, implementieren, aufrechterhalten und laufend verbessern.",
      "en": "The organization shall establish, implement, maintain and continually improve an information security management system, in accordance with the requirements of this International Standard."
    },
    "marking": "=IF(K12=\"\",\"\",(IF(K12=0,\"not audited\",IF(K12=1,\"\",IF(K12=2,\"V\",IF(K12=3,\"NA\",IF(K12=4,\"HA\",IF(K12=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K12=\"\",0,(IF(K12=1,1,(IF(K12=2,0.8,(IF(K12=3,0.5,IF(K12=4,0,(IF(K12=0,1,(IF(K12=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K12>0,M12,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 13,
    "type": "group",
    "changes": "c",
    "section": "H1",
    "structure": "5 -0",
    "description": {
      "de": "5 Führung",
      "en": "5 Leadership"
    },
    "maturity": "=AVERAGE(M14,M16,M19)",
    "_P": "=IF(K13>0,M13,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$13,$H$13)"
    }
  },
  {
    "_id": 14,
    "type": "group",
    "parent": "13",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$13,$H$13)"
    },
    "changes": "n",
    "section": "h",
    "structure": "5.1 -0",
    "description": {
      "de": "5.1 Führung und Engagement",
      "en": "5.1 Leadership and commitment"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M15)),\"\",SUBTOTAL(101,M15))",
    "_P": "=IF(K14>0,M14,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$14"
    }
  },
  {
    "_id": 15,
    "type": "surveilance",
    "parent": "14",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$13,$H$13)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$14"
    },
    "section": "r",
    "structure": "5.1 -1",
    "description": {
      "de": "Die Leitung muss durch folgende Maßnahmen ihre Führung und ihr Engagement in Bezug auf das Informationssicherheitsmanagementsystem demonstrieren: a) Sicherstellung, dass eine Informationssicherheitspolitik und Informationssicherheitsziele vorgegeben werden und mit der strategischen Ausrichtung der Organisation vereinbar sind; b) Sicherstellung, dass die Anforderungen im Rahmen des Informationssicherheitsmanagementsystem in die Prozesse der Organisation integriert werden; c) Sicherstellung, dass die für das Informationssicherheitsmanagementsystem erforderlichen Ressourcen bereitstehen; d) Kommunikation der Bedeutung eines effektiven Informationssicherheitsmanagements sowie der Einhaltung der Anforderungen im Rahmen des Informationssicherheitsmanagementsystems; e) Sicherstellung, dass mit dem Informationssicherheitsmanagementsystem die beabsichtigten Ergebnisse erzielt werden; f) Führung und Unterstützung von Personen, damit diese einen Beitrag zur Wirksamkeit des Informationssicherheitsmanagementsystems leisten; g) Förderung der laufenden Verbesserung; und h) Unterstützung anderer relevanter Führungskräfte bei der Demonstration ihrer Führung im jeweiligen Zuständigkeitsbereich.",
      "en": "Top management shall demonstrate leadership and commitment with respect to the information security management system by:\na) ensuring the information security policy and the information security objectives are established and are compatible with the strategic direction of the organization;\nb) ensuring the integration of the information security management system requirements into the organization's processes;\nc) ensuring that the resources needed for the information security management system are available;\nd) communicating the importance of effective information security management and of conforming to the information security management system requirements;\ne) ensuring that the information security management system achieves its intended outcome(s);\nf) directing and supporting persons to contribute to the effectiveness of the information security management system;\ng) promoting continual improvement; and) supporting other relevant management roles to demonstrate their leadership as it applies to their areas of responsibility."
    },
    "marking": "=IF(K15=\"\",\"\",(IF(K15=0,\"not audited\",IF(K15=1,\"\",IF(K15=2,\"V\",IF(K15=3,\"NA\",IF(K15=4,\"HA\",IF(K15=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K15=\"\",0,(IF(K15=1,1,(IF(K15=2,0.8,(IF(K15=3,0.5,IF(K15=4,0,(IF(K15=0,1,(IF(K15=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K15>0,M15,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 16,
    "type": "group",
    "parent": "13",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$13,$H$13)"
    },
    "changes": "c",
    "section": "h",
    "structure": "5.2 -0",
    "description": {
      "de": "5.2 Politik",
      "en": "5.2 Policy"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M17:M18)),\"\",SUBTOTAL(101,M17:M18))",
    "_P": "=IF(K16>0,M16,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$16"
    }
  },
  {
    "_id": 17,
    "type": "system_analysis",
    "parent": "16",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$13,$H$13)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$16"
    },
    "section": "r",
    "structure": "5.2 -1",
    "description": {
      "de": "Die Leitung muss eine Informationssicherheitspolitik vorgeben, die folgende Eigenschaften aufweist: a) Eignung für den Zweck der Organisation; b) Einbeziehung von Informationssicherheitszielen (siehe 6.2) oder Bereitstellung eines Frameworks zur Vorgabe von Sicherheitszielen; c) Einbeziehung einer Verpflichtung zur Einhaltung von anwendbaren Anforderungen in Bezug auf die Informationssicherheit; und d) Einbeziehung einer Verpflichtung zur laufenden Verbesserung des Informationssicherheitsmanagementsystems. ",
      "en": "Top management shall establish an information security policy that:\na) is appropriate to the purpose of the organization;\nb) includes information security objectives (see 6.2) or provides the framework for setting information security objectives;\nc) includes a commitment to satisfy applicable requirements related to information security; and\nd) includes a commitment to continual improvement of the information security management system."
    },
    "marking": "=IF(K17=\"\",\"\",(IF(K17=0,\"not audited\",IF(K17=1,\"\",IF(K17=2,\"V\",IF(K17=3,\"NA\",IF(K17=4,\"HA\",IF(K17=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K17=\"\",0,(IF(K17=1,1,(IF(K17=2,0.8,(IF(K17=3,0.5,IF(K17=4,0,(IF(K17=0,1,(IF(K17=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K17>0,M17,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 18,
    "type": "surveilance",
    "parent": "16",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$13,$H$13)"
    },
    "changes": "c",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$16"
    },
    "section": "r",
    "structure": "5.2 -2",
    "description": {
      "de": "Die Informationssicherheitspolitik muss: e) als dokumentierte Information verfügbar sein; f) innerhalb der Organisation bekannt gemacht werden; und g) ggf. interessierten Parteien zur Verfügung stehen.",
      "en": "The information security policy shall:\ne) be available as documented information;\nf) be communicated within the organization; and\ng) be available to interested parties, as appropriate."
    },
    "marking": "=IF(K18=\"\",\"\",(IF(K18=0,\"not audited\",IF(K18=1,\"\",IF(K18=2,\"V\",IF(K18=3,\"NA\",IF(K18=4,\"HA\",IF(K18=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K18=\"\",0,(IF(K18=1,1,(IF(K18=2,0.8,(IF(K18=3,0.5,IF(K18=4,0,(IF(K18=0,1,(IF(K18=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K18>0,M18,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 19,
    "type": "group",
    "parent": "13",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$13,$H$13)"
    },
    "section": "h",
    "structure": "5.3 -0",
    "description": {
      "de": "5.3 Organisatorische Rollen, Zuständigkeiten und Befugnisse",
      "en": "5.3 Organizational roles, responsibilities and authorities"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M20:M21)),\"\",SUBTOTAL(101,M20:M21))",
    "_P": "=IF(K19>0,M19,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$19"
    }
  },
  {
    "_id": 20,
    "type": "surveilance",
    "parent": "19",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$13,$H$13)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$19"
    },
    "section": "r",
    "structure": "5.3 -1",
    "description": {
      "de": "Die Leitung muss sicherstellen, dass die Zuständigkeiten und Befugnisse von Rollen, die für die Informationssicherheit relevant sind, zugewiesen und kommuniziert werden.",
      "en": "Top management shall ensure that the responsibilities and authorities for roles relevant to information security are assigned and communicated."
    },
    "marking": "=IF(K20=\"\",\"\",(IF(K20=0,\"not audited\",IF(K20=1,\"\",IF(K20=2,\"V\",IF(K20=3,\"NA\",IF(K20=4,\"HA\",IF(K20=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K20=\"\",0,(IF(K20=1,1,(IF(K20=2,0.8,(IF(K20=3,0.5,IF(K20=4,0,(IF(K20=0,1,(IF(K20=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K20>0,M20,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 21,
    "type": "system_analysis",
    "parent": "19",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$13,$H$13)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$19"
    },
    "section": "r",
    "structure": "5.3 -2",
    "description": {
      "de": "Die Leitung muss Zuständigkeiten und Befugnisse für folgende Aspekte zuweisen: a) Sicherstellung, dass das Informationssicherheitsmanagementsystem den Anforderungen dieser Internationalen Norm entspricht; und b) Berichterstattung zur Leistung des Informationssicherheitsmanagementsystems gegenüber der Leitung.",
      "en": "Top management shall assign the responsibility and authority for:\na) ensuring that the information security management system conforms to the requirements of this International Standard; and\nb) reporting on the performance of the information security management system to top management."
    },
    "marking": "=IF(K21=\"\",\"\",(IF(K21=0,\"not audited\",IF(K21=1,\"\",IF(K21=2,\"V\",IF(K21=3,\"NA\",IF(K21=4,\"HA\",IF(K21=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K21=\"\",0,(IF(K21=1,1,(IF(K21=2,0.8,(IF(K21=3,0.5,IF(K21=4,0,(IF(K21=0,1,(IF(K21=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K21>0,M21,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 22,
    "type": "group",
    "changes": "n",
    "section": "H1",
    "structure": "6 -0",
    "description": {
      "de": "6 Planung",
      "en": "6 Planning"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M23,M33)),\"\",(SUBTOTAL(101,M23,M33)))",
    "_P": "=IF(#REF!>0,M22,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    }
  },
  {
    "_id": 23,
    "type": "group",
    "parent": "22",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "section": "h",
    "structure": "6.1 -0",
    "description": {
      "de": "6.1 Maßnahmen zum Umgang mit Risiken und Chancen",
      "en": "6.1 Actions to address risks and opportunities"
    },
    "marking": "=IF(K22=\"\",\"\",(IF(K22=0,\"not audited\",IF(K22=1,\"\",IF(K22=2,\"V\",IF(K22=3,\"NA\",IF(K22=4,\"HA\",IF(K22=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M24,M27)",
    "_P": "=IF(K22>0,M23,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 24,
    "type": "group",
    "parent": "22",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "section": "h",
    "structure": "6.1.1-0",
    "description": {
      "de": "6.1.1 Allgemeines",
      "en": "6.1.1 General"
    },
    "marking": "=IF(K24=\"\",\"\",(IF(K24=0,\"not audited\",IF(K24=1,\"\",IF(K24=2,\"V\",IF(K24=3,\"NA\",IF(K24=4,\"HA\",IF(K24=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M25:M26)),\"\",SUBTOTAL(101,M25:M26))",
    "_P": "=IF(K24>0,M24,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$24"
    }
  },
  {
    "_id": 25,
    "type": "system_analysis",
    "parent": "24",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$24"
    },
    "section": "r",
    "structure": "6.1.1-1",
    "description": {
      "de": "Bei der Planung des Informationssicherheitsmanagementsystems muss die Organisation die unter 4.1 genannten Aspekte sowie die unter 4.2 genannten Anforderungen berücksichtigen und ermitteln, auf welche Risiken und Chancen zu achten sein wird, um Folgendes zu erreichen: a) Sicherstellung, dass mit dem Informationssicherheitsmanagementsystem die beabsichtigten Ergebnisse erzielt werden können; b) Vorbeugung oder Abschwächung unerwünschter Auswirkungen; und c) laufende Verbesserung.",
      "en": "When planning for the information security management system, the organization shall consider the issues referred to in 4.1 and the requirements referred to in 4.2 and determine the risks and opportunities that need to be addressed to:\na) ensure the information security management system can achieve its intended outcome(s); \nb) prevent, or reduce, undesired effects; and \nc) achieve continual improvement."
    },
    "marking": "=IF(K25=\"\",\"\",(IF(K25=0,\"not audited\",IF(K25=1,\"\",IF(K25=2,\"V\",IF(K25=3,\"NA\",IF(K25=4,\"HA\",IF(K25=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K25=\"\",0,(IF(K25=1,1,(IF(K25=2,0.8,(IF(K25=3,0.5,IF(K25=4,0,(IF(K25=0,1,(IF(K25=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K25>0,M25,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 26,
    "type": "system_analysis",
    "parent": "24",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$24"
    },
    "section": "r",
    "structure": "6.1.1-2",
    "description": {
      "de": "Die Organisation muss Folgendes planen: d) Maßnahmen zum Umgang mit Risiken und Chancen; und e) Möglichkeiten zur 1) Integration und Einbeziehung dieser Maßnahmen in die eigenen Informationssicherheitsmanagementprozesse; und 2) Auswertung der Wirksamkeit dieser Maßnahmen.",
      "en": "The organization shall plan:\nd) actions to address these risks and opportunities; and\ne) how to integrate and implement these actions into its information security management system processes; and evaluate the effectiveness of these actions."
    },
    "marking": "=IF(K26=\"\",\"\",(IF(K26=0,\"not audited\",IF(K26=1,\"\",IF(K26=2,\"V\",IF(K26=3,\"NA\",IF(K26=4,\"HA\",IF(K26=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K26=\"\",0,(IF(K26=1,1,(IF(K26=2,0.8,(IF(K26=3,0.5,IF(K26=4,0,(IF(K26=0,1,(IF(K26=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K26>0,M26,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 27,
    "type": "group",
    "parent": "22",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "section": "h",
    "structure": "6.1.2-0",
    "description": {
      "de": "6.1.2 Informationssicherheitsrisikobeurteilung",
      "en": "6.1.2 Information security risk assessment"
    },
    "marking": "=IF(K27=\"\",\"\",(IF(K27=0,\"not audited\",IF(K27=1,\"\",IF(K27=2,\"V\",IF(K27=3,\"NA\",IF(K27=4,\"HA\",IF(K27=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M28:M29)),\"\",SUBTOTAL(101,M28:M29))",
    "_P": "=IF(K27>0,M27,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$27"
    }
  },
  {
    "_id": 28,
    "type": "surveilance",
    "parent": "27",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$27"
    },
    "section": "r",
    "structure": "6.1.2-1",
    "description": {
      "de": "Die Organisation muss einen Prozess zur Informationssicherheitsrisikobeurteilung festlegen, der Folgendes bewirkt: a) Einrichtung und Aufrechterhaltung von Informationssicherheitsrisikokriterien einschließlich 1) Risikoakzeptanzkriterien; 2) Festlegung der Kriterien für eine Durchführung von Informationssicherheitsrisikobeurteilungen; und b) Sicherstellung, dass wiederholte Informationssicherheitsrisikobeurteilungen zu konsistenten, aussagekräftigen und vergleichbaren Ergebnisse führen. c) Ermittlung der Informationssicherheitsrisiken. 1) Anwendung des Informationssicherheitsrisikobeurteilungsprozesses zur Ermittlung von Risiken bei Verlust der Vertraulichkeit, Integrität und Verfügbarkeit von Informationen innerhalb des Geltungsbereichs des ISMS. 2) Ermittlung der Risikoeigentümer. d) Analyse der Informationssicherheitsrisiken. 1) Beurteilen der potenziellen Auswirkungen bei Eintritt der gemäß 6.1.1 e) 1) ermittelten Risiken. 2) Beurteilen der realistischen Wahrscheinlichkeiten des Eintretens der gemäß 6.1.1 e) 1) ermittelten Risiken. 3) Festlegen der Risikostufen. e) Bewertung der Informationssicherheitsrisiken. 1) Vergleichen der Ergebnisse der Risikoanalyse mit den in 6.1.2 a) festgelegten Risikokriterien und 2) Festlegen von Prioritäten bezüglich des Umgangs mit diesen Risiken.",
      "en": "The organization shall define and apply an information security risk assessment process that:\na) establishes and maintains information security risk criteria that include:1) the risk acceptance criteria; and 2) criteria for performing information security risk assessments;\nb) ensures that repeated information security risk assessments produce consistent, valid and comparable results;\nc) identifies the information security risks:1) apply the information security risk assessment process to identify risks associated with the loss of confidentiality, integrity and availability for information within the scope of the information security management system; and2) identify the risk owners;\nd) analyses the information security risks:1) assess the potential consequences that would result if the risks identified in 6.1.2 c) 1) were to materialize;2) assess the realistic likelihood of the occurrence of the risks identified in 6.1.2 c) 1); and3) determine the levels of risk;\ne) evaluates the information security risks:1) compare the results of risk analysis with the risk criteria established in 6.1.2 a); and2) prioritize the analysed risks for risk treatment."
    },
    "marking": "=IF(K28=\"\",\"\",(IF(K28=0,\"not audited\",IF(K28=1,\"\",IF(K28=2,\"V\",IF(K28=3,\"NA\",IF(K28=4,\"HA\",IF(K28=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K28=\"\",0,(IF(K28=1,1,(IF(K28=2,0.8,(IF(K28=3,0.5,IF(K28=4,0,(IF(K28=0,1,(IF(K28=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K28>0,M28,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 29,
    "type": "surveilance",
    "parent": "27",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$27"
    },
    "section": "r",
    "structure": "6.1.2-2",
    "description": {
      "de": "Die Organisation muss dokumentierte Informationen über den Informationssicherheitsrisikobeurteilungsprozess aufbewahren.",
      "en": "The organization shall retain documented information about the information security risk assessment process."
    },
    "marking": "=IF(K29=\"\",\"\",(IF(K29=0,\"not audited\",IF(K29=1,\"\",IF(K29=2,\"V\",IF(K29=3,\"NA\",IF(K29=4,\"HA\",IF(K29=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K29=\"\",0,(IF(K29=1,1,(IF(K29=2,0.8,(IF(K29=3,0.5,IF(K29=4,0,(IF(K29=0,1,(IF(K29=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K29>0,M29,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 30,
    "type": "group",
    "parent": "22",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "section": "h",
    "structure": "6.1.3-0",
    "description": {
      "de": "6.1.3 Informationssicherheitsrisikobehandlung",
      "en": "6.1.3 Information security risk treatment"
    },
    "marking": "=IF(K30=\"\",\"\",(IF(K30=0,\"not audited\",IF(K30=1,\"\",IF(K30=2,\"V\",IF(K30=3,\"NA\",IF(K30=4,\"HA\",IF(K30=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M31:M32)),\"\",SUBTOTAL(101,M31:M32))",
    "_P": "=IF(K30>0,M30,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$30"
    }
  },
  {
    "_id": 31,
    "type": "surveilance",
    "parent": "30",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$30"
    },
    "section": "r",
    "structure": "6.1.3-1",
    "description": {
      "de": "Die Organisation muss einen Prozess für die Informationssicherheitsrisikobehandlung festlegen, der Folgendes bewirkt: a) Auswahl angemessener Optionen für die Sicherheitsrisikobehandlung unter Berücksichtigung der Ergebnisse der Risikobewertung; b) Festlegung aller Maßnahmen, die zur Implementierung der gewählten Optionen für die Sicherheitsrisikobehandlung erforderlich sind; c) Vergleichen der gemäß 6.1.3 b) festgelegten Maßnahmen mit den Maßnahmen in Anhang A und Vergewisserung, dass keine notwendigen Überwachungsmaßnahmen ausgelassen wurden;d) Erstellung einer Erklärung zur Anwendung, die die erforderlichen Maßnahmen (siehe 6.1.3 a), b) und c)) und Gründe für deren Einbeziehung enthält (egal, ob sie implementiert werden oder nicht) sowie Gründe für die Nichteinbeziehung von Maßnahmen in Anhang A. e) Formulierung eines Plans für die Informationssicherheitsrisikobehandlung; f) Einholung einer Genehmigung des Plans für die Informationssicherheitsrisikobehandlung seitens der Risikoeigentümer sowie deren Akzeptanz der verbleibenden Informationssicherheitsrisiken.",
      "en": "The organization shall define and apply an information security risk treatment process to:\na) select appropriate information security risk treatment options, taking account of the risk assessment results;\nb) determine all controls that are necessary to implement the information security risk treatment option(s) chosen;\nc) compare the controls determined in 6.1.3 b) above with those in Annex A and verify that no necessary controls have been omitted;\nd) produce a Statement of Applicability that contains the necessary controls (see 6.1.3 b) and c)) and justification for inclusions, whether they are implemented or not, and the justification for exclusions of controls from Annex A;\ne) formulate an information security risk treatment plan; and\nf) obtain risk owners’ approval of the information security risk treatment plan and acceptance of the residual information security risks. The organization shall retain documented information about the information security risk treatment process.\n"
    },
    "marking": "=IF(K31=\"\",\"\",(IF(K31=0,\"not audited\",IF(K31=1,\"\",IF(K31=2,\"V\",IF(K31=3,\"NA\",IF(K31=4,\"HA\",IF(K31=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K31=\"\",0,(IF(K31=1,1,(IF(K31=2,0.8,(IF(K31=3,0.5,IF(K31=4,0,(IF(K31=0,1,(IF(K31=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K31>0,M31,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 32,
    "type": "surveilance",
    "parent": "30",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$30"
    },
    "section": "r",
    "structure": "6.1.3-2",
    "description": {
      "de": "Die Organisation muss dokumentierte Informationen über den Prozess zur Informationssicherheitsrisikobehandlung aufbewahren.",
      "en": "The organization shall retain documented information about the information security risk treatment process."
    },
    "marking": "=IF(K32=\"\",\"\",(IF(K32=0,\"not audited\",IF(K32=1,\"\",IF(K32=2,\"V\",IF(K32=3,\"NA\",IF(K32=4,\"HA\",IF(K32=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K32=\"\",0,(IF(K32=1,1,(IF(K32=2,0.8,(IF(K32=3,0.5,IF(K32=4,0,(IF(K32=0,1,(IF(K32=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K32>0,M32,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 33,
    "type": "group",
    "parent": "22",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "section": "h",
    "structure": "6.2-0",
    "description": {
      "de": "6.2 Informationssicherheitsziele und Pläne für deren Erreichung",
      "en": "6.2 Information security objectives and planning to achieve them"
    },
    "marking": "=IF(K33=\"\",\"\",(IF(K33=0,\"not audited\",IF(K33=1,\"\",IF(K33=2,\"V\",IF(K33=3,\"NA\",IF(K33=4,\"HA\",IF(K33=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M34:M37)),\"\",SUBTOTAL(101,M34:M37))",
    "_P": "=IF(K33>0,M33,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$33"
    }
  },
  {
    "_id": 34,
    "type": "system_analysis",
    "parent": "33",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$33"
    },
    "section": "r",
    "structure": "6.2-1",
    "description": {
      "de": "Die Organisation muss in relevanten Funktionen und auf relevanten Ebenen Informationssicherheitsziele festlegen.",
      "en": "The organization shall establish information security objectives at relevant functions and levels."
    },
    "marking": "=IF(K34=\"\",\"\",(IF(K34=0,\"not audited\",IF(K34=1,\"\",IF(K34=2,\"V\",IF(K34=3,\"NA\",IF(K34=4,\"HA\",IF(K34=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K34=\"\",0,(IF(K34=1,1,(IF(K34=2,0.8,(IF(K34=3,0.5,IF(K34=4,0,(IF(K34=0,1,(IF(K34=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K34>0,M34,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 35,
    "type": "system_analysis",
    "parent": "33",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$33"
    },
    "section": "r",
    "structure": "6.2-2",
    "description": {
      "de": "Diese Informationssicherheitsziele müssen: a) mit der Informationssicherheitspolitik konsistent sein; b) messbar sein (falls praktikabel); c) unter Berücksichtigung der anwendbaren Informationssicherheitsanforderungen, der Risikoeinschätzung und der Ergebnisse des Umgangs mit diesen Risiken festgelegt werden; d) kommuniziert werden, und e) ggf. aktualisiert werden.",
      "en": "The information security objectives shall:\na) be consistent with the information security policy;\nb) be measurable (if practicable);\nc) take into account applicable information security requirements, and risk assessment and risk\ntreatment results;\nd) be communicated; and\ne) be updated as appropriate."
    },
    "maturity": "=IF(K35=\"\",0,(IF(K35=1,1,(IF(K35=2,0.8,(IF(K35=3,0.5,IF(K35=4,0,(IF(K35=0,1,(IF(K35=\"n.a.\",1,\"\"))))))))))))"
  },
  {
    "_id": 36,
    "type": "system_analysis",
    "parent": "33",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$33"
    },
    "section": "r",
    "structure": "6.2-2",
    "description": {
      "de": "Die Organisation muss dokumentierte Informationen über die Informationssicherheitsziele aufbewahren.",
      "en": "The organization shall retain documented information on the information security objectives."
    },
    "marking": "=IF(K36=\"\",\"\",(IF(K36=0,\"not audited\",IF(K36=1,\"\",IF(K36=2,\"V\",IF(K36=3,\"NA\",IF(K36=4,\"HA\",IF(K36=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K36=\"\",0,(IF(K36=1,1,(IF(K36=2,0.8,(IF(K36=3,0.5,IF(K36=4,0,(IF(K36=0,1,(IF(K36=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K36>0,M36,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 37,
    "type": "system_analysis",
    "parent": "33",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$22,$H$22)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$33"
    },
    "section": "r",
    "structure": "6.2-3",
    "description": {
      "de": "Bei der Planung, wie die Informationssicherheitsziele erreicht werden sollen, muss die Organisation Folgendes ermitteln: f) zu ergreifende Maßnahmen; g) erforderliche Ressourcen; h) zuständige Personen; i) Frist bis zum Abschluss; und j) Verfahren zur Auswertung der Ergebnisse.",
      "en": "When planning how to achieve its information security objectives, the organization shall determine:\nf) what will be done;\ng) what resources will be required;\nh) who will be responsible;\ni) when it will be completed; and\nj) how the results will be evaluated."
    },
    "marking": "=IF(K37=\"\",\"\",(IF(K37=0,\"not audited\",IF(K37=1,\"\",IF(K37=2,\"V\",IF(K37=3,\"NA\",IF(K37=4,\"HA\",IF(K37=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K37=\"\",0,(IF(K37=1,1,(IF(K37=2,0.8,(IF(K37=3,0.5,IF(K37=4,0,(IF(K37=0,1,(IF(K37=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K37>0,M37,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 38,
    "type": "group",
    "changes": "n",
    "section": "H1",
    "structure": "7 -0",
    "description": {
      "de": "7 Unterstützung",
      "en": "7 Support"
    },
    "marking": "=IF(K38=\"\",\"\",(IF(K38=0,\"not audited\",IF(K38=1,\"\",IF(K38=2,\"V\",IF(K38=3,\"NA\",IF(K38=4,\"HA\",IF(K38=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M39,M41,M43,M45,M48)",
    "_P": "=IF(K38>0,M38,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    }
  },
  {
    "_id": 39,
    "type": "group",
    "parent": "38",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "section": "h",
    "structure": "7.1 -0",
    "description": {
      "de": "7.1 Ressourcen",
      "en": "7.1 Resources"
    },
    "marking": "=IF(K39=\"\",\"\",(IF(K39=0,\"not audited\",IF(K39=1,\"\",IF(K39=2,\"V\",IF(K39=3,\"NA\",IF(K39=4,\"HA\",IF(K39=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M40)),\"\",SUBTOTAL(101,M40))",
    "_P": "=IF(K39>0,M39,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$39"
    }
  },
  {
    "_id": 40,
    "type": "system_analysis",
    "parent": "39",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$39"
    },
    "section": "r",
    "structure": "7.1 -1",
    "description": {
      "de": "Die Organisation muss die zur Einrichtung, Implementierung, Aufrechterhaltung und laufenden Verbesserung des Informationssicherheitsmanagementsystems erforderlichen Ressourcen ermitteln und bereitstellen.",
      "en": "The organization shall determine and provide the resources needed for the establishment, implementation, maintenance and continual improvement of the information security management system."
    },
    "maturity": "=IF(K40=\"\",0,(IF(K40=1,1,(IF(K40=2,0.8,(IF(K40=3,0.5,IF(K40=4,0,(IF(K40=0,1,(IF(K40=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 41,
    "type": "group",
    "parent": "38",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "section": "h",
    "structure": "7.2 -0",
    "description": {
      "de": "7.2 Kompetenz",
      "en": "7.2 Competence"
    },
    "marking": "=IF(K41=\"\",\"\",(IF(K41=0,\"not audited\",IF(K41=1,\"\",IF(K41=2,\"V\",IF(K41=3,\"NA\",IF(K41=4,\"HA\",IF(K41=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M42)),\"\",SUBTOTAL(101,M42))",
    "_P": "=IF(K41>0,M41,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$41"
    }
  },
  {
    "_id": 42,
    "type": "surveilance",
    "parent": "41",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$41"
    },
    "section": "r",
    "structure": "7.2 -1",
    "description": {
      "de": "Die Organisation muss Folgendes leisten: a) Ermittlung der erforderlichen Kompetenzen sowie deren Überwachung, die sich auf die Leistung im Bereich der Informationssicherheit auswirken können; b) Sicherstellung, dass diese Personen durch angemessene Ausbildung, Schulung oder Erfahrung über die erforderlichen Kompetenzen verfügen; c) ggf. Einleitung von Maßnahmen zur Aneignung der erforderlichen Kompetenzen und Auswertung der Wirksamkeit dieser Maßnahmen; und d) Aufbewahrung entsprechender dokumentierter Informationen als Kompetenznachweis.",
      "en": "The organization shall:\na) determine the necessary competence of person(s) doing work under its control that affects its information security performance;\nb) ensure that these persons are competent on the basis of appropriate education, training, or experience;\nc) where applicable, take actions to acquire the necessary competence, and evaluate the effectiveness of the actions taken; and\nd) retain appropriate documented information as evidence of competence."
    },
    "marking": "=IF(K42=\"\",\"\",(IF(K42=0,\"not audited\",IF(K42=1,\"\",IF(K42=2,\"V\",IF(K42=3,\"NA\",IF(K42=4,\"HA\",IF(K42=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K42=\"\",0,(IF(K42=1,1,(IF(K42=2,0.8,(IF(K42=3,0.5,IF(K42=4,0,(IF(K42=0,1,(IF(K42=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K42>0,M42,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 43,
    "type": "group",
    "parent": "38",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "changes": "n",
    "section": "h",
    "structure": "7.3 -0",
    "description": {
      "de": "7.3 Bewusstsein",
      "en": "7.3 Awareness"
    },
    "marking": "=IF(K43=\"\",\"\",(IF(K43=0,\"not audited\",IF(K43=1,\"\",IF(K43=2,\"V\",IF(K43=3,\"NA\",IF(K43=4,\"HA\",IF(K43=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M44)),\"\",SUBTOTAL(101,M44))",
    "_P": "=IF(K43>0,M43,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$43"
    }
  },
  {
    "_id": 44,
    "type": "surveilance",
    "parent": "43",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$43"
    },
    "section": "r",
    "structure": "7.3 -1",
    "description": {
      "de": "Bei den Personen, die Arbeiten im Rahmen des der Tätigkeiten dieses Managementsystems verrichten, muss Bewusstsein hinsichtlich der folgenden Punkte herrschen: a) Informationssicherheitspolitik b) der eigene Beitrag zur Wirksamkeit des Informationssicherheitsmanagementsystems einschließlich der Vorteile einer besseren Leistung im Bereich der Informationssicherheit; und c) der Auswirkungen eines Verstoßes gegen die Anforderungen des Informationssicherheitsmanagementsystems.",
      "en": "Persons doing work under the organization’s control shall be aware of:\na) the information security policy;\nb) their contribution to the effectiveness of the information security management system, including the benefits of improved information security performance; and\nc) the implications of not conforming with the information security management system requirements."
    },
    "marking": "=IF(K44=\"\",\"\",(IF(K44=0,\"not audited\",IF(K44=1,\"\",IF(K44=2,\"V\",IF(K44=3,\"NA\",IF(K44=4,\"HA\",IF(K44=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K44=\"\",0,(IF(K44=1,1,(IF(K44=2,0.8,(IF(K44=3,0.5,IF(K44=4,0,(IF(K44=0,1,(IF(K44=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K44>0,M44,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 45,
    "type": "group",
    "parent": "38",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "changes": "n",
    "section": "h",
    "structure": "7.4 -0",
    "description": {
      "de": "7.4 Kommunikation",
      "en": "7.4 Communication"
    },
    "marking": "=IF(K45=\"\",\"\",(IF(K45=0,\"not audited\",IF(K45=1,\"\",IF(K45=2,\"V\",IF(K45=3,\"NA\",IF(K45=4,\"HA\",IF(K45=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M46:M47)),\"\",SUBTOTAL(101,M46:M47))",
    "_P": "=IF(K45>0,M45,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$45"
    }
  },
  {
    "_id": 46,
    "type": "system_analysis",
    "parent": "45",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$45"
    },
    "section": "r",
    "structure": "7.4 -1",
    "description": {
      "de": "Die Organisation muss ermitteln, welcher Bedarf an interner und externer Kommunikation zum Informationssicherheitsmanagement besteht bzgl. a) Inhalt der Kommunikation; b) Zeitpunkt der Kommunikation; c) Adressaten der Kommunikation;",
      "en": "The organization shall determine the need for internal and external communications relevant to the information security management system including:\na) on what to communicate;\nb) when to communicate; \nc) with whom to communicate;"
    },
    "marking": "=IF(K46=\"\",\"\",(IF(K46=0,\"not audited\",IF(K46=1,\"\",IF(K46=2,\"V\",IF(K46=3,\"NA\",IF(K46=4,\"HA\",IF(K46=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K46=\"\",0,(IF(K46=1,1,(IF(K46=2,0.8,(IF(K46=3,0.5,IF(K46=4,0,(IF(K46=0,1,(IF(K46=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K46>0,M46,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 47,
    "type": "system_analysis",
    "parent": "45",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$45"
    },
    "section": "r",
    "structure": "7.4 -2",
    "description": {
      "de": "Hierbei muss Folgendes berücksichtigt werden: d) Kommunikationsverantwortliche; und e) Kommunikationsprozesse und deren Beeinflussung.",
      "en": "d) who shall communicate; and \ne) the processes by which communication shall be effected."
    },
    "marking": "=IF(K47=\"\",\"\",(IF(K47=0,\"not audited\",IF(K47=1,\"\",IF(K47=2,\"V\",IF(K47=3,\"NA\",IF(K47=4,\"HA\",IF(K47=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K47=\"\",0,(IF(K47=1,1,(IF(K47=2,0.8,(IF(K47=3,0.5,IF(K47=4,0,(IF(K47=0,1,(IF(K47=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K47>0,M47,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 48,
    "type": "group",
    "parent": "38",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "section": "h",
    "structure": "7.5 -0",
    "description": {
      "de": "7.5 Dokumentierte Informationen",
      "en": "7.5 Documented information"
    },
    "marking": "=IF(K48=\"\",\"\",(IF(K48=0,\"not audited\",IF(K48=1,\"\",IF(K48=2,\"V\",IF(K48=3,\"NA\",IF(K48=4,\"HA\",IF(K48=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M49,M51,M53)",
    "_P": "=IF(K48>0,M48,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 49,
    "type": "group",
    "parent": "38",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "section": "h",
    "structure": "7.5.1-0",
    "description": {
      "de": "7.5.1 Allgemeines",
      "en": "7.5.1 General"
    },
    "marking": "=IF(K49=\"\",\"\",(IF(K49=0,\"not audited\",IF(K49=1,\"\",IF(K49=2,\"V\",IF(K49=3,\"NA\",IF(K49=4,\"HA\",IF(K49=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M50)),\"\",SUBTOTAL(101,M50))",
    "_P": "=IF(K49>0,M49,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$49"
    }
  },
  {
    "_id": 50,
    "type": "system_analysis",
    "parent": "49",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$49"
    },
    "section": "r",
    "structure": "7.5.1-1",
    "description": {
      "de": "Das Informationssicherheitsmanagementsystem der Organisation muss Folgendes umfassen: a) gemäß dieser Internationalen Norm erforderliche dokumentierte Informationen; und b) von der Organisation als für die Wirksamkeit des Informationssicherheitsmanagementsystems erforderlich befundene dokumentierte Informationen.",
      "en": "The organization’s information security management system shall include:\na) documented information required by this International Standard; and \nb) documented information determined by the organization as being necessary for the effectiveness of the information security management system."
    },
    "maturity": "=IF(K50=\"\",0,(IF(K50=1,1,(IF(K50=2,0.8,(IF(K50=3,0.5,IF(K50=4,0,(IF(K50=0,1,(IF(K50=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 51,
    "type": "group",
    "parent": "38",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "section": "h",
    "structure": "7.5.2-0",
    "description": {
      "de": "7.5.2 Erstellung und Aktualisierung",
      "en": "7.5.2 Creating and updating"
    },
    "marking": "=IF(K51=\"\",\"\",(IF(K51=0,\"not audited\",IF(K51=1,\"\",IF(K51=2,\"V\",IF(K51=3,\"NA\",IF(K51=4,\"HA\",IF(K51=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M52)),\"\",SUBTOTAL(101,M52))",
    "_P": "=IF(K51>0,M51,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$51"
    }
  },
  {
    "_id": 52,
    "type": "surveilance",
    "parent": "51",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$51"
    },
    "section": "r",
    "structure": "7.5.2-1",
    "description": {
      "de": "Bei der Erstellung und Aktualisierung der dokumentierten Informationen muss die Organisation Folgendes sicherstellen: a) angemessene Kennzeichnung und Beschreibung (z. B. Titel, Datum, Autor oder Referenznummer); b) angemessenes Format (z. B. Sprache, Software-Version, Grafik) und Medium (z. B. Papier, elektronisches Medium); und c) Freigabe und Bewertung der Angemessenheit und Tauglichkeit.",
      "en": "When creating and updating documented information the organization shall ensure appropriate:\na) identification and description (e.g. a title, date, author, or reference number);\nb) format (e.g. language, software version, graphics) and media (e.g. paper, electronic); and\nc) review and approval for suitability and adequacy."
    },
    "marking": "=IF(K52=\"\",\"\",(IF(K52=0,\"not audited\",IF(K52=1,\"\",IF(K52=2,\"V\",IF(K52=3,\"NA\",IF(K52=4,\"HA\",IF(K52=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K52=\"\",0,(IF(K52=1,1,(IF(K52=2,0.8,(IF(K52=3,0.5,IF(K52=4,0,(IF(K52=0,1,(IF(K52=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K52>0,M52,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 53,
    "type": "group",
    "parent": "38",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "section": "h",
    "structure": "7.5.3-0",
    "description": {
      "de": "7.5.3 Überwachung der dokumentierten Informationen",
      "en": "7.5.3 Control of documented information"
    },
    "marking": "=IF(K53=\"\",\"\",(IF(K53=0,\"not audited\",IF(K53=1,\"\",IF(K53=2,\"V\",IF(K53=3,\"NA\",IF(K53=4,\"HA\",IF(K53=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M54:M56)),\"\",SUBTOTAL(101,M54:M56))",
    "_P": "=IF(K53>0,M53,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$53"
    }
  },
  {
    "_id": 54,
    "type": "surveilance",
    "parent": "53",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$53"
    },
    "section": "r",
    "structure": "7.5.3-1",
    "description": {
      "de": "Die gemäß dem Informationssicherheitsmanagementsystem und dieser Internationalen Norm erforderlichen dokumentierten Informationen müssen überwacht werden, damit Folgendes sichergestellt ist: a) Verfügbarkeit und Eignung für deren Einsatzzweck und Verwendung b) angemessener Schutz (z. B. vor Verlust der Vertraulichkeit, unsachgemäße Verwendung oder Verlust der Integrität).",
      "en": "Documented information required by the information security management system and by this International Standard shall be controlled to ensure:\na) it is available and suitable for use, where and when it is needed; and\nb) it is adequately protected (e.g. from loss of confidentiality, improper use, or loss of integrity)."
    },
    "marking": "=IF(K54=\"\",\"\",(IF(K54=0,\"not audited\",IF(K54=1,\"\",IF(K54=2,\"V\",IF(K54=3,\"NA\",IF(K54=4,\"HA\",IF(K54=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K54=\"\",0,(IF(K54=1,1,(IF(K54=2,0.8,(IF(K54=3,0.5,IF(K54=4,0,(IF(K54=0,1,(IF(K54=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K54>0,M54,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 55,
    "type": "surveilance",
    "parent": "53",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$53"
    },
    "section": "r",
    "structure": "7.5.3-2",
    "description": {
      "de": "Zur Überwachung der dokumentierten Informationen müssen die Organisationen je nach Bedarf die folgenden Tätigkeiten berücksichtigen: c) Verteilung, Zugriff, Abruf und Verwendung; d) Lagerung und Erhaltung, einschließlich Erhaltung der Gültigkeit; e) Überwachung von Änderungen (z. B. VersionsÜberwachung); und f) Aufbewahrung und Entsorgung.",
      "en": "For the control of documented information, the organization shall address the following activities, as applicable:\nc) distribution, access, retrieval and use;\nd) storage and preservation, including the preservation of legibility;\ne) control of changes (e.g. version control); and\nf) retention and disposition."
    },
    "marking": "=IF(K55=\"\",\"\",(IF(K55=0,\"not audited\",IF(K55=1,\"\",IF(K55=2,\"V\",IF(K55=3,\"NA\",IF(K55=4,\"HA\",IF(K55=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K55=\"\",0,(IF(K55=1,1,(IF(K55=2,0.8,(IF(K55=3,0.5,IF(K55=4,0,(IF(K55=0,1,(IF(K55=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K55>0,M55,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 56,
    "type": "surveilance",
    "parent": "53",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$38,$H$38)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$53"
    },
    "section": "r",
    "structure": "7.5.3-3",
    "description": {
      "de": "Dokumentierte Informationen aus externer Quelle, die von der Organisation als für die Planung und den Betrieb des Informationssicherheitsmanagementsystems für erforderlich befunden wurde, müssen entsprechend gekennzeichnet und überwacht werden.",
      "en": "Documented information of external origin, determined by the organization to be necessary for the planning and operation of the information security management system, shall be identified as appropriate, and controlled."
    },
    "marking": "=IF(K56=\"\",\"\",(IF(K56=0,\"not audited\",IF(K56=1,\"\",IF(K56=2,\"V\",IF(K56=3,\"NA\",IF(K56=4,\"HA\",IF(K56=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K56=\"\",0,(IF(K56=1,1,(IF(K56=2,0.8,(IF(K56=3,0.5,IF(K56=4,0,(IF(K56=0,1,(IF(K56=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K56>0,M56,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 57,
    "type": "group",
    "changes": "n",
    "section": "H1",
    "structure": "8 -0",
    "description": {
      "de": "8 Betrieb",
      "en": "8 Operation"
    },
    "marking": "=IF(K57=\"\",\"\",(IF(K57=0,\"not audited\",IF(K57=1,\"\",IF(K57=2,\"V\",IF(K57=3,\"NA\",IF(K57=4,\"HA\",IF(K57=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M58,M64,M67)",
    "_P": "=IF(K57>0,M57,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    }
  },
  {
    "_id": 58,
    "type": "group",
    "parent": "57",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "section": "h",
    "structure": "8.1 -0",
    "description": {
      "de": "8.1 Planung des Betriebes und -Überwachung",
      "en": "8.1 Operational planning and control"
    },
    "marking": "=IF(K58=\"\",\"\",(IF(K58=0,\"not audited\",IF(K58=1,\"\",IF(K58=2,\"V\",IF(K58=3,\"NA\",IF(K58=4,\"HA\",IF(K58=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M59:M63)),\"\",SUBTOTAL(101,M59:M63))",
    "_P": "=IF(K58>0,M58,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 59,
    "type": "system_analysis",
    "parent": "57",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "section": "r",
    "structure": "8.1 -1",
    "description": {
      "de": "Die Organisation muss die für die Einhaltung der Informationssicherheit sowie für die Implementierung der gemäß 6.1 festgelegten Maßnahmen erforderlichen Prozesse planen, implementieren und überwachen. ",
      "en": "The organization shall plan, implement and control the processes needed to meet information security requirements, and to implement the actions determined in 6.1. "
    },
    "marking": "=IF(K59=\"\",\"\",(IF(K59=0,\"not audited\",IF(K59=1,\"\",IF(K59=2,\"V\",IF(K59=3,\"NA\",IF(K59=4,\"HA\",IF(K59=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K59=\"\",0,(IF(K59=1,1,(IF(K59=2,0.8,(IF(K59=3,0.5,IF(K59=4,0,(IF(K59=0,1,(IF(K59=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K59>0,M59,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 60,
    "type": "system_analysis",
    "parent": "57",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "section": "r",
    "structure": "8.1 -2",
    "description": {
      "de": "Darüber hinaus muss die Organisation Pläne für das Erreichen der gemäß 6.2 festgelegten Informationssicherheitsziele implementieren.",
      "en": "The organization shall also implement plans to achieve information security objectives determined in 6.2."
    },
    "maturity": "=IF(K60=\"\",0,(IF(K60=1,1,(IF(K60=2,0.8,(IF(K60=3,0.5,IF(K60=4,0,(IF(K60=0,1,(IF(K60=\"n.a.\",1,\"\"))))))))))))"
  },
  {
    "_id": 61,
    "type": "surveilance",
    "parent": "57",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "section": "r",
    "structure": "8.1 -3",
    "description": {
      "de": "Die Organisation muss die dokumentierten Informationen so weit wie erforderlich aufbewahren, damit Gewissheit herrscht, dass die Prozesse wie geplant umgesetzt wurden.",
      "en": "The organization shall keep documented information to the extent necessary to have confidence that the processes have been carried out as planned."
    },
    "marking": "=IF(K61=\"\",\"\",(IF(K61=0,\"not audited\",IF(K61=1,\"\",IF(K61=2,\"V\",IF(K61=3,\"NA\",IF(K61=4,\"HA\",IF(K61=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K61=\"\",0,(IF(K61=1,1,(IF(K61=2,0.8,(IF(K61=3,0.5,IF(K61=4,0,(IF(K61=0,1,(IF(K61=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K61>0,M61,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 62,
    "type": "surveilance",
    "parent": "57",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "section": "r",
    "structure": "8.1 -4",
    "description": {
      "de": "Die Organisation muss planmäßige Änderungen überwachen und die Auswirkungen ungeplanter Änderungen prüfen sowie ggf. Maßnahmen zur Minimierung eventueller negativer Rückwirkungen ergreifen.",
      "en": "The organization shall control planned changes and review the consequences of unintended changes, taking action to mitigate any adverse effects, as necessary."
    },
    "marking": "=IF(K62=\"\",\"\",(IF(K62=0,\"not audited\",IF(K62=1,\"\",IF(K62=2,\"V\",IF(K62=3,\"NA\",IF(K62=4,\"HA\",IF(K62=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K62=\"\",0,(IF(K62=1,1,(IF(K62=2,0.8,(IF(K62=3,0.5,IF(K62=4,0,(IF(K62=0,1,(IF(K62=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K62>0,M62,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 63,
    "type": "surveilance",
    "parent": "57",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "section": "r",
    "structure": "8.1 -5",
    "description": {
      "de": "Die Organisation muss sicherstellen, dass ausgelagerte Prozesse festgelegt und überwacht werden.",
      "en": "The organization shall ensure that outsourced processes are determined and controlled."
    },
    "marking": "=IF(K63=\"\",\"\",(IF(K63=0,\"not audited\",IF(K63=1,\"\",IF(K63=2,\"V\",IF(K63=3,\"NA\",IF(K63=4,\"HA\",IF(K63=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K63=\"\",0,(IF(K63=1,1,(IF(K63=2,0.8,(IF(K63=3,0.5,IF(K63=4,0,(IF(K63=0,1,(IF(K63=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K63>0,M63,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 64,
    "type": "group",
    "parent": "57",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "section": "h",
    "structure": "8.2 -0",
    "description": {
      "de": "8.2 Informationssicherheitsrisikobewertung",
      "en": "8.2 Information security risk assessment"
    },
    "marking": "=IF(K64=\"\",\"\",(IF(K64=0,\"not audited\",IF(K64=1,\"\",IF(K64=2,\"V\",IF(K64=3,\"NA\",IF(K64=4,\"HA\",IF(K64=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M65:M66)),\"\",SUBTOTAL(101,M65:M66))",
    "_P": "=IF(K64>0,M64,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$64"
    }
  },
  {
    "_id": 65,
    "type": "system_analysis",
    "parent": "64",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$64"
    },
    "section": "r",
    "structure": "8.2 -1",
    "description": {
      "de": "Die Organisation muss in geplanten Abständen oder bei erheblichen geplanten oder aufgetretenen Änderungen eine Informationssicherheitsrisikobewertung vornehmen. Dabei sind die unter 6.1.2 festgelegten Kriterien zu berücksichtigen.",
      "en": "The organization shall perform information security risk assessments at planned intervals or when significant changes are proposed or occur, taking account of the criteria established in 6.1.2 a)."
    },
    "marking": "=IF(K65=\"\",\"\",(IF(K65=0,\"not audited\",IF(K65=1,\"\",IF(K65=2,\"V\",IF(K65=3,\"NA\",IF(K65=4,\"HA\",IF(K65=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K65=\"\",0,(IF(K65=1,1,(IF(K65=2,0.8,(IF(K65=3,0.5,IF(K65=4,0,(IF(K65=0,1,(IF(K65=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K65>0,M65,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 66,
    "type": "surveilance",
    "parent": "64",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$64"
    },
    "section": "r",
    "structure": "8.2 -2",
    "description": {
      "de": "Die Organisation muss die dokumentierten Informationen zu den Ergebnissen von Informationssicherheitsrisikobewertungen aufbewahren.",
      "en": "The organization shall retain documented information of the results of the information security risk assessments."
    },
    "marking": "=IF(K66=\"\",\"\",(IF(K66=0,\"not audited\",IF(K66=1,\"\",IF(K66=2,\"V\",IF(K66=3,\"NA\",IF(K66=4,\"HA\",IF(K66=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K66=\"\",0,(IF(K66=1,1,(IF(K66=2,0.8,(IF(K66=3,0.5,IF(K66=4,0,(IF(K66=0,1,(IF(K66=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K66>0,M66,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 67,
    "type": "group",
    "parent": "57",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "section": "h",
    "structure": "8.3 -0",
    "description": {
      "de": "8.3 Informationssicherheitsrisikobehandlung",
      "en": "8.3 Information security risk treatment"
    },
    "marking": "=IF(K67=\"\",\"\",(IF(K67=0,\"not audited\",IF(K67=1,\"\",IF(K67=2,\"V\",IF(K67=3,\"NA\",IF(K67=4,\"HA\",IF(K67=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M68:M69)),\"\",SUBTOTAL(101,M68:M69))",
    "_P": "=IF(K67>0,M67,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$67"
    }
  },
  {
    "_id": 68,
    "type": "system_analysis",
    "parent": "67",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$67"
    },
    "section": "r",
    "structure": "8.3 -1",
    "description": {
      "de": "Die Organisation muss einen Plan für die Informationssicherheitsrisikobehandlung implementieren.",
      "en": "The organization shall implement the information security risk treatment plan."
    },
    "marking": "=IF(K68=\"\",\"\",(IF(K68=0,\"not audited\",IF(K68=1,\"\",IF(K68=2,\"V\",IF(K68=3,\"NA\",IF(K68=4,\"HA\",IF(K68=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K68=\"\",0,(IF(K68=1,1,(IF(K68=2,0.8,(IF(K68=3,0.5,IF(K68=4,0,(IF(K68=0,1,(IF(K68=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K68>0,M68,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 69,
    "type": "surveilance",
    "parent": "67",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$57,$H$57)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$67"
    },
    "section": "r",
    "structure": "8.3 -2",
    "description": {
      "de": "Die Organisation muss die dokumentierten Informationen zu den Ergebnissen der Informationssicherheitsrisikobehandlung aufbewahren.",
      "en": "The organization shall retain documented information of the results of the information security risk treatment."
    },
    "marking": "=IF(K69=\"\",\"\",(IF(K69=0,\"not audited\",IF(K69=1,\"\",IF(K69=2,\"V\",IF(K69=3,\"NA\",IF(K69=4,\"HA\",IF(K69=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K69=\"\",0,(IF(K69=1,1,(IF(K69=2,0.8,(IF(K69=3,0.5,IF(K69=4,0,(IF(K69=0,1,(IF(K69=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K69>0,M69,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 70,
    "type": "group",
    "changes": "n",
    "section": "H1",
    "structure": "9 -0",
    "description": {
      "de": "9 Leistungsauswertung",
      "en": "9 Performance evaluation"
    },
    "marking": "=IF(K70=\"\",\"\",(IF(K70=0,\"not audited\",IF(K70=1,\"\",IF(K70=2,\"V\",IF(K70=3,\"NA\",IF(K70=4,\"HA\",IF(K70=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M71,M75,M79)",
    "_P": "=IF(K70>0,M70,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    }
  },
  {
    "_id": 71,
    "type": "group",
    "parent": "70",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "changes": "n",
    "section": "h",
    "structure": "9.1 -0",
    "description": {
      "de": "9.1 Überwachung, Messung, Analyse und Auswertung",
      "en": "9.1 Monitoring, measurement, analysis and evaluation"
    },
    "marking": "=IF(K71=\"\",\"\",(IF(K71=0,\"not audited\",IF(K71=1,\"\",IF(K71=2,\"V\",IF(K71=3,\"NA\",IF(K71=4,\"HA\",IF(K71=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M72:M74)),\"\",SUBTOTAL(101,M72:M74))",
    "_P": "=IF(K71>0,M71,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$71"
    }
  },
  {
    "_id": 72,
    "type": "surveilance",
    "parent": "71",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$71"
    },
    "section": "r",
    "structure": "9.1 -1",
    "description": {
      "de": "Die Organisation muss die Leistung des Informationssicherheitssystems und die Wirksamkeit des Informationssicherheitsmanagementsystems auswerten.",
      "en": "The organization shall evaluate the information security performance and the effectiveness of the information security management system."
    },
    "maturity": "=IF(K72=\"\",0,(IF(K72=1,1,(IF(K72=2,0.8,(IF(K72=3,0.5,IF(K72=4,0,(IF(K72=0,1,(IF(K72=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 73,
    "type": "system_analysis",
    "parent": "71",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$71"
    },
    "section": "r",
    "structure": "9.1 -2",
    "description": {
      "de": "Die Organisation muss Folgendes ermitteln: a) notwendige zu überwachende und zu messende Aspekte einschließlich der Informationssicherheitsprozesse und Maßnahmen; b) die Methoden zur Überwachung, Messung, Analyse und Auswertung (je nach Bedarf) zur Sicherstellung aussagekräftiger Ergebnisse; c) den Zeitpunkt der Überwachung und Messung; d) die für die Überwachung und Messung zuständigen Personen; e) den Zeitpunkt für die Analyse und Auswertung der Ergebnisse aus Überwachung und Messung; und f) die für Analyse und Auswertung zuständigen Personen.",
      "en": "The organization shall determine:\na) what needs to be monitored and measured, including information security processes and controls;\nb) the methods for monitoring, measurement, analysis and evaluation, as applicable, to ensure valid results;\nc) when the monitoring and measuring shall be performed;\nd) who shall monitor and measure;\ne) when the results from monitoring and measurement shall be analysed and evaluated; and\nf) who shall analyse and evaluate these results.\n"
    },
    "marking": "=IF(K73=\"\",\"\",(IF(K73=0,\"not audited\",IF(K73=1,\"\",IF(K73=2,\"V\",IF(K73=3,\"NA\",IF(K73=4,\"HA\",IF(K73=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K73=\"\",0,(IF(K73=1,1,(IF(K73=2,0.8,(IF(K73=3,0.5,IF(K73=4,0,(IF(K73=0,1,(IF(K73=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K73>0,M73,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 74,
    "type": "surveilance",
    "parent": "71",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "changes": "c",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$71"
    },
    "section": "r",
    "structure": "9.1 -3",
    "description": {
      "de": "Die Organisation muss angemessene dokumentierte Informationen zum Nachweis der Überwachungs- und Messergebnisse aufbewahren.",
      "en": "The organization shall retain appropriate documented information as evidence of the monitoring and measurement results."
    },
    "marking": "=IF(K74=\"\",\"\",(IF(K74=0,\"not audited\",IF(K74=1,\"\",IF(K74=2,\"V\",IF(K74=3,\"NA\",IF(K74=4,\"HA\",IF(K74=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K74=\"\",0,(IF(K74=1,1,(IF(K74=2,0.8,(IF(K74=3,0.5,IF(K74=4,0,(IF(K74=0,1,(IF(K74=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K74>0,M74,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 75,
    "type": "group",
    "parent": "70",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "section": "h",
    "structure": "9.2 -0",
    "description": {
      "de": "9.2 Internes Audit",
      "en": "9.2 Internal audit"
    },
    "marking": "=IF(K75=\"\",\"\",(IF(K75=0,\"not audited\",IF(K75=1,\"\",IF(K75=2,\"V\",IF(K75=3,\"NA\",IF(K75=4,\"HA\",IF(K75=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M76:M78)),\"\",SUBTOTAL(101,M76:M78))",
    "_P": "=IF(K75>0,M75,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$75"
    }
  },
  {
    "_id": 76,
    "type": "surveilance",
    "parent": "75",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$75"
    },
    "section": "r",
    "structure": "9.2 -1",
    "description": {
      "de": "Die Organisation muss in geplanten Abständen interne Audits abhalten, um Informationen über folgende Eigenschaften des Informationssicherheitsmanagementsystems zu erhalten: a) Konformität mit 1) den eigenen Anforderungen der Organisation in Bezug auf ihr Informationssicherheitsmanagementsystem; und 2) den Anforderungen dieser Internationalen Norm; b) Effektive Implementierung und Aufrechterhaltung.",
      "en": "The organization shall conduct internal audits at planned intervals to provide information on whether the information security management system:\na) conforms to1) the organization’s own requirements for its information security management system; and2) the requirements of this International Standard;\nb) is effectively implemented and maintained."
    },
    "marking": "=IF(K76=\"\",\"\",(IF(K76=0,\"not audited\",IF(K76=1,\"\",IF(K76=2,\"V\",IF(K76=3,\"NA\",IF(K76=4,\"HA\",IF(K76=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K76=\"\",0,(IF(K76=1,1,(IF(K76=2,0.8,(IF(K76=3,0.5,IF(K76=4,0,(IF(K76=0,1,(IF(K76=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K76>0,M76,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 77,
    "type": "system_analysis",
    "parent": "75",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$75"
    },
    "section": "r",
    "structure": "9.2 -2",
    "description": {
      "de": "Die Organisation muss Folgendes leisten: c) Planung, Festlegung, Implementierung und Aufrechterhaltung eines Auditprogramms, das Aspekte wie Methode, Häufigkeit, Verfahren, Zuständigkeiten, Planungsanforderungen und Berichterstattung beinhaltet. ",
      "en": "The organization shall:\nc) plan, establish, implement and maintain an audit programme(s), including the frequency, methods, responsibilities, planning requirements and reporting. The audit programme(s) shall take into consideration the importance of the processes concerned and the results of previous audits;"
    },
    "marking": "=IF(K77=\"\",\"\",(IF(K77=0,\"not audited\",IF(K77=1,\"\",IF(K77=2,\"V\",IF(K77=3,\"NA\",IF(K77=4,\"HA\",IF(K77=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K77=\"\",0,(IF(K77=1,1,(IF(K77=2,0.8,(IF(K77=3,0.5,IF(K77=4,0,(IF(K77=0,1,(IF(K77=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K77>0,M77,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 78,
    "type": "system_analysis",
    "parent": "75",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$75"
    },
    "section": "r",
    "structure": "9.2 -3",
    "description": {
      "de": "Im Auditprogramm muss die Bedeutung der betroffenen Prozesse und der Ergebnisse vorangegangener Audits berücksichtigt werden; d) Festlegung der Auditkriterien und der Geltungsbereich jedes Audits; e) Auswahl der Auditoren und Durchführung von Audits zur Sicherstellung der Objektivität und Unparteilichkeit im Auditprozess; f) Sicherstellung, dass Audit-Ergebnisse der relevanten Leitung gemeldet werden; und g) Aufbewahrung dokumentierter Informationen als Nachweis des Auditprogramms und der Auditergebnisse.",
      "en": "d) define the audit criteria and scope for each audit;\ne) select auditors and conduct audits that ensure objectivity and the impartiality of the audit process;\nf) ensure that the results of the audits are reported to relevant management; and\ng) retain documented information as evidence of the audit programme(s) and the audit results."
    },
    "marking": "=IF(K78=\"\",\"\",(IF(K78=0,\"not audited\",IF(K78=1,\"\",IF(K78=2,\"V\",IF(K78=3,\"NA\",IF(K78=4,\"HA\",IF(K78=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K78=\"\",0,(IF(K78=1,1,(IF(K78=2,0.8,(IF(K78=3,0.5,IF(K78=4,0,(IF(K78=0,1,(IF(K78=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K78>0,M78,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 79,
    "type": "group",
    "parent": "70",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "changes": "n",
    "section": "h",
    "structure": "9.3 -0",
    "description": {
      "de": "9.3 Bewertung durch das Management",
      "en": "9.3 Management review"
    },
    "marking": "=IF(K79=\"\",\"\",(IF(K79=0,\"not audited\",IF(K79=1,\"\",IF(K79=2,\"V\",IF(K79=3,\"NA\",IF(K79=4,\"HA\",IF(K79=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M80:M83)),\"\",SUBTOTAL(101,M80:M83))",
    "_P": "=IF(K79>0,M79,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$79"
    }
  },
  {
    "_id": 80,
    "type": "surveilance",
    "parent": "79",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$79"
    },
    "section": "r",
    "structure": "9.3 -1",
    "description": {
      "de": "Die Leitung muss das Informationssicherheitsmanagementsystem der Organisation in planmäßigen Abständen bewerten, um sicherzustellen, dass es nach wie vor geeignet, angemessen und wirksam ist.",
      "en": "Top management shall review the organization’s information security management system at planned intervals to ensure its continuing suitability, adequacy and effectiveness."
    },
    "marking": "=IF(K80=\"\",\"\",(IF(K80=0,\"not audited\",IF(K80=1,\"\",IF(K80=2,\"V\",IF(K80=3,\"NA\",IF(K80=4,\"HA\",IF(K80=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K80=\"\",0,(IF(K80=1,1,(IF(K80=2,0.8,(IF(K80=3,0.5,IF(K80=4,0,(IF(K80=0,1,(IF(K80=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K80>0,M80,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 81,
    "type": "system_analysis",
    "parent": "79",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$79"
    },
    "section": "r",
    "structure": "9.3 -2",
    "description": {
      "de": "Bei dieser Bewertung durch das Management müssen folgende Aspekte berücksichtigt werden: a) der Stand von Maßnahmen aus vorangegangenen Managementbewertungen; b) Veränderungen von externen und internen Vorgängen, die für das Informationssicherheitsmanagementsystem relevant sind; c) Rückmeldung zur Leistung in Bezug auf die Informationssicherheit einschließlich Angaben zu Tendenzen bei: 1) Fehlern und Korrekturmaßnahmen; 2) Überwachung und Messergebnissen; 3) Auditergebnissen; und 4) erreichten Informationssicherheitszielen; d) Rückmeldung der interessierten Parteien; e) Ergebnisse der Risikobewertung und Status des Plans für die Risikobehandlung; und f) Möglichkeiten für die laufende Verbesserung.",
      "en": "The management review shall include consideration of:\na) the status of actions from previous management reviews;\nb) changes in external and internal issues that are relevant to the information security management system;\nc) feedback on the information security performance, including trends in:1) nonconformities and corrective actions;2) monitoring and measurement results;3) audit results; and4) fulfilment of information security objectives;\nd) feedback from interested parties;\ne) results of risk assessment and status of risk treatment plan; and\nf) opportunities for continual improvement."
    },
    "marking": "=IF(K81=\"\",\"\",(IF(K81=0,\"not audited\",IF(K81=1,\"\",IF(K81=2,\"V\",IF(K81=3,\"NA\",IF(K81=4,\"HA\",IF(K81=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K81=\"\",0,(IF(K81=1,1,(IF(K81=2,0.8,(IF(K81=3,0.5,IF(K81=4,0,(IF(K81=0,1,(IF(K81=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K81>0,M81,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 82,
    "type": "surveilance",
    "parent": "79",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$79"
    },
    "section": "r",
    "structure": "9.3 -3",
    "description": {
      "de": "Die Ergebnisse der Managementbewertung müssen Entscheidungen zu Möglichkeiten für die laufende Verbesserung sowie eventuell erforderliche Änderungen am Informationssicherheitsmanagementsystem beinhalten.",
      "en": "The outputs of the management review shall include decisions related to continual improvement opportunities and any needs for changes to the information security management system."
    },
    "marking": "=IF(K82=\"\",\"\",(IF(K82=0,\"not audited\",IF(K82=1,\"\",IF(K82=2,\"V\",IF(K82=3,\"NA\",IF(K82=4,\"HA\",IF(K82=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K82=\"\",0,(IF(K82=1,1,(IF(K82=2,0.8,(IF(K82=3,0.5,IF(K82=4,0,(IF(K82=0,1,(IF(K82=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K82>0,M82,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 83,
    "type": "surveilance",
    "parent": "79",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$70,$H$70)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$79"
    },
    "section": "r",
    "structure": "9.3 -4",
    "description": {
      "de": "Die Organisation muss dokumentierte Informationen zum Nachweis der Managementbewertung aufbewahren.",
      "en": "The organization shall retain documented information as evidence of the results of management reviews."
    },
    "marking": "=IF(K83=\"\",\"\",(IF(K83=0,\"not audited\",IF(K83=1,\"\",IF(K83=2,\"V\",IF(K83=3,\"NA\",IF(K83=4,\"HA\",IF(K83=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K83=\"\",0,(IF(K83=1,1,(IF(K83=2,0.8,(IF(K83=3,0.5,IF(K83=4,0,(IF(K83=0,1,(IF(K83=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K83>0,M83,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 84,
    "type": "group",
    "changes": "n",
    "section": "H1",
    "structure": "10-0",
    "description": {
      "de": "10 Verbesserung",
      "en": "10 Improvement"
    },
    "marking": "=IF(K84=\"\",\"\",(IF(K84=0,\"not audited\",IF(K84=1,\"\",IF(K84=2,\"V\",IF(K84=3,\"NA\",IF(K84=4,\"HA\",IF(K84=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M85,M89)",
    "_P": "=IF(K84>0,M84,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$84,$H$84)"
    }
  },
  {
    "_id": 85,
    "type": "group",
    "parent": "84",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$84,$H$84)"
    },
    "changes": "n",
    "section": "h",
    "structure": "10.1-0",
    "description": {
      "de": "10.1 Fehler und Korrekturmaßnahmen ",
      "en": "10.1 Nonconformity and corrective action"
    },
    "marking": "=IF(K85=\"\",\"\",(IF(K85=0,\"not audited\",IF(K85=1,\"\",IF(K85=2,\"V\",IF(K85=3,\"NA\",IF(K85=4,\"HA\",IF(K85=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M86:M88)),\"\",SUBTOTAL(101,M86:M88))",
    "_P": "=IF(K85>0,M85,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$85"
    }
  },
  {
    "_id": 86,
    "type": "system_analysis",
    "parent": "85",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$84,$H$84)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$85"
    },
    "section": "r",
    "structure": "10.1-1",
    "description": {
      "de": "Bei Auftreten eines Fehlers muss das Unternehmen: a) auf den Fehler reagieren und ggf.: 1) Maßnahmen ergreifen, um den Fehler unter Kontrolle zu bekommen und ihn zu korrigieren; und 2) sich mit den Auswirkungen auseinandersetzen; b) ermitteln des Bedarfs der notwendigen Maßnahmen zur Beseitigung der Fehlerursachen, damit der Fehler nicht erneut oder an anderer Stelle auftritt, und zwar durch: 1) Bewertung des Fehlers; 2) Ermittlung der Fehlerursache; und 3) Ermittlung, ob ähnliche Fehler existieren oder u. U. auftreten könnten; c) Implementierung jeglicher erforderlicher Maßnahmen; d) Bewertung der Wirksamkeit von Korrekturmaßnahmen; und e) Umsetzung von Änderungen am Informationssicherheitsmanagementsystem, falls erforderlich.",
      "en": "When a nonconformity occurs, the organization shall:\na) react to the nonconformity, and as applicable:1) take action to control and correct it; and 2) deal with the consequences;\nb) evaluate the need for action to eliminate the causes of nonconformity, in order that it does not recur or occur elsewhere, by:1) reviewing the nonconformity;2) determining the causes of the nonconformity; and 3) determining if similar nonconformities exist, or could potentially occur;\nc) implement any action needed;\nd) review the effectiveness of any corrective action taken; and \ne) make changes to the information security management system, if necessary."
    },
    "marking": "=IF(K86=\"\",\"\",(IF(K86=0,\"not audited\",IF(K86=1,\"\",IF(K86=2,\"V\",IF(K86=3,\"NA\",IF(K86=4,\"HA\",IF(K86=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K86=\"\",0,(IF(K86=1,1,(IF(K86=2,0.8,(IF(K86=3,0.5,IF(K86=4,0,(IF(K86=0,1,(IF(K86=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K86>0,M86,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 87,
    "type": "surveilance",
    "parent": "85",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$84,$H$84)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$85"
    },
    "section": "r",
    "structure": "10.1-2",
    "description": {
      "de": "Die Korrekturmaßnahmen müssen geeignet, die Auswirkungen des aufgetretenen Fehlers zu reduzieren.",
      "en": "Corrective actions shall be appropriate to the effects of the nonconformities encountered."
    },
    "maturity": "=IF(K87=\"\",0,(IF(K87=1,1,(IF(K87=2,0.8,(IF(K87=3,0.5,IF(K87=4,0,(IF(K87=0,1,(IF(K87=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 88,
    "type": "surveilance",
    "parent": "85",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$84,$H$84)"
    },
    "changes": "n",
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$85"
    },
    "section": "r",
    "structure": "10.1-3",
    "description": {
      "de": "Die Organisation muss dokumentierte Informationen zum Nachweis der folgenden Aspekte aufbewahren: f) Art der Fehler und jegliche ergriffene Folgemaßnahme; und g) Ergebnisse eventueller Korrekturmaßnahmen.",
      "en": "The organization shall retain documented information as evidence of:\nf) the nature of the nonconformities and any subsequent actions taken, and\ng) the results of any corrective action."
    },
    "marking": "=IF(K88=\"\",\"\",(IF(K88=0,\"not audited\",IF(K88=1,\"\",IF(K88=2,\"V\",IF(K88=3,\"NA\",IF(K88=4,\"HA\",IF(K88=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K88=\"\",0,(IF(K88=1,1,(IF(K88=2,0.8,(IF(K88=3,0.5,IF(K88=4,0,(IF(K88=0,1,(IF(K88=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K88>0,M88,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 89,
    "type": "group",
    "parent": "84",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$84,$H$84)"
    },
    "section": "h",
    "structure": "10.2-0",
    "description": {
      "de": "10.2 Laufende Verbesserung",
      "en": "10.2 Continual improvement"
    },
    "marking": "=IF(K89=\"\",\"\",(IF(K89=0,\"not audited\",IF(K89=1,\"\",IF(K89=2,\"V\",IF(K89=3,\"NA\",IF(K89=4,\"HA\",IF(K89=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M90)),\"\",SUBTOTAL(101,M90))",
    "_P": "=IF(K89>0,M89,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$89"
    }
  },
  {
    "_id": 90,
    "type": "surveilance",
    "parent": "89",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$84,$H$84)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=$H$89"
    },
    "section": "r",
    "structure": "10.2-1",
    "description": {
      "de": "Die Organisation muss die Eignung, Angemessenheit und Wirksamkeit des Informationssicherheitsmanagementsystems laufend verbessern.",
      "en": "The organization shall continually improve the suitability, adequacy and effectiveness of the information security management system."
    },
    "marking": "=IF(K90=\"\",\"\",(IF(K90=0,\"not audited\",IF(K90=1,\"\",IF(K90=2,\"V\",IF(K90=3,\"NA\",IF(K90=4,\"HA\",IF(K90=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K90=\"\",0,(IF(K90=1,1,(IF(K90=2,0.8,(IF(K90=3,0.5,IF(K90=4,0,(IF(K90=0,1,(IF(K90=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K90>0,M90,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 91,
    "type": "group",
    "changes": "c",
    "section": "H1",
    "structure": "-0",
    "description": {
      "de": "Anhang A:Maßnahmenziele und Maßnahmen",
      "en": "Annex A\nReference control objectives and controls"
    },
    "marking": "=IF(K91=\"\",\"\",(IF(K91=0,\"not audited\",IF(K91=1,\"\",IF(K91=2,\"V\",IF(K91=3,\"NA\",IF(K91=4,\"HA\",IF(K91=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "_P": "=IF(K91>0,M91,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 92,
    "type": "group",
    "section": "H1",
    "structure": "A.5 -0",
    "description": {
      "de": "A.5 Sicherheitspolitiken",
      "en": "A.5 Information security policies"
    },
    "marking": "=IF(K92=\"\",\"\",(IF(K92=0,\"not audited\",IF(K92=1,\"\",IF(K92=2,\"V\",IF(K92=3,\"NA\",IF(K92=4,\"HA\",IF(K92=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M93)),\"\",(SUBTOTAL(101,M93)))",
    "_P": "=IF(K92>0,M92,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$92,$H$92)"
    }
  },
  {
    "_id": 93,
    "type": "group",
    "parent": "92",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$92,$H$92)"
    },
    "section": "h",
    "structure": "A.5.1 -0",
    "description": {
      "de": "A.5.1 Vorgaben der Leitung zur Informationssicherheit",
      "en": "A.5.1 Management direction for information security"
    },
    "marking": "=IF(K93=\"\",\"\",(IF(K93=0,\"not audited\",IF(K93=1,\"\",IF(K93=2,\"V\",IF(K93=3,\"NA\",IF(K93=4,\"HA\",IF(K93=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M94,M96)",
    "_P": "=IF(K93>0,M93,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 94,
    "parent": "92",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$92,$H$92)"
    },
    "section": "b",
    "structure": "A.5.1.1 -0",
    "description": {
      "de": "A.5.1.1 Informationssicherheitspolitiken",
      "en": "A.5.1.1 Policies for information security"
    },
    "marking": "=IF(K94=\"\",\"\",(IF(K94=0,\"not audited\",IF(K94=1,\"\",IF(K94=2,\"V\",IF(K94=3,\"NA\",IF(K94=4,\"HA\",IF(K94=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M95)),\"\",SUBTOTAL(101,M95))",
    "_P": "=IF(K94>0,M94,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=H94"
    }
  },
  {
    "_id": 95,
    "type": "system_analysis",
    "parent": "94",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$92,$H$92)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=H94"
    },
    "section": "C",
    "structure": "A.5.1 -1",
    "description": {
      "de": "Maßnahme: Ein Satz von Informationssicherheitspolitiken ist festzulegen, von der Leitung zu genehmigen, zu veröffentlichen und den Mitarbeitern sowie relevanten externen Parteien bekanntzumachen.",
      "en": "Control: A set of policies for information security shall be defined, approved by management, published and communicated to employees and relevant external parties."
    },
    "marking": "=IF(K95=\"\",\"\",(IF(K95=0,\"not audited\",IF(K95=1,\"\",IF(K95=2,\"V\",IF(K95=3,\"NA\",IF(K95=4,\"HA\",IF(K95=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K95=\"\",0,(IF(K95=1,1,(IF(K95=2,0.8,(IF(K95=3,0.5,IF(K95=4,0,(IF(K95=0,1,(IF(K95=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K95>0,M95,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 96,
    "parent": "92",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$92,$H$92)"
    },
    "section": "b",
    "structure": "A.5.1.2 -0",
    "description": {
      "de": "A.5.1.2 Bewertung der Informationssicherheitspolitiken",
      "en": "A.5.1.2 Review of the policies for information security"
    },
    "marking": "=IF(K96=\"\",\"\",(IF(K96=0,\"not audited\",IF(K96=1,\"\",IF(K96=2,\"V\",IF(K96=3,\"NA\",IF(K96=4,\"HA\",IF(K96=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M97)),\"\",SUBTOTAL(101,M97))",
    "_P": "=IF(K96>0,M96,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=H96"
    }
  },
  {
    "_id": 97,
    "type": "surveilance",
    "parent": "96",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$92,$H$92)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=H96"
    },
    "section": "C",
    "structure": "A.5.1 -2",
    "description": {
      "de": "Maßnahme: Die Informationssicherheitspolitiken müssen in planmäßigen Abständen oder jeweils nach erheblichen Änderungen bewertet werden, um sicherzustellen, dass sie nach wie vor geeignet, angemessen und wirksam sind.",
      "en": "Control: The policies for information security shall be reviewed at planned intervals or if significant changes occur to ensure their continuing suitability, adequacy and effectiveness."
    },
    "marking": "=IF(K97=\"\",\"\",(IF(K97=0,\"not audited\",IF(K97=1,\"\",IF(K97=2,\"V\",IF(K97=3,\"NA\",IF(K97=4,\"HA\",IF(K97=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K97=\"\",0,(IF(K97=1,1,(IF(K97=2,0.8,(IF(K97=3,0.5,IF(K97=4,0,(IF(K97=0,1,(IF(K97=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K97>0,M97,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 98,
    "type": "group",
    "changes": "c",
    "section": "H1",
    "structure": "A.6 -0",
    "description": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6 Organization of information security"
    },
    "marking": "=IF(K98=\"\",\"\",(IF(K98=0,\"not audited\",IF(K98=1,\"\",IF(K98=2,\"V\",IF(K98=3,\"NA\",IF(K98=4,\"HA\",IF(K98=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M99,M110)),\"\",(SUBTOTAL(101,M99,M110)))",
    "_P": "=IF(K98>0,M98,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    }
  },
  {
    "_id": 99,
    "type": "group",
    "parent": "98",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "section": "h",
    "structure": "A.6.1.1 -0",
    "description": {
      "de": "A.6.1 Interne Organisation",
      "en": "A.6.1 Internal organization"
    },
    "maturity": "=AVERAGE(M100,M102,M104,M106,M108)",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system "
    }
  },
  {
    "_id": 100,
    "type": "group",
    "parent": "98",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "section": "b",
    "structure": "A.6.1.1 -0",
    "description": {
      "de": "A.6.1.1 Rollen und Verantwortlichkeiten der Informationssicherheit",
      "en": "A.6.1.1 Information security roles and responsibilities"
    },
    "marking": "=IF(K100=\"\",\"\",(IF(K100=0,\"not audited\",IF(K100=1,\"\",IF(K100=2,\"V\",IF(K100=3,\"NA\",IF(K100=4,\"HA\",IF(K100=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M101)),\"\",SUBTOTAL(101,M101))",
    "_P": "=IF(K100>0,M100,\"x\")",
    "headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=H100"
    }
  },
  {
    "_id": 101,
    "type": "system_analysis",
    "parent": "100",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "group": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=H100"
    },
    "section": "C",
    "structure": "A.6.1 -1",
    "description": {
      "de": "Maßnahme: Alle Zuständigkeiten im Bereich der Informationssicherheit müssen festgelegt und zugeordnet werden.",
      "en": "Control: All information security responsibilities shall be defined and allocated."
    },
    "marking": "=IF(K101=\"\",\"\",(IF(K101=0,\"not audited\",IF(K101=1,\"\",IF(K101=2,\"V\",IF(K101=3,\"NA\",IF(K101=4,\"HA\",IF(K101=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K101=\"\",0,(IF(K101=1,1,(IF(K101=2,0.8,(IF(K101=3,0.5,IF(K101=4,0,(IF(K101=0,1,(IF(K101=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K101>0,M101,\"x\")"
  },
  {
    "_id": 102,
    "type": "group",
    "parent": "98",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "section": "b",
    "structure": "A.6.1.2 -0",
    "description": {
      "de": "A.6.1.2 Trennung von Aufgaben",
      "en": "A.6.1.2 Segregation of duties"
    },
    "marking": "=IF(K102=\"\",\"\",(IF(K102=0,\"not audited\",IF(K102=1,\"\",IF(K102=2,\"V\",IF(K102=3,\"NA\",IF(K102=4,\"HA\",IF(K102=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M103)),\"\",SUBTOTAL(101,M103))",
    "_P": "=IF(K102>0,M102,\"x\")"
  },
  {
    "_id": 103,
    "type": "surveilance",
    "parent": "102",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "group": {
      "ref": "=H102"
    },
    "section": "C",
    "structure": "A.6.1 -2",
    "description": {
      "de": "Maßnahme: Zur Reduzierung der Möglichkeit von unautorisierten Änderungen oder Missbrauch bei konfliktbeladenen Aufgaben sind getrennte Verantwortlichkeiten einzuführen.",
      "en": "Control: Conflicting duties and areas of responsibility shall be segregated to reduce opportunities for unauthorized or unintentional modification or misuse of the organization’s assets."
    },
    "marking": "=IF(K103=\"\",\"\",(IF(K103=0,\"not audited\",IF(K103=1,\"\",IF(K103=2,\"V\",IF(K103=3,\"NA\",IF(K103=4,\"HA\",IF(K103=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K103=\"\",0,(IF(K103=1,1,(IF(K103=2,0.8,(IF(K103=3,0.5,IF(K103=4,0,(IF(K103=0,1,(IF(K103=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K103>0,M103,\"x\")"
  },
  {
    "_id": 104,
    "type": "group",
    "parent": "98",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "section": "b",
    "structure": "A.6.1.3 -0",
    "description": {
      "de": "A.6.1.3 Kontakt zu Behörden ",
      "en": "A.6.1.3 Contact with authorities"
    },
    "marking": "=IF(K104=\"\",\"\",(IF(K104=0,\"not audited\",IF(K104=1,\"\",IF(K104=2,\"V\",IF(K104=3,\"NA\",IF(K104=4,\"HA\",IF(K104=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M105)),\"\",SUBTOTAL(101,M105))",
    "_P": "=IF(K104>0,M104,\"x\")"
  },
  {
    "_id": 105,
    "type": "surveilance",
    "parent": "104",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "group": {
      "ref": "=H104"
    },
    "section": "C",
    "structure": "A.6.1 -3",
    "description": {
      "de": "Maßnahme: Es sind angemessene Kontakte zu relevanten Behörden zu pflegen.",
      "en": "Control: Appropriate contacts with relevant authorities shall be maintained."
    },
    "maturity": "=IF(K105=\"\",0,(IF(K105=1,1,(IF(K105=2,0.8,(IF(K105=3,0.5,IF(K105=4,0,(IF(K105=0,1,(IF(K105=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 106,
    "type": "group",
    "parent": "98",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "section": "b",
    "structure": "A.6.1.4 -0",
    "description": {
      "de": "A.6.1.4 Kontakt mit Interessenvertretungen",
      "en": "A.6.1.4 Contact with special interest groups"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M107)),\"\",SUBTOTAL(101,M107))",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H106"
    }
  },
  {
    "_id": 107,
    "type": "surveilance",
    "parent": "106",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H106"
    },
    "section": "C",
    "structure": "A.6.1 -4",
    "description": {
      "de": "Maßnahme: Es sind angemessene Kontakte zu Interessenvertretungen oder sonstigen sicherheitsorientierten Expertenforen und Fachverbänden zu pflegen.",
      "en": "Control: Appropriate contacts with special interest groups or other specialist security forums and professional associations shall be maintained."
    },
    "marking": "=IF(K107=\"\",\"\",(IF(K107=0,\"not audited\",IF(K107=1,\"\",IF(K107=2,\"V\",IF(K107=3,\"NA\",IF(K107=4,\"HA\",IF(K107=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K107=\"\",0,(IF(K107=1,1,(IF(K107=2,0.8,(IF(K107=3,0.5,IF(K107=4,0,(IF(K107=0,1,(IF(K107=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K107>0,M107,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 108,
    "type": "group",
    "parent": "98",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.6.1.5 -0",
    "description": {
      "de": "A.6.1.5 Informationssicherheit im Projektmanagement",
      "en": "A.6.1.5 Information security"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M109)),\"\",SUBTOTAL(101,M109))",
    "_P": "=IF(K108>0,M108,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H108"
    }
  },
  {
    "_id": 109,
    "type": "surveilance",
    "parent": "108",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "changes": "n",
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H108"
    },
    "section": "C",
    "structure": "A.6.1 -5",
    "description": {
      "de": "Maßnahme: Die Informationssicherheit muss ungeachtet der Art des Projekts im Projektmanagement berücksichtigt werden.",
      "en": "Control: Information security shall be addressed in project management, regardless of the type of the project."
    },
    "marking": "=IF(K109=\"\",\"\",(IF(K109=0,\"not audited\",IF(K109=1,\"\",IF(K109=2,\"V\",IF(K109=3,\"NA\",IF(K109=4,\"HA\",IF(K109=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K109=\"\",0,(IF(K109=1,1,(IF(K109=2,0.8,(IF(K109=3,0.5,IF(K109=4,0,(IF(K109=0,1,(IF(K109=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K109>0,M109,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 110,
    "type": "group",
    "parent": "98",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "section": "h",
    "structure": "A.6.2 -0",
    "description": {
      "de": "A.6.2 Mobilgeräte und Telearbeit",
      "en": "A.6.2 Mobile devices and teleworking"
    },
    "marking": "=IF(K110=\"\",\"\",(IF(K110=0,\"not audited\",IF(K110=1,\"\",IF(K110=2,\"V\",IF(K110=3,\"NA\",IF(K110=4,\"HA\",IF(K110=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M111,M113)",
    "_P": "=IF(K110>0,M110,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 111,
    "type": "group",
    "parent": "98",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "section": "b",
    "structure": "A.6.2.1 -0",
    "description": {
      "de": "A.6.2.1 Politik zur Nutzung von mobilen Geräten",
      "en": "A.6.2.1 Mobile device policy"
    },
    "marking": "=IF(K111=\"\",\"\",(IF(K111=0,\"not audited\",IF(K111=1,\"\",IF(K111=2,\"V\",IF(K111=3,\"NA\",IF(K111=4,\"HA\",IF(K111=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M112)),\"\",SUBTOTAL(101,M112))",
    "_P": "=IF(K111>0,M111,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H111"
    }
  },
  {
    "_id": 112,
    "type": "surveilance",
    "parent": "111",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H111"
    },
    "section": "C",
    "structure": "A.6.2 -1",
    "description": {
      "de": "Maßnahme: Es müssen eine Politik und unterstützende Sicherheitsmaßnahmen zum Schutz vor den Risiken durch die Nutzung von mobilen Geräten eingesetzt werden.",
      "en": "Control: A policy and supporting security measures shall be adopted to manage the risks introduced by using mobile devices."
    },
    "marking": "=IF(K112=\"\",\"\",(IF(K112=0,\"not audited\",IF(K112=1,\"\",IF(K112=2,\"V\",IF(K112=3,\"NA\",IF(K112=4,\"HA\",IF(K112=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K112=\"\",0,(IF(K112=1,1,(IF(K112=2,0.8,(IF(K112=3,0.5,IF(K112=4,0,(IF(K112=0,1,(IF(K112=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K112>0,M112,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 113,
    "type": "group",
    "parent": "98",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "section": "b",
    "structure": "A.6.2.2 -0",
    "description": {
      "de": "A.6.2.2 Telearbeit ",
      "en": "A.6.2.2 Teleworking"
    },
    "marking": "=IF(K113=\"\",\"\",(IF(K113=0,\"not audited\",IF(K113=1,\"\",IF(K113=2,\"V\",IF(K113=3,\"NA\",IF(K113=4,\"HA\",IF(K113=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M114)),\"\",SUBTOTAL(101,M114))",
    "_P": "=IF(K113>0,M113,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H113"
    }
  },
  {
    "_id": 114,
    "type": "surveilance",
    "parent": "113",
    "parent_headline": {
      "de": "4 Informationssicherheits-Managementsystem ",
      "en": "4 Information security management system ",
      "ref": "=IF(Sprache=\"d\",$G$98,$H$98)"
    },
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H113"
    },
    "section": "C",
    "structure": "A.6.2 -2",
    "description": {
      "de": "Maßnahme: Es müssen eine Politik und unterstützende Sicherheitsmaßnahmen zum Schutz von Informationen festgelegt werden, auf die von Telearbeitsplätzen aus zugegriffen wird oder die dort verarbeitet oder gespeichert werden.",
      "en": "Control: A policy and supporting security measures shall be implemented to protect information accessed, processed or stored at teleworking sites."
    },
    "marking": "=IF(K114=\"\",\"\",(IF(K114=0,\"not audited\",IF(K114=1,\"\",IF(K114=2,\"V\",IF(K114=3,\"NA\",IF(K114=4,\"HA\",IF(K114=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K114=\"\",0,(IF(K114=1,1,(IF(K114=2,0.8,(IF(K114=3,0.5,IF(K114=4,0,(IF(K114=0,1,(IF(K114=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K114>0,M114,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 115,
    "type": "group",
    "section": "H1",
    "structure": "A.7 -0",
    "description": {
      "de": "A.7 Sicherheit des Personals",
      "en": "A.7 Human resource security"
    },
    "marking": "=IF(K115=\"\",\"\",(IF(K115=0,\"not audited\",IF(K115=1,\"\",IF(K115=2,\"V\",IF(K115=3,\"NA\",IF(K115=4,\"HA\",IF(K115=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M116,M121,M128)),\"\",(SUBTOTAL(101,M116,M121,M128)))",
    "_P": "=IF(K115>0,M115,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    }
  },
  {
    "_id": 116,
    "type": "group",
    "parent": "115",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "section": "h",
    "structure": "A.7.1 -0",
    "description": {
      "de": "A.7.1 Vor der Einstellung",
      "en": "A.7.1 Prior to employment"
    },
    "maturity": "=AVERAGE(M117,M119)",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 117,
    "type": "group",
    "parent": "115",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "section": "b",
    "structure": "A.7.1.1 -0",
    "description": {
      "de": "A.7.1.1 Überprüfung ",
      "en": "A.7.1.1 Screening"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M118)),\"\",SUBTOTAL(101,M118))",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H117"
    }
  },
  {
    "_id": 118,
    "type": "surveilance",
    "parent": "117",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H117"
    },
    "section": "C",
    "structure": "A.7.1 -1",
    "description": {
      "de": "Maßnahme: Prüfungen der Herkunft von Bewerbern müssen durchgeführt werden, sofern sie im Einklang mit den relevanten Gesetzen, Vorschriften und ethischen Grundsätzen sowie in einem angemessenen Verhältnis zu den geschäftlichen Anforderungen, der Einstufung der einzuholenden Informationen und den wahrgenommenen Risiken stehen.",
      "en": "Control: Background verification checks on all candidates for employment shall be carried out in accordance with relevant laws, regulations and ethics and shall be proportional to the business requirements, the classification of the information to be accessed and the perceived risks."
    },
    "marking": "=IF(K118=\"\",\"\",(IF(K118=0,\"not audited\",IF(K118=1,\"\",IF(K118=2,\"V\",IF(K118=3,\"NA\",IF(K118=4,\"HA\",IF(K118=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K118=\"\",0,(IF(K118=1,1,(IF(K118=2,0.8,(IF(K118=3,0.5,IF(K118=4,0,(IF(K118=0,1,(IF(K118=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K118>0,M118,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 119,
    "type": "group",
    "parent": "115",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "section": "b",
    "structure": "A.7.1.2 -0",
    "description": {
      "de": "A.7.1.2 Arbeitsvertragsklauseln und -bedingungen",
      "en": "A.7.1.2 Terms and conditions of employment"
    },
    "marking": "=IF(K119=\"\",\"\",(IF(K119=0,\"not audited\",IF(K119=1,\"\",IF(K119=2,\"V\",IF(K119=3,\"NA\",IF(K119=4,\"HA\",IF(K119=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M120)),\"\",SUBTOTAL(101,M120))",
    "_P": "=IF(K119>0,M119,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H119"
    }
  },
  {
    "_id": 120,
    "type": "surveilance",
    "parent": "119",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H119"
    },
    "section": "C",
    "structure": "A.7.1 -2",
    "description": {
      "de": "Maßnahme: Verträge von Mitarbeitern und Vertragspartnern müssen deren Verantwortung und die der Organisation für die Informationssicherheit berücksichtigen.",
      "en": "Control: The contractual agreements with employees and contractors shall state their and the organization’s responsibilities for information security."
    },
    "marking": "=IF(K120=\"\",\"\",(IF(K120=0,\"not audited\",IF(K120=1,\"\",IF(K120=2,\"V\",IF(K120=3,\"NA\",IF(K120=4,\"HA\",IF(K120=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K120=\"\",0,(IF(K120=1,1,(IF(K120=2,0.8,(IF(K120=3,0.5,IF(K120=4,0,(IF(K120=0,1,(IF(K120=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K120>0,M120,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 121,
    "type": "group",
    "parent": "115",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "section": "h",
    "structure": "A.7.2 -0",
    "description": {
      "de": "A.7.2 Während der Anstellung",
      "en": "A.7.2 During employment"
    },
    "marking": "=IF(K121=\"\",\"\",(IF(K121=0,\"not audited\",IF(K121=1,\"\",IF(K121=2,\"V\",IF(K121=3,\"NA\",IF(K121=4,\"HA\",IF(K121=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M122,M124,M126)",
    "_P": "=IF(K121>0,M121,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 122,
    "type": "group",
    "parent": "115",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "section": "b",
    "structure": "A.7.2 -0",
    "description": {
      "de": "A.7.2.1 Verantwortung des Managements",
      "en": "A.7.2.1 Management responsibilities"
    },
    "marking": "=IF(K122=\"\",\"\",(IF(K122=0,\"not audited\",IF(K122=1,\"\",IF(K122=2,\"V\",IF(K122=3,\"NA\",IF(K122=4,\"HA\",IF(K122=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M123)),\"\",SUBTOTAL(101,M123))",
    "_P": "=IF(K122>0,M122,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H122"
    }
  },
  {
    "_id": 123,
    "type": "surveilance",
    "parent": "122",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H122"
    },
    "section": "C",
    "structure": "A.7.2 -3",
    "description": {
      "de": "Maßnahme: Das Management muss alle Mitarbeiter und Vertragspartner dazu anhalten, Sicherheitsmaßnahmen entsprechend den festgelegten Politiken und Verfahren der Organisation anzuwenden.",
      "en": "Control: Management shall require all employees and contractors to apply information security in accordance with the established policies and procedures of the organization."
    },
    "marking": "=IF(K123=\"\",\"\",(IF(K123=0,\"not audited\",IF(K123=1,\"\",IF(K123=2,\"V\",IF(K123=3,\"NA\",IF(K123=4,\"HA\",IF(K123=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K123=\"\",0,(IF(K123=1,1,(IF(K123=2,0.8,(IF(K123=3,0.5,IF(K123=4,0,(IF(K123=0,1,(IF(K123=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K123>0,M123,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 124,
    "type": "group",
    "parent": "115",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "section": "b",
    "structure": "A.7.2 -0",
    "description": {
      "de": "A.7.2.2 Bewusstsein für Informationssicherheit, Ausbildung und Training ",
      "en": "A.7.2.2Information security awareness, education and training"
    },
    "marking": "=IF(K124=\"\",\"\",(IF(K124=0,\"not audited\",IF(K124=1,\"\",IF(K124=2,\"V\",IF(K124=3,\"NA\",IF(K124=4,\"HA\",IF(K124=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M125)),\"\",SUBTOTAL(101,M125))",
    "_P": "=IF(K124>0,M124,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H124"
    }
  },
  {
    "_id": 125,
    "type": "surveilance",
    "parent": "124",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H124"
    },
    "section": "C",
    "structure": "A.7.2 -4",
    "description": {
      "de": "Maßnahme: Alle Mitarbeiter der Organisation sowie, falls relevant, externe Benutzer müssen ein Programm zur Sensibilisierung für Informationssicherheit sowie entsprechende Aus- und Weiterbildung und Schulungen durchlaufen und regelmäßig auf dem neuesten Stand gehalten werden bezüglich der Politiken und Verfahren der Organisation, die für ihre berufliche Funktion relevant sind .",
      "en": "Control: All employees of the organization and, where relevant, contractors shall receive appropriate awareness education and training and regular updates in organizational policies and procedures, as relevant for their job function."
    },
    "maturity": "=IF(K125=\"\",0,(IF(K125=1,1,(IF(K125=2,0.8,(IF(K125=3,0.5,IF(K125=4,0,(IF(K125=0,1,(IF(K125=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 126,
    "type": "group",
    "parent": "115",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "section": "b",
    "structure": "A.7.2 -0",
    "description": {
      "de": "A.7.2.3 Disziplinarverfahren",
      "en": "A.7.2.3 Disciplinary process"
    },
    "marking": "=IF(K126=\"\",\"\",(IF(K126=0,\"not audited\",IF(K126=1,\"\",IF(K126=2,\"V\",IF(K126=3,\"NA\",IF(K126=4,\"HA\",IF(K126=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M127)),\"\",SUBTOTAL(101,M127))",
    "_P": "=IF(K126>0,M126,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H126"
    }
  },
  {
    "_id": 127,
    "type": "surveilance",
    "parent": "126",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H126"
    },
    "section": "C",
    "structure": "A.7.2 -5",
    "description": {
      "de": "Maßnahme: Es muss ein formales und offiziell bekanntgegebenes Disziplinarverfahren festgelegt werden, umMaßnahmen gegen Mitarbeiter verhängen zu können, die gegen Informationssicherheitsvorschriften verstoßen haben.",
      "en": "Control: There shall be a formal and communicated disciplinary process in place to take action against employees who have committed an information security breach."
    },
    "marking": "=IF(K127=\"\",\"\",(IF(K127=0,\"not audited\",IF(K127=1,\"\",IF(K127=2,\"V\",IF(K127=3,\"NA\",IF(K127=4,\"HA\",IF(K127=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K127=\"\",0,(IF(K127=1,1,(IF(K127=2,0.8,(IF(K127=3,0.5,IF(K127=4,0,(IF(K127=0,1,(IF(K127=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K127>0,M127,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 128,
    "type": "group",
    "parent": "115",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "section": "h",
    "structure": "A.7.3 -0",
    "description": {
      "de": "A.7.3 Beendigung und Änderung der Anstellung",
      "en": "A.7.3 Termination and change of employment"
    },
    "marking": "=IF(K128=\"\",\"\",(IF(K128=0,\"not audited\",IF(K128=1,\"\",IF(K128=2,\"V\",IF(K128=3,\"NA\",IF(K128=4,\"HA\",IF(K128=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M129)",
    "_P": "=IF(K128>0,M128,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 129,
    "type": "group",
    "parent": "115",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "section": "b",
    "structure": "A.7.3 -0",
    "description": {
      "de": "A.7.3.1 Verantwortung bei Beendigung oder Änderung der Anstellung ",
      "en": "A.7.3.1Termination or change of employment responsibilities"
    },
    "marking": "=IF(K129=\"\",\"\",(IF(K129=0,\"not audited\",IF(K129=1,\"\",IF(K129=2,\"V\",IF(K129=3,\"NA\",IF(K129=4,\"HA\",IF(K129=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M130)),\"\",SUBTOTAL(101,M130))",
    "_P": "=IF(K129>0,M129,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H129"
    }
  },
  {
    "_id": 130,
    "type": "surveilance",
    "parent": "129",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$115,$H$115)"
    },
    "changes": "n",
    "group": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=H129"
    },
    "section": "C",
    "structure": "A.7.3 -1",
    "description": {
      "de": "Maßnahme: Verantwortlichkeiten und Pflichten im Bereich der Informationssicherheit, die auch nach Beendigung oder Änderung der Anstellung gültig bleiben, müssen definiert, dem Mitarbeiter oder Vertragspartner mitgeteilt und durchgesetzt werden.",
      "en": "Control: Information security responsibilities and duties that remain valid after termination or change of employment shall be defined, communicated to the employee or contractor and enforced."
    },
    "marking": "=IF(K130=\"\",\"\",(IF(K130=0,\"not audited\",IF(K130=1,\"\",IF(K130=2,\"V\",IF(K130=3,\"NA\",IF(K130=4,\"HA\",IF(K130=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K130=\"\",0,(IF(K130=1,1,(IF(K130=2,0.8,(IF(K130=3,0.5,IF(K130=4,0,(IF(K130=0,1,(IF(K130=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K130>0,M130,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility "
    }
  },
  {
    "_id": 131,
    "type": "group",
    "section": "H1",
    "structure": "A.8 -0",
    "description": {
      "de": "A.8 Wertemanagement",
      "en": "A.8 Asset management"
    },
    "marking": "=IF(K131=\"\",\"\",(IF(K131=0,\"not audited\",IF(K131=1,\"\",IF(K131=2,\"V\",IF(K131=3,\"NA\",IF(K131=4,\"HA\",IF(K131=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M132,M141,M148)),\"\",SUBTOTAL(101,M132,M141,M148))",
    "_P": "=IF(K131>0,M131,\"x\")",
    "headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    }
  },
  {
    "_id": 132,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "h",
    "structure": "A.8.1 -0",
    "description": {
      "de": "A.8.1 Verantwortung für Werte",
      "en": "A.8.1 Responsibility for assets"
    },
    "maturity": "=AVERAGE(M133,M135,M137,M139)",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits "
    }
  },
  {
    "_id": 133,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.1 -0",
    "description": {
      "de": "A.8.1.1 Inventar der Werte ",
      "en": "A.8.1.1 Inventory of assets"
    },
    "marking": "=IF(K133=\"\",\"\",(IF(K133=0,\"not audited\",IF(K133=1,\"\",IF(K133=2,\"V\",IF(K133=3,\"NA\",IF(K133=4,\"HA\",IF(K133=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M134)),\"\",SUBTOTAL(101,M134))",
    "_P": "=IF(K133>0,M133,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H133"
    }
  },
  {
    "_id": 134,
    "type": "surveilance",
    "parent": "133",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H133"
    },
    "section": "C",
    "structure": "A.8.1 -1",
    "description": {
      "de": "Maßnahme: Werte, die mit Informationen und Einrichtungen zur Verarbeitung von Informationen im Zusammenhang stehen, müssen ermittelt werden, und von diesen Anlagen ist ein Inventar zu erstellen und zu pflegen.",
      "en": "Control: Assets associated with information and information processing facilities shall be identified and an inventory of these assets shall be drawn up and maintained."
    },
    "marking": "=IF(K134=\"\",\"\",(IF(K134=0,\"not audited\",IF(K134=1,\"\",IF(K134=2,\"V\",IF(K134=3,\"NA\",IF(K134=4,\"HA\",IF(K134=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K134=\"\",0,(IF(K134=1,1,(IF(K134=2,0.8,(IF(K134=3,0.5,IF(K134=4,0,(IF(K134=0,1,(IF(K134=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K134>0,M134,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits "
    }
  },
  {
    "_id": 135,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.1 -0",
    "description": {
      "de": "A.8.1.2 Eigentum von Werten ",
      "en": "A.8.1.2 Ownership of assets"
    },
    "marking": "=IF(K135=\"\",\"\",(IF(K135=0,\"not audited\",IF(K135=1,\"\",IF(K135=2,\"V\",IF(K135=3,\"NA\",IF(K135=4,\"HA\",IF(K135=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M136)),\"\",SUBTOTAL(101,M136))",
    "_P": "=IF(K135>0,M135,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H135"
    }
  },
  {
    "_id": 136,
    "type": "surveilance",
    "parent": "135",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H135"
    },
    "section": "C",
    "structure": "A.8.1 -2",
    "description": {
      "de": "Maßnahme: Für im Inventar geführte Werte muss es Eigentümer geben.",
      "en": "Control: Assets maintained in the inventory shall be owned."
    },
    "marking": "=IF(K136=\"\",\"\",(IF(K136=0,\"not audited\",IF(K136=1,\"\",IF(K136=2,\"V\",IF(K136=3,\"NA\",IF(K136=4,\"HA\",IF(K136=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K136=\"\",0,(IF(K136=1,1,(IF(K136=2,0.8,(IF(K136=3,0.5,IF(K136=4,0,(IF(K136=0,1,(IF(K136=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K136>0,M136,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits "
    }
  },
  {
    "_id": 137,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.1 -0",
    "description": {
      "de": "A.8.1.3 Zulässiger Gebrauch von Werten",
      "en": "A.8.1.3 Acceptable use of assets"
    },
    "marking": "=IF(K137=\"\",\"\",(IF(K137=0,\"not audited\",IF(K137=1,\"\",IF(K137=2,\"V\",IF(K137=3,\"NA\",IF(K137=4,\"HA\",IF(K137=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M138)),\"\",SUBTOTAL(101,M138))",
    "_P": "=IF(K137>0,M137,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H137"
    }
  },
  {
    "_id": 138,
    "type": "surveilance",
    "parent": "137",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H137"
    },
    "section": "C",
    "structure": "A.8.1 -3",
    "description": {
      "de": "Maßnahme: Es müssen Regeln für den zulässigen Gebrauch von Informationen und Werten, die mit Informationen und Einrichtungen zur Verarbeitung von Informationen in Zusammenhang stehen, aufgestellt, dokumentiert und implementiert werden.",
      "en": "Control: Rules for the acceptable use of information and of assets associated with information and information processing facilities shall be identified, documented and implemented."
    },
    "marking": "=IF(K138=\"\",\"\",(IF(K138=0,\"not audited\",IF(K138=1,\"\",IF(K138=2,\"V\",IF(K138=3,\"NA\",IF(K138=4,\"HA\",IF(K138=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K138=\"\",0,(IF(K138=1,1,(IF(K138=2,0.8,(IF(K138=3,0.5,IF(K138=4,0,(IF(K138=0,1,(IF(K138=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K138>0,M138,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits "
    }
  },
  {
    "_id": 139,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.1 -0",
    "description": {
      "de": "A.8.1.4 Rückgabe von Werten",
      "en": "A.8.1.4 Return of assets"
    },
    "marking": "=IF(K139=\"\",\"\",(IF(K139=0,\"not audited\",IF(K139=1,\"\",IF(K139=2,\"V\",IF(K139=3,\"NA\",IF(K139=4,\"HA\",IF(K139=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M140)),\"\",SUBTOTAL(101,M140))",
    "_P": "=IF(K139>0,M139,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H139"
    }
  },
  {
    "_id": 140,
    "type": "surveilance",
    "parent": "139",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H139"
    },
    "section": "C",
    "structure": "A.8.1 -4",
    "description": {
      "de": "Maßnahme: Alle Mitarbeiter und Dritte müssen sämtliche Werte der Organisation, die sich bei Beendigung ihrer Anstellung oder ihres Vertrags noch in Ihrem Besitz befinden, zurückgeben",
      "en": "Control: All employees and external party users shall return all of the organizational assets in their possession upon termination of their employment, contract or agreement."
    },
    "marking": "=IF(K140=\"\",\"\",(IF(K140=0,\"not audited\",IF(K140=1,\"\",IF(K140=2,\"V\",IF(K140=3,\"NA\",IF(K140=4,\"HA\",IF(K140=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K140=\"\",0,(IF(K140=1,1,(IF(K140=2,0.8,(IF(K140=3,0.5,IF(K140=4,0,(IF(K140=0,1,(IF(K140=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K140>0,M140,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits "
    }
  },
  {
    "_id": 141,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "h",
    "structure": "A.8.2 -0",
    "description": {
      "de": "A.8.2 Klassifizierung von Informationen",
      "en": "A.8.2 Information classification"
    },
    "marking": "=IF(K141=\"\",\"\",(IF(K141=0,\"not audited\",IF(K141=1,\"\",IF(K141=2,\"V\",IF(K141=3,\"NA\",IF(K141=4,\"HA\",IF(K141=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M142,M144,M146)",
    "_P": "=IF(K141>0,M141,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits "
    }
  },
  {
    "_id": 142,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.2 -0",
    "description": {
      "de": "A.8.2.1 Klassifizierung von Informationen",
      "en": "A.8.2.1 Classification of information"
    },
    "marking": "=IF(K142=\"\",\"\",(IF(K142=0,\"not audited\",IF(K142=1,\"\",IF(K142=2,\"V\",IF(K142=3,\"NA\",IF(K142=4,\"HA\",IF(K142=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M143)),\"\",SUBTOTAL(101,M143))",
    "_P": "=IF(K142>0,M142,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H142"
    }
  },
  {
    "_id": 143,
    "type": "surveilance",
    "parent": "142",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits ",
      "ref": "=H142"
    },
    "section": "C",
    "structure": "A.8.2 -1",
    "description": {
      "de": "Maßnahme: Informationen sind nach ihrem Wert zu klassifizieren, unter Berücksichtigung gesetzlicher Anforderungen, der Kritikalität und Sensitivität bezüglich unautorisierter Nutzung oder Veränderung",
      "en": "Control: Information shall be classified in terms of legal requirements, value, criticality and sensitivity to unauthorised disclosure or modification."
    },
    "marking": "=IF(K143=\"\",\"\",(IF(K143=0,\"not audited\",IF(K143=1,\"\",IF(K143=2,\"V\",IF(K143=3,\"NA\",IF(K143=4,\"HA\",IF(K143=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K143=\"\",0,(IF(K143=1,1,(IF(K143=2,0.8,(IF(K143=3,0.5,IF(K143=4,0,(IF(K143=0,1,(IF(K143=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K143>0,M143,\"x\")",
    "headline": {
      "de": "6 Interne ISMS-Audits ",
      "en": "6 Internal ISMS audits "
    }
  },
  {
    "_id": 144,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.2 -0",
    "description": {
      "de": "A.8.2.2 Kennzeichnung von Informationen",
      "en": "A.8.2.2 Labelling of information"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M145)),\"\",SUBTOTAL(101,M145))",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H144"
    }
  },
  {
    "_id": 145,
    "type": "surveilance",
    "parent": "144",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H144"
    },
    "section": "C",
    "structure": "A.8.2 -2",
    "description": {
      "de": "Maßnahme: Ein angemessener Satz von Verfahren zur Kennzeichnung von Informationen ist entsprechend dem von der Organisation eingesetzten zur Einstufung von Informationen zu entwickeln und zu implementieren.",
      "en": "Control: An appropriate set of procedures for information labelling shall be developed and implemented in accordance with the information classification scheme adopted by the organization."
    },
    "maturity": "=IF(K145=\"\",0,(IF(K145=1,1,(IF(K145=2,0.8,(IF(K145=3,0.5,IF(K145=4,0,(IF(K145=0,1,(IF(K145=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 146,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.2 -0",
    "description": {
      "de": "A.8.2.3 Umgang mit Werten ",
      "en": "A.8.2.3 Handling of assets"
    },
    "marking": "=IF(K146=\"\",\"\",(IF(K146=0,\"not audited\",IF(K146=1,\"\",IF(K146=2,\"V\",IF(K146=3,\"NA\",IF(K146=4,\"HA\",IF(K146=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M147)),\"\",SUBTOTAL(101,M147))",
    "_P": "=IF(K146>0,M146,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H146"
    }
  },
  {
    "_id": 147,
    "type": "surveilance",
    "parent": "146",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H146"
    },
    "section": "C",
    "structure": "A.8.2 -3",
    "description": {
      "de": "Maßnahme: Verfahren für den Umgang mit Werten sind entsprechend dem von der Organisation eingesetzten Klassifizierungs-Schema zur Einstufung von Informationen zu entwickeln und zu implementieren.",
      "en": "Control: Procedures for handling assets shall be developed and implemented in accordance with the information classification scheme adopted by the organization."
    },
    "marking": "=IF(K147=\"\",\"\",(IF(K147=0,\"not audited\",IF(K147=1,\"\",IF(K147=2,\"V\",IF(K147=3,\"NA\",IF(K147=4,\"HA\",IF(K147=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K147=\"\",0,(IF(K147=1,1,(IF(K147=2,0.8,(IF(K147=3,0.5,IF(K147=4,0,(IF(K147=0,1,(IF(K147=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K147>0,M147,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 148,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "h",
    "structure": "A.8.3 -0",
    "description": {
      "de": "A.8.3 Umgang mit Medien",
      "en": "A.8.3 Media handling"
    },
    "marking": "=IF(K148=\"\",\"\",(IF(K148=0,\"not audited\",IF(K148=1,\"\",IF(K148=2,\"V\",IF(K148=3,\"NA\",IF(K148=4,\"HA\",IF(K148=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M149,M151,M153)",
    "_P": "=IF(K148>0,M148,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 149,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.3 -0",
    "description": {
      "de": "A.8.3.1 Verwaltung von Wechselmedien",
      "en": "A.8.3.1 Management of removable media"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M150)),\"\",SUBTOTAL(101,M150))",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H149"
    }
  },
  {
    "_id": 150,
    "type": "surveilance",
    "parent": "149",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H149"
    },
    "section": "C",
    "structure": "A.8.3 -4",
    "description": {
      "de": "Maßnahme: Es sind Verfahren für die Verwaltung von Wechselmedien entsprechend dem von der Organisation eingesetzten Klassifizierungs-Schema zur Einstufung von Informationen zu implementieren.",
      "en": "Control: Procedures shall be implemented for the management of removable media in accordance with the classification scheme adopted by the organization."
    },
    "marking": "=IF(K150=\"\",\"\",(IF(K150=0,\"not audited\",IF(K150=1,\"\",IF(K150=2,\"V\",IF(K150=3,\"NA\",IF(K150=4,\"HA\",IF(K150=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K150=\"\",0,(IF(K150=1,1,(IF(K150=2,0.8,(IF(K150=3,0.5,IF(K150=4,0,(IF(K150=0,1,(IF(K150=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K150>0,M150,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 151,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.3 -0",
    "description": {
      "de": "A.8.3.2 Entsorgung von Medien",
      "en": "A.8.3.2 Disposal of media"
    },
    "marking": "=IF(K151=\"\",\"\",(IF(K151=0,\"not audited\",IF(K151=1,\"\",IF(K151=2,\"V\",IF(K151=3,\"NA\",IF(K151=4,\"HA\",IF(K151=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M152)),\"\",SUBTOTAL(101,M152))",
    "_P": "=IF(K151>0,M151,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H151"
    }
  },
  {
    "_id": 152,
    "type": "surveilance",
    "parent": "151",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H151"
    },
    "section": "C",
    "structure": "A.8.3 -5",
    "description": {
      "de": "Maßnahme: Medien müssen sicher und unter Anwendung formaler Verfahrensanweisungen entsorgt werden, wenn sie nicht mehr benötigt werden.",
      "en": "Control: Media shall be disposed of securely when no longer required, using formal procedures."
    },
    "marking": "=IF(K152=\"\",\"\",(IF(K152=0,\"not audited\",IF(K152=1,\"\",IF(K152=2,\"V\",IF(K152=3,\"NA\",IF(K152=4,\"HA\",IF(K152=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K152=\"\",0,(IF(K152=1,1,(IF(K152=2,0.8,(IF(K152=3,0.5,IF(K152=4,0,(IF(K152=0,1,(IF(K152=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K152>0,M152,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 153,
    "type": "group",
    "parent": "131",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "section": "b",
    "structure": "A.8.3 -0",
    "description": {
      "de": "A.8.3.3 Physische Weitergabe von Medien",
      "en": "A.8.3.3 Physical media transfer"
    },
    "marking": "=IF(K153=\"\",\"\",(IF(K153=0,\"not audited\",IF(K153=1,\"\",IF(K153=2,\"V\",IF(K153=3,\"NA\",IF(K153=4,\"HA\",IF(K153=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M154)),\"\",SUBTOTAL(101,M154))",
    "_P": "=IF(K153>0,M153,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H153"
    }
  },
  {
    "_id": 154,
    "type": "surveilance",
    "parent": "153",
    "parent_headline": {
      "de": "5 Verantwortung des Managements ",
      "en": "5 Management responsibility ",
      "ref": "=IF(Sprache=\"d\",$G$131,$H$131)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H153"
    },
    "section": "C",
    "structure": "A.8.3 -6",
    "description": {
      "de": "Maßnahme: Medien, auf denen Informationen gespeichert sind, müssen vor unautorisiertem Zugriff, missbräuchlicher Verwendung oder Verfälschung während des Transports geschützt werden.",
      "en": "Control: Media containing information shall be protected against unauthorized access, misuse or corruption during transportation."
    },
    "marking": "=IF(K154=\"\",\"\",(IF(K154=0,\"not audited\",IF(K154=1,\"\",IF(K154=2,\"V\",IF(K154=3,\"NA\",IF(K154=4,\"HA\",IF(K154=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K154=\"\",0,(IF(K154=1,1,(IF(K154=2,0.8,(IF(K154=3,0.5,IF(K154=4,0,(IF(K154=0,1,(IF(K154=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K154>0,M154,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 155,
    "type": "group",
    "section": "H1",
    "structure": "A.9 -0",
    "description": {
      "de": "A.9 Zugriffs-Überwachung",
      "en": "A.9 Access control"
    },
    "marking": "=IF(K155=\"\",\"\",(IF(K155=0,\"not audited\",IF(K155=1,\"\",IF(K155=2,\"V\",IF(K155=3,\"NA\",IF(K155=4,\"HA\",IF(K155=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M156,M161,M174,M177)),\"\",SUBTOTAL(101,M156,M161,M174,M177))",
    "_P": "=IF(K155>0,M155,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    }
  },
  {
    "_id": 156,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "h",
    "structure": "A.9.1 -0",
    "description": {
      "de": "A.9.1 Geschäftliche Anforderungen in Bezug auf die Zugriffs-Überwachung",
      "en": "A.9.1 Business requirements of access control"
    },
    "marking": "=IF(K156=\"\",\"\",(IF(K156=0,\"not audited\",IF(K156=1,\"\",IF(K156=2,\"V\",IF(K156=3,\"NA\",IF(K156=4,\"HA\",IF(K156=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M157,M159)",
    "_P": "=IF(K156>0,M156,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 157,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.1 -0",
    "description": {
      "de": "A.9.1.1 Politik zur Zugriffsüberwachung",
      "en": "A.9.1.1 Access control policy"
    },
    "marking": "=IF(K157=\"\",\"\",(IF(K157=0,\"not audited\",IF(K157=1,\"\",IF(K157=2,\"V\",IF(K157=3,\"NA\",IF(K157=4,\"HA\",IF(K157=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M158)),\"\",SUBTOTAL(101,M158))",
    "_P": "=IF(K157>0,M157,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H157"
    }
  },
  {
    "_id": 158,
    "type": "surveilance",
    "parent": "157",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H157"
    },
    "section": "C",
    "structure": "A.9.1 -1",
    "description": {
      "de": "Maßnahme: Eine Zugriffsüberwachungspolitik ist auf Grundlage der geschäftlichen und sicherheitsrelevanten Anforderungen zu erstellen, zu dokumentieren und zu bewerten.",
      "en": "Control: An access control policy shall be established, documented and reviewed based on business and information security requirements."
    },
    "marking": "=IF(K158=\"\",\"\",(IF(K158=0,\"not audited\",IF(K158=1,\"\",IF(K158=2,\"V\",IF(K158=3,\"NA\",IF(K158=4,\"HA\",IF(K158=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K158=\"\",0,(IF(K158=1,1,(IF(K158=2,0.8,(IF(K158=3,0.5,IF(K158=4,0,(IF(K158=0,1,(IF(K158=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K158>0,M158,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 159,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.1 -0",
    "description": {
      "de": "A.9.1.2 Zugriff auf Netzwerke und Netzwerkdienste",
      "en": "A.9.1.2 Access to networks and network services"
    },
    "marking": "=IF(K159=\"\",\"\",(IF(K159=0,\"not audited\",IF(K159=1,\"\",IF(K159=2,\"V\",IF(K159=3,\"NA\",IF(K159=4,\"HA\",IF(K159=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M160)),\"\",SUBTOTAL(101,M160))",
    "_P": "=IF(K159>0,M159,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H159"
    }
  },
  {
    "_id": 160,
    "type": "surveilance",
    "parent": "159",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H159"
    },
    "section": "C",
    "structure": "A.9.1 -2",
    "description": {
      "de": "Maßnahme: Benutzer dürfen ausschließlich auf diejenigen Netzwerke und Netzwerkdiensten Zugriff erhalten, zu deren Nutzung sie ausdrücklich autorisiert wurden.",
      "en": "Control: Users shall only be provided with access to the network and network services that they have been specifically authorized to use."
    },
    "maturity": "=IF(K160=\"\",0,(IF(K160=1,1,(IF(K160=2,0.8,(IF(K160=3,0.5,IF(K160=4,0,(IF(K160=0,1,(IF(K160=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 161,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "h",
    "structure": "A.9.2 -0",
    "description": {
      "de": "A.9.2 Benutzerverwaltung von autorisierten Zugriffen auf Systeme und Dienste.",
      "en": "A.9.2 User access management"
    },
    "marking": "=IF(K161=\"\",\"\",(IF(K161=0,\"not audited\",IF(K161=1,\"\",IF(K161=2,\"V\",IF(K161=3,\"NA\",IF(K161=4,\"HA\",IF(K161=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M162,M164,M166)",
    "_P": "=IF(K161>0,M161,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 162,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.2 -0",
    "description": {
      "de": "A.9.2.1 An- und Abmeldung von Benutzern",
      "en": "A.9.2.1 User registration and de-registration"
    },
    "marking": "=IF(K162=\"\",\"\",(IF(K162=0,\"not audited\",IF(K162=1,\"\",IF(K162=2,\"V\",IF(K162=3,\"NA\",IF(K162=4,\"HA\",IF(K162=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M163)),\"\",SUBTOTAL(101,M163))",
    "_P": "=IF(K162>0,M162,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H162"
    }
  },
  {
    "_id": 163,
    "type": "surveilance",
    "parent": "162",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H162"
    },
    "section": "C",
    "structure": "A.9.2 -1",
    "description": {
      "de": "Maßnahme: Es muss ein formales Verfahren für die An- und Abmeldung von Benutzern implementiert werden, um Zugriffsrechte zuweisen zu können. ",
      "en": "Control: A formal user registration and de-registration process shall be implemented to enable assignment of access rights."
    },
    "marking": "=IF(K163=\"\",\"\",(IF(K163=0,\"not audited\",IF(K163=1,\"\",IF(K163=2,\"V\",IF(K163=3,\"NA\",IF(K163=4,\"HA\",IF(K163=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K163=\"\",0,(IF(K163=1,1,(IF(K163=2,0.8,(IF(K163=3,0.5,IF(K163=4,0,(IF(K163=0,1,(IF(K163=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K163>0,M163,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 164,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.2 -0",
    "description": {
      "de": "A.9.2.2 Benutzerverwaltung",
      "en": "A.9.2.2 User access provisioning"
    },
    "marking": "=IF(K164=\"\",\"\",(IF(K164=0,\"not audited\",IF(K164=1,\"\",IF(K164=2,\"V\",IF(K164=3,\"NA\",IF(K164=4,\"HA\",IF(K164=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M165)),\"\",SUBTOTAL(101,M165))",
    "_P": "=IF(K164>0,M164,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H164"
    }
  },
  {
    "_id": 165,
    "type": "surveilance",
    "parent": "164",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H164"
    },
    "section": "C",
    "structure": "A.9.2 -2",
    "description": {
      "de": "Maßnahme: Es muss ein formaler Prozess zur Verwaltung der Benutzerrechte implementiert werden, der die Vergabe, die Änderung und die Zurückziehung für alle Arten von Zugriffsberechtigungen berücksichtigt.",
      "en": "Control: A formal user access provisioning process shall be implemented to assign or revoke access rights for all user types to all systems and services."
    },
    "marking": "=IF(K165=\"\",\"\",(IF(K165=0,\"not audited\",IF(K165=1,\"\",IF(K165=2,\"V\",IF(K165=3,\"NA\",IF(K165=4,\"HA\",IF(K165=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K165=\"\",0,(IF(K165=1,1,(IF(K165=2,0.8,(IF(K165=3,0.5,IF(K165=4,0,(IF(K165=0,1,(IF(K165=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K165>0,M165,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 166,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.2 -0",
    "description": {
      "de": "A.9.2.3 Verwaltung von Sonderrechten",
      "en": "A.9.2.3 Management of privileged access rights"
    },
    "marking": "=IF(K166=\"\",\"\",(IF(K166=0,\"not audited\",IF(K166=1,\"\",IF(K166=2,\"V\",IF(K166=3,\"NA\",IF(K166=4,\"HA\",IF(K166=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M167)),\"\",SUBTOTAL(101,M167))",
    "_P": "=IF(K166>0,M166,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H166"
    }
  },
  {
    "_id": 167,
    "type": "surveilance",
    "parent": "166",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H166"
    },
    "section": "C",
    "structure": "A.9.2 -3",
    "description": {
      "de": "Maßnahme: Die Zuteilung und Nutzung von Sonderzugriffsrechten muss eingeschränkt und überwacht werden.",
      "en": "Control: The allocation and use of privileged access rights shall be restricted and controlled."
    },
    "marking": "=IF(K167=\"\",\"\",(IF(K167=0,\"not audited\",IF(K167=1,\"\",IF(K167=2,\"V\",IF(K167=3,\"NA\",IF(K167=4,\"HA\",IF(K167=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K167=\"\",0,(IF(K167=1,1,(IF(K167=2,0.8,(IF(K167=3,0.5,IF(K167=4,0,(IF(K167=0,1,(IF(K167=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K167>0,M167,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 168,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.2 -0",
    "description": {
      "de": "A.9.2.4 Verwaltung geheimer Authentisierungs-Informationen von Benutzern",
      "en": "A.9.2.4Management of secret authentication information of users"
    },
    "marking": "=IF(K168=\"\",\"\",(IF(K168=0,\"not audited\",IF(K168=1,\"\",IF(K168=2,\"V\",IF(K168=3,\"NA\",IF(K168=4,\"HA\",IF(K168=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M169)),\"\",SUBTOTAL(101,M169))",
    "_P": "=IF(K168>0,M168,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H168"
    }
  },
  {
    "_id": 169,
    "type": "surveilance",
    "parent": "168",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H168"
    },
    "section": "C",
    "structure": "A.9.2 -4",
    "description": {
      "de": "Maßnahme: Die Zuordnung von geheimen Authentisierungsinformationen muss über einen formalen Verwaltungsprozess überwacht werden.",
      "en": "Control: The allocation of secret authentication information shall be controlled through a formal management process."
    },
    "marking": "=IF(K169=\"\",\"\",(IF(K169=0,\"not audited\",IF(K169=1,\"\",IF(K169=2,\"V\",IF(K169=3,\"NA\",IF(K169=4,\"HA\",IF(K169=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K169=\"\",0,(IF(K169=1,1,(IF(K169=2,0.8,(IF(K169=3,0.5,IF(K169=4,0,(IF(K169=0,1,(IF(K169=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K169>0,M169,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 170,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.2 -0",
    "description": {
      "de": "A.9.2.5 Prüfung von Zugriffsberechtigungen der Benutzer",
      "en": "A.9.2.5 Review of user access rights"
    },
    "marking": "=IF(K170=\"\",\"\",(IF(K170=0,\"not audited\",IF(K170=1,\"\",IF(K170=2,\"V\",IF(K170=3,\"NA\",IF(K170=4,\"HA\",IF(K170=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M171)),\"\",SUBTOTAL(101,M171))",
    "_P": "=IF(K170>0,M170,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H170"
    }
  },
  {
    "_id": 171,
    "type": "surveilance",
    "parent": "170",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H170"
    },
    "section": "C",
    "structure": "A.9.2 -5",
    "description": {
      "de": "Maßnahme: Werteeigentümer müssen die Zugriffsberechtigungen der Benutzer in regelmäßigen Abständen prüfen.",
      "en": "Control: Asset owners shall review users’ access rights at regular intervals."
    },
    "marking": "=IF(K171=\"\",\"\",(IF(K171=0,\"not audited\",IF(K171=1,\"\",IF(K171=2,\"V\",IF(K171=3,\"NA\",IF(K171=4,\"HA\",IF(K171=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K171=\"\",0,(IF(K171=1,1,(IF(K171=2,0.8,(IF(K171=3,0.5,IF(K171=4,0,(IF(K171=0,1,(IF(K171=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K171>0,M171,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS "
    }
  },
  {
    "_id": 172,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.2 -0",
    "description": {
      "de": "A.9.2.6 Entzug oder Anpassung von Zugriffsberechtigungen",
      "en": "A.9.2.6 Removal or adjustment of access rights"
    },
    "marking": "=IF(K172=\"\",\"\",(IF(K172=0,\"not audited\",IF(K172=1,\"\",IF(K172=2,\"V\",IF(K172=3,\"NA\",IF(K172=4,\"HA\",IF(K172=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M173)),\"\",SUBTOTAL(101,M173))",
    "_P": "=IF(K172>0,M172,\"x\")",
    "headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H172"
    }
  },
  {
    "_id": 173,
    "type": "surveilance",
    "parent": "172",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=H172"
    },
    "section": "C",
    "structure": "A.9.2 -6",
    "description": {
      "de": "Maßnahme: Die Zugriffsberechtigungen aller Mitarbeiter und externen Benutzer auf Informationen und informationsverarbeitenden Einrichtungen müssen nach Beendigung der Anstellung oder des Vertrags entzogen bzw. bei einer Änderung der Anstellung entsprechend angepasst werden.",
      "en": "Control: The access rights of all employees and external party users to information and information processing facilities shall be removed upon termination of their employment, contract or agreement, or adjusted upon change."
    },
    "maturity": "=IF(K173=\"\",0,(IF(K173=1,1,(IF(K173=2,0.8,(IF(K173=3,0.5,IF(K173=4,0,(IF(K173=0,1,(IF(K173=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 174,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "h",
    "structure": "A.9.3 -0",
    "description": {
      "de": "A.9.3 Benutzerverantwortung",
      "en": "A.9.3 User responsibilities"
    },
    "maturity": "=AVERAGE(M175)",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 175,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.3 -0",
    "description": {
      "de": "A.9.3.1 Verwendung von geheimen Authentisierungs-Informationen",
      "en": "A.9.3.1 Use of secret authentication information"
    },
    "marking": "=IF(K175=\"\",\"\",(IF(K175=0,\"not audited\",IF(K175=1,\"\",IF(K175=2,\"V\",IF(K175=3,\"NA\",IF(K175=4,\"HA\",IF(K175=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M176)),\"\",SUBTOTAL(101,M176))",
    "_P": "=IF(K175>0,M175,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H175"
    }
  },
  {
    "_id": 176,
    "type": "surveilance",
    "parent": "175",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H175"
    },
    "section": "C",
    "structure": "A.9.3 -1",
    "description": {
      "de": "Maßnahme: Von den Benutzern muss verlangt werden, die sicherheitsrelevanten Praktiken der Organisation zur Verwendung von geheimen Authentisierungsinformationen zu befolgen.",
      "en": "Control: Users shall be required to follow the organization’s practices in the use of secret authentication information."
    },
    "maturity": "=IF(K176=\"\",0,(IF(K176=1,1,(IF(K176=2,0.8,(IF(K176=3,0.5,IF(K176=4,0,(IF(K176=0,1,(IF(K176=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 177,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "h",
    "structure": "A.9.4 -0",
    "description": {
      "de": "A.9.4 Überwachung des Zugriffs auf Systeme und Anwendungen",
      "en": "A.9.4 System and application access control"
    },
    "marking": "=IF(K177=\"\",\"\",(IF(K177=0,\"not audited\",IF(K177=1,\"\",IF(K177=2,\"V\",IF(K177=3,\"NA\",IF(K177=4,\"HA\",IF(K177=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M178,M180,M182,M184,M186)",
    "_P": "=IF(K177>0,M177,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 178,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.4.1 -0",
    "description": {
      "de": "A.9.4.1 Beschränkung des Zugriffs auf Informationen",
      "en": "A.9.4.1 Information access restriction"
    },
    "marking": "=IF(K178=\"\",\"\",(IF(K178=0,\"not audited\",IF(K178=1,\"\",IF(K178=2,\"V\",IF(K178=3,\"NA\",IF(K178=4,\"HA\",IF(K178=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M179)),\"\",SUBTOTAL(101,M179))",
    "_P": "=IF(K178>0,M178,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H178"
    }
  },
  {
    "_id": 179,
    "type": "surveilance",
    "parent": "178",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H178"
    },
    "section": "C",
    "structure": "A.9.4.1 -1",
    "description": {
      "de": "Maßnahme: Der Zugriff auf Funktionen von Informations- und Anwendungssystemen muss entsprechend der Politik zur Zugriffsüberwachung beschränkt werden.",
      "en": "Control: Access to information and application system functions shall be restricted in accordance with the access control policy."
    },
    "marking": "=IF(K179=\"\",\"\",(IF(K179=0,\"not audited\",IF(K179=1,\"\",IF(K179=2,\"V\",IF(K179=3,\"NA\",IF(K179=4,\"HA\",IF(K179=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K179=\"\",0,(IF(K179=1,1,(IF(K179=2,0.8,(IF(K179=3,0.5,IF(K179=4,0,(IF(K179=0,1,(IF(K179=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K179>0,M179,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 180,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.4.2 -0",
    "description": {
      "de": "A.9.4.2 Sichere Anmeldeverfahren",
      "en": "A.9.4.2 Secure log-on procedures"
    },
    "marking": "=IF(K180=\"\",\"\",(IF(K180=0,\"not audited\",IF(K180=1,\"\",IF(K180=2,\"V\",IF(K180=3,\"NA\",IF(K180=4,\"HA\",IF(K180=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M181)),\"\",SUBTOTAL(101,M181))",
    "_P": "=IF(K180>0,M180,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H180"
    }
  },
  {
    "_id": 181,
    "type": "surveilance",
    "parent": "180",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H180"
    },
    "section": "C",
    "structure": "A.9.4.2 -1",
    "description": {
      "de": "Maßnahme: Der Zugriff auf Systeme und Anwendungen muss über ein sicheres Anmeldeverfahren kontrolliert werden, wenn dies gemäß der Zugriffsüberwachungspolitik erforderlich ist.",
      "en": "Control: Where required by the access control policy, access to systems and applications shall be controlled by a secure log-on procedure."
    },
    "marking": "=IF(K181=\"\",\"\",(IF(K181=0,\"not audited\",IF(K181=1,\"\",IF(K181=2,\"V\",IF(K181=3,\"NA\",IF(K181=4,\"HA\",IF(K181=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K181=\"\",0,(IF(K181=1,1,(IF(K181=2,0.8,(IF(K181=3,0.5,IF(K181=4,0,(IF(K181=0,1,(IF(K181=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K181>0,M181,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 182,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.4.3 -0",
    "description": {
      "de": "A.9.4.3 Passwort Managementsystem",
      "en": "A.9.4.3 Password management system"
    },
    "marking": "=IF(K182=\"\",\"\",(IF(K182=0,\"not audited\",IF(K182=1,\"\",IF(K182=2,\"V\",IF(K182=3,\"NA\",IF(K182=4,\"HA\",IF(K182=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M183)),\"\",SUBTOTAL(101,M183))",
    "_P": "=IF(K182>0,M182,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H182"
    }
  },
  {
    "_id": 183,
    "type": "surveilance",
    "parent": "182",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H182"
    },
    "section": "C",
    "structure": "A.9.4.3 -1",
    "description": {
      "de": "Maßnahme: Passwort Managementsysteme müssen starke Passwörter einfordern und interaktiv sein .",
      "en": "Control: Password management systems shall be interactive and shall ensure quality passwords."
    },
    "marking": "=IF(K183=\"\",\"\",(IF(K183=0,\"not audited\",IF(K183=1,\"\",IF(K183=2,\"V\",IF(K183=3,\"NA\",IF(K183=4,\"HA\",IF(K183=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K183=\"\",0,(IF(K183=1,1,(IF(K183=2,0.8,(IF(K183=3,0.5,IF(K183=4,0,(IF(K183=0,1,(IF(K183=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K183>0,M183,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 184,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.4.4 -0",
    "description": {
      "de": "A.9.4.4 Verwendung von Anwenderprogrammen mit Sonderberechtigungen",
      "en": "A 9.4.3.4 Use of privileged utility programs"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M185)),\"\",SUBTOTAL(101,M185))"
  },
  {
    "_id": 185,
    "type": "surveilance",
    "parent": "184",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "ref": "=H184"
    },
    "section": "C",
    "structure": "A.9.4.4 -1",
    "description": {
      "de": "Maßnahme: Die Verwendung von Anwenderprogrammen, die die Möglichkeit der Umgehung von System- und Anwendungs-Überwachungen bieten, müssen beschränkt und streng überwacht werden.",
      "en": "Control: The use of utility programs that might be capable of overriding system and application controls shall be restricted and tightly controlled."
    },
    "marking": "=IF(K185=\"\",\"\",(IF(K185=0,\"not audited\",IF(K185=1,\"\",IF(K185=2,\"V\",IF(K185=3,\"NA\",IF(K185=4,\"HA\",IF(K185=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K185=\"\",0,(IF(K185=1,1,(IF(K185=2,0.8,(IF(K185=3,0.5,IF(K185=4,0,(IF(K185=0,1,(IF(K185=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K185>0,M185,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 186,
    "type": "group",
    "parent": "155",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "section": "b",
    "structure": "A.9.4.5 -0",
    "description": {
      "de": "A.9.4.5 Überwachung des Zugriffs auf Software-Quellcode",
      "en": "A.9.4.5 Access control to program source code"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M187)),\"\",SUBTOTAL(101,M187))",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H186"
    }
  },
  {
    "_id": 187,
    "type": "surveilance",
    "parent": "186",
    "parent_headline": {
      "de": "7 Managementbewertung des ISMS",
      "en": "7 Management review of the ISMS ",
      "ref": "=IF(Sprache=\"d\",$G$155,$H$155)"
    },
    "group": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H186"
    },
    "section": "C",
    "structure": "A.9.4.5 -1",
    "description": {
      "de": "Maßnahme: Der Zugriff auf den Software-Quellcode muss beschränkt werden.",
      "en": "Control: Access to program source code shall be restricted."
    },
    "marking": "=IF(K187=\"\",\"\",(IF(K187=0,\"not audited\",IF(K187=1,\"\",IF(K187=2,\"V\",IF(K187=3,\"NA\",IF(K187=4,\"HA\",IF(K187=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K187=\"\",0,(IF(K187=1,1,(IF(K187=2,0.8,(IF(K187=3,0.5,IF(K187=4,0,(IF(K187=0,1,(IF(K187=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K187>0,M187,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 188,
    "type": "group",
    "section": "H1",
    "structure": "A.10-0",
    "description": {
      "de": "A.10 Kryptographie",
      "en": "A.10 Cryptography"
    },
    "marking": "=IF(K188=\"\",\"\",(IF(K188=0,\"not audited\",IF(K188=1,\"\",IF(K188=2,\"V\",IF(K188=3,\"NA\",IF(K188=4,\"HA\",IF(K188=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M189)),\"\",SUBTOTAL(101,M189))",
    "_P": "=IF(K188>0,M188,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$188,$H$188)"
    }
  },
  {
    "_id": 189,
    "type": "group",
    "parent": "188",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$188,$H$188)"
    },
    "section": "h",
    "structure": "A.10.1-0",
    "description": {
      "de": "A.10.1 KryptographischeMaßnahmen",
      "en": "A.10.1 Cryptographic controls"
    },
    "marking": "=IF(K189=\"\",\"\",(IF(K189=0,\"not audited\",IF(K189=1,\"\",IF(K189=2,\"V\",IF(K189=3,\"NA\",IF(K189=4,\"HA\",IF(K189=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M190,M192)",
    "_P": "=IF(K189>0,M189,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 190,
    "type": "group",
    "parent": "188",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$188,$H$188)"
    },
    "section": "b",
    "structure": "A.10.1-0",
    "description": {
      "de": "A.10.1.1 Politik zur Nutzung von kryptographischenMaßnahmen",
      "en": "A.10.1.1 Policy on the use of cryptographic controls"
    },
    "marking": "=IF(K190=\"\",\"\",(IF(K190=0,\"not audited\",IF(K190=1,\"\",IF(K190=2,\"V\",IF(K190=3,\"NA\",IF(K190=4,\"HA\",IF(K190=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M191)),\"\",SUBTOTAL(101,M191))",
    "_P": "=IF(K190>0,M190,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H190"
    }
  },
  {
    "_id": 191,
    "type": "surveilance",
    "parent": "190",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$188,$H$188)"
    },
    "group": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H190"
    },
    "section": "C",
    "structure": "A.10.1-1",
    "description": {
      "de": "Maßnahme: Eine Politik zur Verwendung von kryptographischenMaßnahmen für den Schutz von Informationen ist zu entwickeln und zu implementieren.",
      "en": "Control: A policy on the use of cryptographic controls for protection of information shall be developed and implemented."
    },
    "marking": "=IF(K191=\"\",\"\",(IF(K191=0,\"not audited\",IF(K191=1,\"\",IF(K191=2,\"V\",IF(K191=3,\"NA\",IF(K191=4,\"HA\",IF(K191=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K191=\"\",0,(IF(K191=1,1,(IF(K191=2,0.8,(IF(K191=3,0.5,IF(K191=4,0,(IF(K191=0,1,(IF(K191=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K191>0,M191,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 192,
    "type": "group",
    "parent": "188",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$188,$H$188)"
    },
    "section": "b",
    "structure": "A.10.1-0",
    "description": {
      "de": "A.10.1.2 Verwaltung von Schlüsseln",
      "en": "A.10.1.2 Key management"
    },
    "marking": "=IF(K192=\"\",\"\",(IF(K192=0,\"not audited\",IF(K192=1,\"\",IF(K192=2,\"V\",IF(K192=3,\"NA\",IF(K192=4,\"HA\",IF(K192=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M193)),\"\",SUBTOTAL(101,M193))",
    "_P": "=IF(K192>0,M192,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H192"
    }
  },
  {
    "_id": 193,
    "type": "surveilance",
    "parent": "192",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$188,$H$188)"
    },
    "changes": "c",
    "group": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H192"
    },
    "section": "C",
    "structure": "A.10.1-2",
    "description": {
      "de": "Maßnahme: Eine Politik zur Verwendung, zum Schutz und zur Gültigkeitsdauer von kryptographischen Schlüsseln ist zu entwickeln und über deren gesamten Nutzungsdauer hinweg umzusetzen.",
      "en": "Control: A policy on the use, protection and lifetime of cryptographic keys shall be developed and implemented through their whole lifecycle."
    },
    "marking": "=IF(K193=\"\",\"\",(IF(K193=0,\"not audited\",IF(K193=1,\"\",IF(K193=2,\"V\",IF(K193=3,\"NA\",IF(K193=4,\"HA\",IF(K193=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K193=\"\",0,(IF(K193=1,1,(IF(K193=2,0.8,(IF(K193=3,0.5,IF(K193=4,0,(IF(K193=0,1,(IF(K193=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K193>0,M193,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 194,
    "type": "group",
    "section": "H1",
    "structure": "A.11-0",
    "description": {
      "de": "A.11 Physikalische und umgebungsbezogene Sicherheit",
      "en": "A.11 Physical and environmental security"
    },
    "marking": "=IF(K194=\"\",\"\",(IF(K194=0,\"not audited\",IF(K194=1,\"\",IF(K194=2,\"V\",IF(K194=3,\"NA\",IF(K194=4,\"HA\",IF(K194=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M195,M208)),\"\",SUBTOTAL(101,M195,M208))",
    "_P": "=IF(K194>0,M194,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    }
  },
  {
    "_id": 195,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "h",
    "structure": "A.11.1-0",
    "description": {
      "de": "A.11.1 Sicherheitsbereiche",
      "en": "A.11.1 Secure areas"
    },
    "marking": "=IF(K195=\"\",\"\",(IF(K195=0,\"not audited\",IF(K195=1,\"\",IF(K195=2,\"V\",IF(K195=3,\"NA\",IF(K195=4,\"HA\",IF(K195=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M196,M198,M200,M202,M204,M206)",
    "_P": "=IF(K195>0,M195,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement "
    }
  },
  {
    "_id": 196,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.1-0",
    "description": {
      "de": "A.11.1.1 Physikalische Sicherheitszone",
      "en": "A.11.1.1 Physical security perimeter"
    },
    "marking": "=IF(K196=\"\",\"\",(IF(K196=0,\"not audited\",IF(K196=1,\"\",IF(K196=2,\"V\",IF(K196=3,\"NA\",IF(K196=4,\"HA\",IF(K196=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M197)),\"\",SUBTOTAL(101,M197))",
    "_P": "=IF(K196>0,M196,\"x\")",
    "headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H196"
    }
  },
  {
    "_id": 197,
    "type": "surveilance",
    "parent": "196",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=H196"
    },
    "section": "C",
    "structure": "A.11.1-1",
    "description": {
      "de": "Maßnahme: Zum Schutz von Bereichen, in denen sich entweder vertrauliche oder betriebswichtige Informationen oder informationsverarbeitende Einrichtungen befinden, sind Sicherheitszonen festzulegen und zu verwenden.",
      "en": "Control: Security perimeters shall be defined and used to protect areas that contain either sensitive or critical information and information processing facilities."
    },
    "maturity": "=IF(K197=\"\",0,(IF(K197=1,1,(IF(K197=2,0.8,(IF(K197=3,0.5,IF(K197=4,0,(IF(K197=0,1,(IF(K197=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": " ",
      "en": " "
    },
    "assessment": {
      "de": "Anhang A (normativ)",
      "en": "Annex A (normative) "
    }
  },
  {
    "_id": 198,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.1-0",
    "description": {
      "de": "A.11.1.2 Physikalische Zutritts-Überwachung",
      "en": "A.11.1.2 Physical entry controls"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M199)),\"\",SUBTOTAL(101,M199))",
    "headline": {
      "de": " ",
      "en": " ",
      "ref": "=H198"
    },
    "assessment": {
      "de": "Maßnahmenziele und Maßnahmen",
      "en": "Control objectives and controls "
    }
  },
  {
    "_id": 199,
    "type": "surveilance",
    "parent": "198",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": " ",
      "en": " ",
      "ref": "=H198"
    },
    "section": "C",
    "structure": "A.11.1-2",
    "description": {
      "de": "Maßnahme: Sicherheitsbereiche müssen durch angemessene Zutritts-Überwachungen geschützt werden, durch die sichergestellt ist, dass nur autorisiertes Personal Zutritt hat.",
      "en": "Control: Secure areas shall be protected by appropriate entry controls to ensure that only authorized personnel are allowed access."
    },
    "maturity": "=IF(K199=\"\",0,(IF(K199=1,1,(IF(K199=2,0.8,(IF(K199=3,0.5,IF(K199=4,0,(IF(K199=0,1,(IF(K199=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.5 Sicherheits-Politik",
      "en": "A.5 Security policy "
    }
  },
  {
    "_id": 200,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.1-0",
    "description": {
      "de": "A.11.1.3 Sicherung von Büros, Räumen und Einrichtungen",
      "en": "A.11.1.3 Securing offices, rooms and facilities"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M201)),\"\",SUBTOTAL(101,M201))",
    "headline": {
      "de": "A.5 Sicherheits-Politik",
      "en": "A.5 Security policy ",
      "ref": "=H200"
    }
  },
  {
    "_id": 201,
    "type": "surveilance",
    "parent": "200",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.5 Sicherheits-Politik",
      "en": "A.5 Security policy ",
      "ref": "=H200"
    },
    "section": "C",
    "structure": "A.11.1-3",
    "description": {
      "de": "Maßnahme: Es sind physikalische Sicherungsvorkehrungen für Büros, Räume und Einrichtungen zu konzipieren und anzuwenden.",
      "en": "Control: Physical security for offices, rooms and facilities shall be designed and applied."
    },
    "marking": "=IF(K201=\"\",\"\",(IF(K201=0,\"not audited\",IF(K201=1,\"\",IF(K201=2,\"V\",IF(K201=3,\"NA\",IF(K201=4,\"HA\",IF(K201=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K201=\"\",0,(IF(K201=1,1,(IF(K201=2,0.8,(IF(K201=3,0.5,IF(K201=4,0,(IF(K201=0,1,(IF(K201=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K201>0,M201,\"x\")",
    "headline": {
      "de": "A.5 Sicherheits-Politik",
      "en": "A.5 Security policy "
    }
  },
  {
    "_id": 202,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.1-0",
    "description": {
      "de": "A.11.1.4 Schutz vor externen und umweltbedingten Bedrohungen",
      "en": "A.11.1.4Protecting against external and environmental threats"
    },
    "marking": "=IF(K202=\"\",\"\",(IF(K202=0,\"not audited\",IF(K202=1,\"\",IF(K202=2,\"V\",IF(K202=3,\"NA\",IF(K202=4,\"HA\",IF(K202=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M203)),\"\",SUBTOTAL(101,M203))",
    "_P": "=IF(K202>0,M202,\"x\")"
  },
  {
    "_id": 203,
    "type": "surveilance",
    "parent": "202",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "ref": "=H202"
    },
    "section": "C",
    "structure": "A.11.1-4",
    "description": {
      "de": "Maßnahme: Es sind physikalische Schutzvorkehrungen gegen Naturkatastrophen, vorsätzliche Angriffe oder Unfälle zu konzipieren und anzuwenden.",
      "en": "Control: Physical protection against natural disasters, malicious attack or accidents shall be designed and applied."
    },
    "marking": "=IF(K203=\"\",\"\",(IF(K203=0,\"not audited\",IF(K203=1,\"\",IF(K203=2,\"V\",IF(K203=3,\"NA\",IF(K203=4,\"HA\",IF(K203=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K203=\"\",0,(IF(K203=1,1,(IF(K203=2,0.8,(IF(K203=3,0.5,IF(K203=4,0,(IF(K203=0,1,(IF(K203=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K203>0,M203,\"x\")"
  },
  {
    "_id": 204,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.1-0",
    "description": {
      "de": "A.11.1.5 Arbeit in Sicherheitsbereichen",
      "en": "A.11.1.5 Working in secure areas"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M205)),\"\",SUBTOTAL(101,M205))",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H204"
    }
  },
  {
    "_id": 205,
    "type": "surveilance",
    "parent": "204",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H204"
    },
    "section": "C",
    "structure": "A.11.1-5",
    "description": {
      "de": "Maßnahme: Es sind Verfahren für die Arbeit in Sicherheitsbereichen zu konzipieren und anzuwenden.",
      "en": "Control: Procedures for working in secure areas shall be designed and applied."
    },
    "maturity": "=IF(K205=\"\",0,(IF(K205=1,1,(IF(K205=2,0.8,(IF(K205=3,0.5,IF(K205=4,0,(IF(K205=0,1,(IF(K205=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security "
    }
  },
  {
    "_id": 206,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.1-0",
    "description": {
      "de": "A.11.1.6 Anlieferungs- und Ladezonen",
      "en": "A.11.1.6 Delivery and loading areas"
    },
    "marking": "=IF(K206=\"\",\"\",(IF(K206=0,\"not audited\",IF(K206=1,\"\",IF(K206=2,\"V\",IF(K206=3,\"NA\",IF(K206=4,\"HA\",IF(K206=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M207)),\"\",SUBTOTAL(101,M207))",
    "_P": "=IF(K206>0,M206,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H206"
    }
  },
  {
    "_id": 207,
    "type": "surveilance",
    "parent": "206",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H206"
    },
    "section": "C",
    "structure": "A.11.1-6",
    "description": {
      "de": "Maßnahme: Zugangspunkte wie Anlieferungs- und Ladezonen sowie andere Punkte, über die sich unautorisierte Personen Zugang zu den Betriebsgebäuden verschaffen könnten, müssen überwacht und nach Möglichkeit von informationsverarbeitenden Einrichtungen isoliert werden, um unautorisierten Zutritt zu verhindern.",
      "en": "Control: Access points such as delivery and loading areas and other points where unauthorized persons could enter the premises shall be controlled and, if possible, isolated from information processing"
    },
    "marking": "=IF(K207=\"\",\"\",(IF(K207=0,\"not audited\",IF(K207=1,\"\",IF(K207=2,\"V\",IF(K207=3,\"NA\",IF(K207=4,\"HA\",IF(K207=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K207=\"\",0,(IF(K207=1,1,(IF(K207=2,0.8,(IF(K207=3,0.5,IF(K207=4,0,(IF(K207=0,1,(IF(K207=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K207>0,M207,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security "
    }
  },
  {
    "_id": 208,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "h",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2 Betriebsmittel",
      "en": "A.11.2 Equipment"
    },
    "marking": "=IF(K208=\"\",\"\",(IF(K208=0,\"not audited\",IF(K208=1,\"\",IF(K208=2,\"V\",IF(K208=3,\"NA\",IF(K208=4,\"HA\",IF(K208=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M209,M211,M213,M215,M217,M219,M221,M223,M225)",
    "_P": "=IF(K208>0,M208,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security "
    }
  },
  {
    "_id": 209,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2.1 Platzierung und Schutz von Betriebsmitteln",
      "en": "A.11.2.1 Equipment siting and protection"
    },
    "marking": "=IF(K209=\"\",\"\",(IF(K209=0,\"not audited\",IF(K209=1,\"\",IF(K209=2,\"V\",IF(K209=3,\"NA\",IF(K209=4,\"HA\",IF(K209=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M210)),\"\",SUBTOTAL(101,M210))",
    "_P": "=IF(K209>0,M209,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H209"
    }
  },
  {
    "_id": 210,
    "type": "surveilance",
    "parent": "209",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H209"
    },
    "section": "C",
    "structure": "A.11.2-1",
    "description": {
      "de": "Maßnahme: Betriebsmittel sind so zu platzieren und zu schützen, dass Risiken durch Umweltbedrohungen und Gefährdungen sowie Möglichkeiten für den unautorisierten Zugriff verringert werden.",
      "en": "Control: Equipment shall be sited and protected to reduce the risks from environmental threats and hazards, and opportunities for unauthorized access."
    },
    "marking": "=IF(K210=\"\",\"\",(IF(K210=0,\"not audited\",IF(K210=1,\"\",IF(K210=2,\"V\",IF(K210=3,\"NA\",IF(K210=4,\"HA\",IF(K210=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K210=\"\",0,(IF(K210=1,1,(IF(K210=2,0.8,(IF(K210=3,0.5,IF(K210=4,0,(IF(K210=0,1,(IF(K210=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K210>0,M210,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security "
    }
  },
  {
    "_id": 211,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2.2 Versorgungseinrichtungen",
      "en": "A.11.2.2 Supporting utilities"
    },
    "marking": "=IF(K211=\"\",\"\",(IF(K211=0,\"not audited\",IF(K211=1,\"\",IF(K211=2,\"V\",IF(K211=3,\"NA\",IF(K211=4,\"HA\",IF(K211=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M212)),\"\",SUBTOTAL(101,M212))",
    "_P": "=IF(K211>0,M211,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H211"
    }
  },
  {
    "_id": 212,
    "type": "surveilance",
    "parent": "211",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H211"
    },
    "section": "C",
    "structure": "A.11.2-2",
    "description": {
      "de": "Maßnahme: Betriebsmittel müssen vor Stromausfällen und anderen Betriebsunterbrechungen durch Ausfälle von Versorgungseinrichtungen geschützt werden.",
      "en": "Control: Equipment shall be protected from power failures and other disruptions caused by failures in supporting utilities."
    },
    "marking": "=IF(K212=\"\",\"\",(IF(K212=0,\"not audited\",IF(K212=1,\"\",IF(K212=2,\"V\",IF(K212=3,\"NA\",IF(K212=4,\"HA\",IF(K212=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K212=\"\",0,(IF(K212=1,1,(IF(K212=2,0.8,(IF(K212=3,0.5,IF(K212=4,0,(IF(K212=0,1,(IF(K212=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K212>0,M212,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security "
    }
  },
  {
    "_id": 213,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2.3 Sicherheit der Verkabelung",
      "en": "A.11.2.3 Cabling security"
    },
    "marking": "=IF(K213=\"\",\"\",(IF(K213=0,\"not audited\",IF(K213=1,\"\",IF(K213=2,\"V\",IF(K213=3,\"NA\",IF(K213=4,\"HA\",IF(K213=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M214)),\"\",SUBTOTAL(101,M214))",
    "_P": "=IF(K213>0,M213,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H213"
    }
  },
  {
    "_id": 214,
    "type": "surveilance",
    "parent": "213",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H213"
    },
    "section": "C",
    "structure": "A.11.2-3",
    "description": {
      "de": "Maßnahme: Stromversorgungs- und Telekommunikationskabel, die zur Übertragung von Daten oder zur Unterstützung von Informationsdiensten verwendet werden, sind vor dem Abfangen der Daten sowie vor Beeinträchtigung oder Beschädigung zu schützen.",
      "en": "Control: Power and telecommunications cabling carrying data or supporting information services shall be protected from interception, interference or damage."
    },
    "marking": "=IF(K214=\"\",\"\",(IF(K214=0,\"not audited\",IF(K214=1,\"\",IF(K214=2,\"V\",IF(K214=3,\"NA\",IF(K214=4,\"HA\",IF(K214=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K214=\"\",0,(IF(K214=1,1,(IF(K214=2,0.8,(IF(K214=3,0.5,IF(K214=4,0,(IF(K214=0,1,(IF(K214=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K214>0,M214,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security "
    }
  },
  {
    "_id": 215,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2.4 Instandhaltung von Gerätschaften",
      "en": "A.11.2.4 Equipment maintenance"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M216)),\"\",SUBTOTAL(101,M216))",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H215"
    }
  },
  {
    "_id": 216,
    "type": "surveilance",
    "parent": "215",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H215"
    },
    "section": "C",
    "structure": "A.11.2-4",
    "description": {
      "de": "Maßnahme: Gerätschaften müssen ordnungsgemäß instand gehalten und gepflegt werden, um ihre Verfügbarkeit und Integrität sicherzustellen.",
      "en": "Control: Equipment shall be correctly maintained to ensure its continued availability and integrity."
    },
    "marking": "=IF(K216=\"\",\"\",(IF(K216=0,\"not audited\",IF(K216=1,\"\",IF(K216=2,\"V\",IF(K216=3,\"NA\",IF(K216=4,\"HA\",IF(K216=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K216=\"\",0,(IF(K216=1,1,(IF(K216=2,0.8,(IF(K216=3,0.5,IF(K216=4,0,(IF(K216=0,1,(IF(K216=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K216>0,M216,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security "
    }
  },
  {
    "_id": 217,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2.5 Entfernung von Werten",
      "en": "A.11.2.5 Removal of assets"
    },
    "marking": "=IF(K217=\"\",\"\",(IF(K217=0,\"not audited\",IF(K217=1,\"\",IF(K217=2,\"V\",IF(K217=3,\"NA\",IF(K217=4,\"HA\",IF(K217=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M218)),\"\",SUBTOTAL(101,M218))",
    "_P": "=IF(K217>0,M217,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H217"
    }
  },
  {
    "_id": 218,
    "type": "surveilance",
    "parent": "217",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H217"
    },
    "section": "C",
    "structure": "A.11.2-5",
    "description": {
      "de": "Maßnahme: Ausstattung, Informationen oder Software dürfen nicht ohne vorherige Autorisierung vom Standort entfernt werden.",
      "en": "Control: Equipment, information or software shall not be taken off-site without prior authorization."
    },
    "marking": "=IF(K218=\"\",\"\",(IF(K218=0,\"not audited\",IF(K218=1,\"\",IF(K218=2,\"V\",IF(K218=3,\"NA\",IF(K218=4,\"HA\",IF(K218=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K218=\"\",0,(IF(K218=1,1,(IF(K218=2,0.8,(IF(K218=3,0.5,IF(K218=4,0,(IF(K218=0,1,(IF(K218=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K218>0,M218,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security "
    }
  },
  {
    "_id": 219,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2.6 Sicherheit von Betriebsmitteln und Werten außerhalb der Betriebsgebäude",
      "en": "A.11.2.6Security of equipment and assets off-premises"
    },
    "marking": "=IF(K219=\"\",\"\",(IF(K219=0,\"not audited\",IF(K219=1,\"\",IF(K219=2,\"V\",IF(K219=3,\"NA\",IF(K219=4,\"HA\",IF(K219=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M220)),\"\",SUBTOTAL(101,M220))",
    "_P": "=IF(K219>0,M219,\"x\")",
    "headline": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H219"
    }
  },
  {
    "_id": 220,
    "type": "surveilance",
    "parent": "219",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.6 Organisation der Informationssicherheit",
      "en": "A.6  Organization of information security ",
      "ref": "=H219"
    },
    "section": "C",
    "structure": "A.11.2-6",
    "description": {
      "de": "Maßnahme: Sicherheitsvorkehrungen werden unter Berücksichtigung der verschiedenen Risiken bei Arbeiten außerhalb der Betriebsgebäude der Organisation auch auf Werte außerhalb des Standorts angewandt.",
      "en": "Control: Security shall be applied to off-site assets taking into account the different risks of working outside the organization’s premises."
    },
    "maturity": "=IF(K220=\"\",0,(IF(K220=1,1,(IF(K220=2,0.8,(IF(K220=3,0.5,IF(K220=4,0,(IF(K220=0,1,(IF(K220=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management"
    }
  },
  {
    "_id": 221,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2.7 Sichere Entsorgung oder Wiederverwendung von Betriebsmitteln",
      "en": "A.11.2.7 Secure disposal or reuse of equipment"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M222)),\"\",SUBTOTAL(101,M222))",
    "headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=H221"
    }
  },
  {
    "_id": 222,
    "type": "surveilance",
    "parent": "221",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=H221"
    },
    "section": "C",
    "structure": "A.11.2-7",
    "description": {
      "de": "Maßnahme: Alle Geräte, die Speichermedien enthalten, müssen vor ihrer Entsorgung oder Wiederverwendung überprüft werden, um sicherzustellen, dass vertrauliche Daten und lizenzierte Software entfernt oder sicher überschrieben wurden.",
      "en": "Control: All items of equipment containing storage media shall be verified to ensure that any sensitive data and licensed software has been removed or securely overwritten prior to disposal or re-use."
    },
    "marking": "=IF(K222=\"\",\"\",(IF(K222=0,\"not audited\",IF(K222=1,\"\",IF(K222=2,\"V\",IF(K222=3,\"NA\",IF(K222=4,\"HA\",IF(K222=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K222=\"\",0,(IF(K222=1,1,(IF(K222=2,0.8,(IF(K222=3,0.5,IF(K222=4,0,(IF(K222=0,1,(IF(K222=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K222>0,M222,\"x\")",
    "headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management"
    }
  },
  {
    "_id": 223,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2.8 Unbeaufsichtigte Benutzerausstattung",
      "en": "A.11.2.8 Unattended user equipment"
    },
    "marking": "=IF(K223=\"\",\"\",(IF(K223=0,\"not audited\",IF(K223=1,\"\",IF(K223=2,\"V\",IF(K223=3,\"NA\",IF(K223=4,\"HA\",IF(K223=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M224)),\"\",SUBTOTAL(101,M224))",
    "_P": "=IF(K223>0,M223,\"x\")",
    "headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=H223"
    }
  },
  {
    "_id": 224,
    "type": "surveilance",
    "parent": "223",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=H223"
    },
    "section": "C",
    "structure": "A.11.2-8",
    "description": {
      "de": "Maßnahme: Benutzer müssen sicherstellen, dass unbeaufsichtigte Ausstattung angemessen geschützt ist.",
      "en": "Control: Users shall ensure that unattended equipment has appropriate protection."
    },
    "marking": "=IF(K224=\"\",\"\",(IF(K224=0,\"not audited\",IF(K224=1,\"\",IF(K224=2,\"V\",IF(K224=3,\"NA\",IF(K224=4,\"HA\",IF(K224=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K224=\"\",0,(IF(K224=1,1,(IF(K224=2,0.8,(IF(K224=3,0.5,IF(K224=4,0,(IF(K224=0,1,(IF(K224=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K224>0,M224,\"x\")",
    "headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management"
    }
  },
  {
    "_id": 225,
    "type": "group",
    "parent": "194",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "section": "b",
    "structure": "A.11.2-0",
    "description": {
      "de": "A.11.2.9 Politik des aufgeräumten Schreibtischs und des leeren Bildschirms",
      "en": "A.11.2.9 Clear desk and clear screen policy"
    },
    "marking": "=IF(K225=\"\",\"\",(IF(K225=0,\"not audited\",IF(K225=1,\"\",IF(K225=2,\"V\",IF(K225=3,\"NA\",IF(K225=4,\"HA\",IF(K225=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M226)),\"\",SUBTOTAL(101,M226))",
    "_P": "=IF(K225>0,M225,\"x\")",
    "headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=H225"
    }
  },
  {
    "_id": 226,
    "type": "surveilance",
    "parent": "225",
    "parent_headline": {
      "de": "8 Verbesserung des ISMS ",
      "en": "8 ISMS improvement ",
      "ref": "=IF(Sprache=\"d\",$G$194,$H$194)"
    },
    "group": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=H225"
    },
    "section": "C",
    "structure": "A.11.2-9",
    "description": {
      "de": "Maßnahme: Eine Politik des aufgeräumten Schreibtisches für Papiere und Wechselmedien sowie des leeren Bildschirms für informationsverarbeitende Einrichtungen muss Anwendung finden.",
      "en": "Control: A clear desk policy for papers and removable storage media and a clear screen policy for information processing facilities shall be adopted."
    },
    "maturity": "=IF(K226=\"\",0,(IF(K226=1,1,(IF(K226=2,0.8,(IF(K226=3,0.5,IF(K226=4,0,(IF(K226=0,1,(IF(K226=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management"
    }
  },
  {
    "_id": 227,
    "type": "group",
    "section": "H1",
    "structure": "A.12-0",
    "description": {
      "de": "A.12 Betriebssicherheit",
      "en": "A.12 Operations security"
    },
    "marking": "=IF(K227=\"\",\"\",(IF(K227=0,\"not audited\",IF(K227=1,\"\",IF(K227=2,\"V\",IF(K227=3,\"NA\",IF(K227=4,\"HA\",IF(K227=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M228,M237,M240,M243,M252,M255,M260)),\"\",SUBTOTAL(101,M228,M237,M240,M243,M252,M255,M260))",
    "_P": "=IF(K227>0,M227,\"x\")",
    "headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    }
  },
  {
    "_id": 228,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "h",
    "structure": "A.12.1-0",
    "description": {
      "de": "A.12.1 Betriebsverfahren und Zuständigkeiten",
      "en": "A.12.1 Operational procedures and responsibilities"
    },
    "marking": "=IF(K228=\"\",\"\",(IF(K228=0,\"not audited\",IF(K228=1,\"\",IF(K228=2,\"V\",IF(K228=3,\"NA\",IF(K228=4,\"HA\",IF(K228=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M229,M231,M233,M235)",
    "_P": "=IF(K228>0,M228,\"x\")",
    "headline": {
      "de": "A.7 Management der Werte / Asset management"
    }
  },
  {
    "_id": 229,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.1-0",
    "description": {
      "de": "A.12.1.1 Dokumentierte Betriebsverfahren",
      "en": "A.12.1.1 Documented operating procedures"
    },
    "marking": "=IF(K229=\"\",\"\",(IF(K229=0,\"not audited\",IF(K229=1,\"\",IF(K229=2,\"V\",IF(K229=3,\"NA\",IF(K229=4,\"HA\",IF(K229=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M230)),\"\",SUBTOTAL(101,M230))",
    "_P": "=IF(K229>0,M229,\"x\")",
    "headline": {
      "de": "A.7 Management der Werte / Asset management",
      "ref": "=H229"
    }
  },
  {
    "_id": 230,
    "type": "surveilance",
    "parent": "229",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.7 Management der Werte / Asset management",
      "ref": "=H229"
    },
    "section": "C",
    "structure": "A.12.1-1",
    "description": {
      "de": "Maßnahme: Die Betriebsverfahren müssen dokumentiert und allen Benutzern zugänglich gemacht werden, die sie benötigen.",
      "en": "Control: Operating procedures shall be documented and made available to all users who need them."
    },
    "maturity": "=IF(K230=\"\",0,(IF(K230=1,1,(IF(K230=2,0.8,(IF(K230=3,0.5,IF(K230=4,0,(IF(K230=0,1,(IF(K230=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 231,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.1-0",
    "description": {
      "de": "A.12.1.2 Änderungs-Management",
      "en": "A.12.1.2 Change management"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M232)),\"\",SUBTOTAL(101,M232))",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H231"
    }
  },
  {
    "_id": 232,
    "type": "surveilance",
    "parent": "231",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H231"
    },
    "section": "C",
    "structure": "A.12.1-2",
    "description": {
      "de": "Maßnahme: Änderungen der Organisation, der Geschäftsprozesse, von Datenverarbeitungseinrichtungen und Systemen sind zu überwachen.",
      "en": "Control: Changes to the organization, business processes, information processing facilities and systems that affect information security shall be controlled."
    },
    "marking": "=IF(K232=\"\",\"\",(IF(K232=0,\"not audited\",IF(K232=1,\"\",IF(K232=2,\"V\",IF(K232=3,\"NA\",IF(K232=4,\"HA\",IF(K232=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K232=\"\",0,(IF(K232=1,1,(IF(K232=2,0.8,(IF(K232=3,0.5,IF(K232=4,0,(IF(K232=0,1,(IF(K232=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K232>0,M232,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 233,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.1-0",
    "description": {
      "de": "A.12.1.3 Kapazitäts-Management",
      "en": "A.12.1.3 Capacity management"
    },
    "marking": "=IF(K233=\"\",\"\",(IF(K233=0,\"not audited\",IF(K233=1,\"\",IF(K233=2,\"V\",IF(K233=3,\"NA\",IF(K233=4,\"HA\",IF(K233=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M234)),\"\",SUBTOTAL(101,M234))",
    "_P": "=IF(K233>0,M233,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H233"
    }
  },
  {
    "_id": 234,
    "type": "surveilance",
    "parent": "233",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H233"
    },
    "section": "C",
    "structure": "A.12.1-3",
    "description": {
      "de": "Maßnahme: Die Ressourcennutzung muss überwacht und angepasst werden, und es sind Prognosen zu zukünftigen Kapazitätsanforderungen zu erstellen, um ausreichende Systemleistung sicherzustellen.",
      "en": "Control: The use of resources shall be monitored, tuned and projections made of future capacity requirements to ensure the required system performance."
    },
    "marking": "=IF(K234=\"\",\"\",(IF(K234=0,\"not audited\",IF(K234=1,\"\",IF(K234=2,\"V\",IF(K234=3,\"NA\",IF(K234=4,\"HA\",IF(K234=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K234=\"\",0,(IF(K234=1,1,(IF(K234=2,0.8,(IF(K234=3,0.5,IF(K234=4,0,(IF(K234=0,1,(IF(K234=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K234>0,M234,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 235,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.1-0",
    "description": {
      "de": "A.12.1.4 Trennung von Entwicklungs-, Test- und Betriebsumgebungen",
      "en": "A.12.1.4Separation of development, testing and operational environments"
    },
    "marking": "=IF(K235=\"\",\"\",(IF(K235=0,\"not audited\",IF(K235=1,\"\",IF(K235=2,\"V\",IF(K235=3,\"NA\",IF(K235=4,\"HA\",IF(K235=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M236)),\"\",SUBTOTAL(101,M236))",
    "_P": "=IF(K235>0,M235,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H235"
    }
  },
  {
    "_id": 236,
    "type": "surveilance",
    "parent": "235",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H235"
    },
    "section": "C",
    "structure": "A.12.1-4",
    "description": {
      "de": "Maßnahme: Entwicklungs-, Test- und Betriebsumgebungen sind zu trennen, um das Risiko unautorisierter Zugriffe oder unautorisierter Änderungen an der Betriebsumgebung zu verringern.",
      "en": "Control: Development, testing, and operational environments shall be separated to reduce the risks of unauthorized access or changes to the operational environment."
    },
    "maturity": "=IF(K236=\"\",0,(IF(K236=1,1,(IF(K236=2,0.8,(IF(K236=3,0.5,IF(K236=4,0,(IF(K236=0,1,(IF(K236=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 237,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "h",
    "structure": "A.12.2-0",
    "description": {
      "de": "A.12.2 Schutz vor Malware",
      "en": "A.12.2 Protection from malware"
    },
    "marking": "=IF(K237=\"\",\"\",(IF(K237=0,\"not audited\",IF(K237=1,\"\",IF(K237=2,\"V\",IF(K237=3,\"NA\",IF(K237=4,\"HA\",IF(K237=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M238)",
    "_P": "=IF(K237>0,M237,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 238,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.2-0",
    "description": {
      "de": "A.12.2.1Maßnahmen zum Schutz vor bösartiger Software",
      "en": "A.12.2.1 Controls against malware"
    },
    "marking": "=IF(K238=\"\",\"\",(IF(K238=0,\"not audited\",IF(K238=1,\"\",IF(K238=2,\"V\",IF(K238=3,\"NA\",IF(K238=4,\"HA\",IF(K238=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M239)),\"\",SUBTOTAL(101,M239))",
    "_P": "=IF(K238>0,M238,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H238"
    }
  },
  {
    "_id": 239,
    "type": "surveilance",
    "parent": "238",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H238"
    },
    "section": "C",
    "structure": "A.12.2-1",
    "description": {
      "de": "Maßnahme: Es sind Erkennungs-, Präventions- und Wiederherstellungsmaßnahmen zum Schutz vor bösartiger Software in Verbindung mit einer angemessenen Sensibilisierung der Benutzer zu implementieren.",
      "en": "Control: Detection, prevention and recovery controls to protect against malware shall be implemented, combined with appropriate user awareness."
    },
    "marking": "=IF(K239=\"\",\"\",(IF(K239=0,\"not audited\",IF(K239=1,\"\",IF(K239=2,\"V\",IF(K239=3,\"NA\",IF(K239=4,\"HA\",IF(K239=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K239=\"\",0,(IF(K239=1,1,(IF(K239=2,0.8,(IF(K239=3,0.5,IF(K239=4,0,(IF(K239=0,1,(IF(K239=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K239>0,M239,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 240,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "h",
    "structure": "A.12.3-0",
    "description": {
      "de": "A.12.3 Datensicherungen",
      "en": "A.12.3 Backup"
    },
    "marking": "=IF(K240=\"\",\"\",(IF(K240=0,\"not audited\",IF(K240=1,\"\",IF(K240=2,\"V\",IF(K240=3,\"NA\",IF(K240=4,\"HA\",IF(K240=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M241)",
    "_P": "=IF(K240>0,M240,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 241,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.3-0",
    "description": {
      "de": "A.12.3.1 Datensicherungen von Informationen",
      "en": "A.12.3.1 Information backup"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M242)),\"\",SUBTOTAL(101,M242))",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H241"
    }
  },
  {
    "_id": 242,
    "type": "surveilance",
    "parent": "241",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H241"
    },
    "section": "C",
    "structure": "A.12.3-1",
    "description": {
      "de": "Maßnahme: Es sind Sicherungskopien von Daten und Software sowie System-Images anzufertigen und regelmäßig entsprechend der vereinbarten Datensicherungspolitik zu prüfen.",
      "en": "Control: Backup copies of information, software and system images shall betaken and tested regularly in accordance with an agreed backup policy."
    },
    "marking": "=IF(K242=\"\",\"\",(IF(K242=0,\"not audited\",IF(K242=1,\"\",IF(K242=2,\"V\",IF(K242=3,\"NA\",IF(K242=4,\"HA\",IF(K242=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K242=\"\",0,(IF(K242=1,1,(IF(K242=2,0.8,(IF(K242=3,0.5,IF(K242=4,0,(IF(K242=0,1,(IF(K242=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K242>0,M242,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 243,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "h",
    "structure": "A.12.4-0",
    "description": {
      "de": "A.12.4 Protokollierung und Überwachung",
      "en": "A.12.4 Logging and monitoring"
    },
    "marking": "=IF(K243=\"\",\"\",(IF(K243=0,\"not audited\",IF(K243=1,\"\",IF(K243=2,\"V\",IF(K243=3,\"NA\",IF(K243=4,\"HA\",IF(K243=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M244,M246,M248,M250)",
    "_P": "=IF(K243>0,M243,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 244,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.4-0",
    "description": {
      "de": "A.12.4.1 Ereignisprotokollierung",
      "en": "A.12.4.1 Event logging"
    },
    "marking": "=IF(K244=\"\",\"\",(IF(K244=0,\"not audited\",IF(K244=1,\"\",IF(K244=2,\"V\",IF(K244=3,\"NA\",IF(K244=4,\"HA\",IF(K244=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M245)),\"\",SUBTOTAL(101,M245))",
    "_P": "=IF(K244>0,M244,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H244"
    }
  },
  {
    "_id": 245,
    "type": "surveilance",
    "parent": "244",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security ",
      "ref": "=H244"
    },
    "section": "C",
    "structure": "A.12.4-1",
    "description": {
      "de": "Maßnahme: Es sind Ereignisprotokolle anzufertigen, aufzubewahren und regelmäßig zu überprüfen, in denen Aktivitäten der Benutzer, Ausnahmen, Fehler und Informationssicherheitsereignisse aufgezeichnet werden.",
      "en": "Control: Event logs recording user activities, exceptions, faults and information security events shall be produced, kept and regularly reviewed."
    },
    "marking": "=IF(K245=\"\",\"\",(IF(K245=0,\"not audited\",IF(K245=1,\"\",IF(K245=2,\"V\",IF(K245=3,\"NA\",IF(K245=4,\"HA\",IF(K245=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K245=\"\",0,(IF(K245=1,1,(IF(K245=2,0.8,(IF(K245=3,0.5,IF(K245=4,0,(IF(K245=0,1,(IF(K245=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K245>0,M245,\"x\")",
    "headline": {
      "de": "A.8 Personalsicherheit",
      "en": "A.8 Human resources security "
    }
  },
  {
    "_id": 246,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.4-0",
    "description": {
      "de": "A.12.4.2 Schutz von Protokoll-Informationen",
      "en": "A.12.4.2 Protection of log information"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M247)),\"\",SUBTOTAL(101,M247))",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H246"
    }
  },
  {
    "_id": 247,
    "type": "surveilance",
    "parent": "246",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H246"
    },
    "section": "C",
    "structure": "A.12.4-2",
    "description": {
      "de": "Maßnahme: Protokollierungseinrichtungen und Protokollinformationen müssen vor Manipulation und unbefugtem Zugriff geschützt werden.",
      "en": "Control: Logging facilities and log information shall be protected against tampering and unauthorized access."
    },
    "maturity": "=IF(K247=\"\",0,(IF(K247=1,1,(IF(K247=2,0.8,(IF(K247=3,0.5,IF(K247=4,0,(IF(K247=0,1,(IF(K247=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 248,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.12.4-0",
    "description": {
      "de": "A.12.4.3 Administrator- und Betreiberprotokolle",
      "en": "A.12.4.3 Administrator and operator logs"
    },
    "marking": "=IF(K248=\"\",\"\",(IF(K248=0,\"not audited\",IF(K248=1,\"\",IF(K248=2,\"V\",IF(K248=3,\"NA\",IF(K248=4,\"HA\",IF(K248=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M249)),\"\",SUBTOTAL(101,M249))",
    "_P": "=IF(K248>0,M248,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H248"
    }
  },
  {
    "_id": 249,
    "type": "surveilance",
    "parent": "248",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "changes": "c",
    "group": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H248"
    },
    "section": "C",
    "structure": "A.12.4-3",
    "description": {
      "de": "Maßnahme: Es sind Protokolle der Aktivitäten von Systemadministratoren und Systembetreibern anzufertigen, zu schützen und regelmäßig zu überprüfen.",
      "en": "Control: System administrator and system operator activities shall be logged and the logs protected and regularly reviewed."
    },
    "marking": "=IF(K249=\"\",\"\",(IF(K249=0,\"not audited\",IF(K249=1,\"\",IF(K249=2,\"V\",IF(K249=3,\"NA\",IF(K249=4,\"HA\",IF(K249=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K249=\"\",0,(IF(K249=1,1,(IF(K249=2,0.8,(IF(K249=3,0.5,IF(K249=4,0,(IF(K249=0,1,(IF(K249=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K249>0,M249,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 250,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.4-0",
    "description": {
      "de": "A.12.4.4 Zeitsynchronisation ",
      "en": "A.12.4.4 Clock synchronisation"
    },
    "marking": "=IF(K250=\"\",\"\",(IF(K250=0,\"not audited\",IF(K250=1,\"\",IF(K250=2,\"V\",IF(K250=3,\"NA\",IF(K250=4,\"HA\",IF(K250=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M251)),\"\",SUBTOTAL(101,M251))",
    "_P": "=IF(K250>0,M250,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H250"
    }
  },
  {
    "_id": 251,
    "type": "surveilance",
    "parent": "250",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H250"
    },
    "section": "C",
    "structure": "A.12.4-4",
    "description": {
      "de": "Maßnahme: Die Uhren aller relevanten Datenverarbeitungssysteme innerhalb einer Organisation oder einer Sicherheitsdomäne müssen auf eine Referenz-Zeitquelle synchronisiert werden.",
      "en": "Control: The clocks of all relevant information processing systems within an organization or security domain shall be synchronised to a single reference time source."
    },
    "marking": "=IF(K251=\"\",\"\",(IF(K251=0,\"not audited\",IF(K251=1,\"\",IF(K251=2,\"V\",IF(K251=3,\"NA\",IF(K251=4,\"HA\",IF(K251=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K251=\"\",0,(IF(K251=1,1,(IF(K251=2,0.8,(IF(K251=3,0.5,IF(K251=4,0,(IF(K251=0,1,(IF(K251=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K251>0,M251,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 252,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "h",
    "structure": "A.12.5-0",
    "description": {
      "de": "A.12.5 Überwachung von Software im Betrieb",
      "en": "A.12.5 Control of operational software"
    },
    "marking": "=IF(K252=\"\",\"\",(IF(K252=0,\"not audited\",IF(K252=1,\"\",IF(K252=2,\"V\",IF(K252=3,\"NA\",IF(K252=4,\"HA\",IF(K252=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M253)",
    "_P": "=IF(K252>0,M252,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 253,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.5-0",
    "description": {
      "de": "A.12.5.1 Installation von Software auf Systemen im Betrieb",
      "en": "A.12.5.1Installation of software on operational systems"
    },
    "marking": "=IF(K253=\"\",\"\",(IF(K253=0,\"not audited\",IF(K253=1,\"\",IF(K253=2,\"V\",IF(K253=3,\"NA\",IF(K253=4,\"HA\",IF(K253=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M254)),\"\",SUBTOTAL(101,M254))",
    "_P": "=IF(K253>0,M253,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H253"
    }
  },
  {
    "_id": 254,
    "type": "surveilance",
    "parent": "253",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H253"
    },
    "section": "C",
    "structure": "A.12.5-5",
    "description": {
      "de": "Maßnahme: Es sind Verfahren zur Überwachung der Installation von Software auf betriebsrelevanten Systemen zu implementieren.",
      "en": "Control: Procedures shall be implemented to control the installation of software on operational systems."
    },
    "marking": "=IF(K254=\"\",\"\",(IF(K254=0,\"not audited\",IF(K254=1,\"\",IF(K254=2,\"V\",IF(K254=3,\"NA\",IF(K254=4,\"HA\",IF(K254=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K254=\"\",0,(IF(K254=1,1,(IF(K254=2,0.8,(IF(K254=3,0.5,IF(K254=4,0,(IF(K254=0,1,(IF(K254=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K254>0,M254,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 255,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "h",
    "structure": "A.12.6-0",
    "description": {
      "de": "A.12.6 Management technischer Schwachstellen",
      "en": "A.12.6 Technical vulnerability management"
    },
    "maturity": "=AVERAGE(M256,M258)",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 256,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.6-0",
    "description": {
      "de": "A.12.6.1 Management technischer Schwachstellen",
      "en": "A.12.6.1 Management of technical vulnerabilities"
    },
    "marking": "=IF(K256=\"\",\"\",(IF(K256=0,\"not audited\",IF(K256=1,\"\",IF(K256=2,\"V\",IF(K256=3,\"NA\",IF(K256=4,\"HA\",IF(K256=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M257)),\"\",SUBTOTAL(101,M257))",
    "_P": "=IF(K256>0,M256,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H256"
    }
  },
  {
    "_id": 257,
    "type": "surveilance",
    "parent": "256",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H256"
    },
    "section": "C",
    "structure": "A.12.6-1",
    "description": {
      "de": "Maßnahme: Informationen über technische Schwachstellen von verwendeten Informationssystemen müssen rechtzeitig eingeholt werden, die Anfälligkeit der Organisation für eine Ausnutzung solcher Schwachstellen ist zu bewerten, und es müssen angemesseneMaßnahmen für den Umgang mit dem damit einhergehenden Risiko ergriffen werden.",
      "en": "Control: Information about technical vulnerabilities of information systems being used shall be obtained in a timely fashion, the organization's exposure to such vulnerabilities evaluated and appropriate measures taken to address the associated risk."
    },
    "marking": "=IF(K257=\"\",\"\",(IF(K257=0,\"not audited\",IF(K257=1,\"\",IF(K257=2,\"V\",IF(K257=3,\"NA\",IF(K257=4,\"HA\",IF(K257=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K257=\"\",0,(IF(K257=1,1,(IF(K257=2,0.8,(IF(K257=3,0.5,IF(K257=4,0,(IF(K257=0,1,(IF(K257=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K257>0,M257,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 258,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.12.6-0",
    "description": {
      "de": "A.12.6.2 Beschränkungen der Software-Installation",
      "en": "A.12.6.2 Restrictions on software installation"
    },
    "marking": "=IF(K258=\"\",\"\",(IF(K258=0,\"not audited\",IF(K258=1,\"\",IF(K258=2,\"V\",IF(K258=3,\"NA\",IF(K258=4,\"HA\",IF(K258=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M259)),\"\",SUBTOTAL(101,M259))",
    "_P": "=IF(K258>0,M258,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H258"
    }
  },
  {
    "_id": 259,
    "type": "surveilance",
    "parent": "258",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "changes": "n",
    "group": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H258"
    },
    "section": "C",
    "structure": "A.12.6-2",
    "description": {
      "de": "Maßnahme: Für Software-Installationen durch Benutzer müssen Regeln festgelegt und implementiert werden.",
      "en": "Control: Rules governing the installation of software by users shall be established and implemented."
    },
    "marking": "=IF(K259=\"\",\"\",(IF(K259=0,\"not audited\",IF(K259=1,\"\",IF(K259=2,\"V\",IF(K259=3,\"NA\",IF(K259=4,\"HA\",IF(K259=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K259=\"\",0,(IF(K259=1,1,(IF(K259=2,0.8,(IF(K259=3,0.5,IF(K259=4,0,(IF(K259=0,1,(IF(K259=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K259>0,M259,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 260,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "h",
    "structure": "A.12.7-0",
    "description": {
      "de": "A.12.7 Auswirkungen von Audits auf Informationssysteme",
      "en": "A.12.7 Information systems audit considerations"
    },
    "marking": "=IF(K260=\"\",\"\",(IF(K260=0,\"not audited\",IF(K260=1,\"\",IF(K260=2,\"V\",IF(K260=3,\"NA\",IF(K260=4,\"HA\",IF(K260=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M261)",
    "_P": "=IF(K260>0,M260,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 261,
    "type": "group",
    "parent": "227",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "section": "b",
    "structure": "A.12.7-0",
    "description": {
      "de": "A.12.7.1 Audits von Informationssystemen",
      "en": "A.12.7.1 Information systems audit controls"
    },
    "marking": "=IF(K261=\"\",\"\",(IF(K261=0,\"not audited\",IF(K261=1,\"\",IF(K261=2,\"V\",IF(K261=3,\"NA\",IF(K261=4,\"HA\",IF(K261=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M262)),\"\",SUBTOTAL(101,M262))",
    "_P": "=IF(K261>0,M261,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H261"
    }
  },
  {
    "_id": 262,
    "type": "surveilance",
    "parent": "261",
    "parent_headline": {
      "de": "A.7 Management der Werte / Asset management",
      "en": "A.7 Asset management",
      "ref": "=IF(Sprache=\"d\",$G$227,$H$227)"
    },
    "group": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=H261"
    },
    "section": "C",
    "structure": "A.12.7-1",
    "description": {
      "de": "Maßnahme: Audit-Anforderungen und -Aktivitäten im Zusammenhang mit betriebsrelevanten Systemen müssen sorgfältig geplant und vereinbart werden, um Unterbrechungen der Geschäftsabläufe zu minimieren.",
      "en": "Control: Audit requirements and activities involving verification of operational systems shall be carefully planned and agreed to minimise disruptions to business processes."
    },
    "marking": "=IF(K262=\"\",\"\",(IF(K262=0,\"not audited\",IF(K262=1,\"\",IF(K262=2,\"V\",IF(K262=3,\"NA\",IF(K262=4,\"HA\",IF(K262=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K262=\"\",0,(IF(K262=1,1,(IF(K262=2,0.8,(IF(K262=3,0.5,IF(K262=4,0,(IF(K262=0,1,(IF(K262=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K262>0,M262,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security "
    }
  },
  {
    "_id": 263,
    "type": "group",
    "section": "H1",
    "structure": "A.13-0",
    "description": {
      "de": "A.13 Sicherheit in der Kommunikation",
      "en": "A.13 Communications security"
    },
    "marking": "=IF(K263=\"\",\"\",(IF(K263=0,\"not audited\",IF(K263=1,\"\",IF(K263=2,\"V\",IF(K263=3,\"NA\",IF(K263=4,\"HA\",IF(K263=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M264,M271)),\"\",SUBTOTAL(101,M264,M271))",
    "_P": "=IF(K263>0,M263,\"x\")",
    "headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    }
  },
  {
    "_id": 264,
    "type": "group",
    "parent": "263",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "section": "h",
    "structure": "A.13.1-0",
    "description": {
      "de": "A.13.1 Netzwerksicherheitsmanagement",
      "en": "A.13.1 Network security management"
    },
    "maturity": "=AVERAGE(M265,M267,M269)",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 265,
    "type": "group",
    "parent": "263",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "section": "b",
    "structure": "A.13.1-0",
    "description": {
      "de": "A.13.1.1Maßnahmen zur Überwachung des Netzwerks",
      "en": "A.13.1.1 Network controls"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M266)),\"\",SUBTOTAL(101,M266))",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H265"
    }
  },
  {
    "_id": 266,
    "type": "surveilance",
    "parent": "265",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H265"
    },
    "section": "C",
    "structure": "A.13.1-1",
    "description": {
      "de": "Netzwerke müssen verwaltet und überwacht werden, um Informationen in Systemen und Anwendungen zu schützen.",
      "en": "Control: Networks shall be managed and controlled to protect information in systems and applications."
    },
    "marking": "=IF(K266=\"\",\"\",(IF(K266=0,\"not audited\",IF(K266=1,\"\",IF(K266=2,\"V\",IF(K266=3,\"NA\",IF(K266=4,\"HA\",IF(K266=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K266=\"\",0,(IF(K266=1,1,(IF(K266=2,0.8,(IF(K266=3,0.5,IF(K266=4,0,(IF(K266=0,1,(IF(K266=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K266>0,M266,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 267,
    "type": "group",
    "parent": "263",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "section": "b",
    "structure": "A.13.1-0",
    "description": {
      "de": "A.13.1.2 Sicherheit von Netzwerkdiensten",
      "en": "A.13.1.2 Security of network"
    },
    "marking": "=IF(K267=\"\",\"\",(IF(K267=0,\"not audited\",IF(K267=1,\"\",IF(K267=2,\"V\",IF(K267=3,\"NA\",IF(K267=4,\"HA\",IF(K267=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M268)),\"\",SUBTOTAL(101,M268))",
    "_P": "=IF(K267>0,M267,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H267"
    }
  },
  {
    "_id": 268,
    "type": "surveilance",
    "parent": "267",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H267"
    },
    "section": "C",
    "structure": "A.13.1-2",
    "description": {
      "de": "Maßnahme: Es müssen Sicherheitsmechanismen, Service-Level und Anforderungen für die Verwaltung aller Netzwerkdienste ermittelt und in Verträge über Netzwerkdienste aufgenommen werden, unabhängig davon, ob diese Dienste intern erbracht oder ausgelagert werden.",
      "en": "Control: Security mechanisms, service levels and management requirements of all network services shall be identified and included in network services agreements, whether these services are provided in-house or outsourced."
    },
    "marking": "=IF(K268=\"\",\"\",(IF(K268=0,\"not audited\",IF(K268=1,\"\",IF(K268=2,\"V\",IF(K268=3,\"NA\",IF(K268=4,\"HA\",IF(K268=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K268=\"\",0,(IF(K268=1,1,(IF(K268=2,0.8,(IF(K268=3,0.5,IF(K268=4,0,(IF(K268=0,1,(IF(K268=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K268>0,M268,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 269,
    "type": "group",
    "parent": "263",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "section": "b",
    "structure": "A.13.1-0",
    "description": {
      "de": "A.13.1.3 Trennung in Netzwerken",
      "en": "A.13.1.3 Segregation in networks"
    },
    "marking": "=IF(K269=\"\",\"\",(IF(K269=0,\"not audited\",IF(K269=1,\"\",IF(K269=2,\"V\",IF(K269=3,\"NA\",IF(K269=4,\"HA\",IF(K269=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M270)),\"\",SUBTOTAL(101,M270))",
    "_P": "=IF(K269>0,M269,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H269"
    }
  },
  {
    "_id": 270,
    "type": "surveilance",
    "parent": "269",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H269"
    },
    "section": "C",
    "structure": "A.13.1-3",
    "description": {
      "de": "Maßnahme: Gruppen von Informationsdiensten, Benutzern und Informationssystemen müssen in Netzwerken voneinander getrennt gehalten werden.",
      "en": "Control: Groups of information services, users and information systems shall be segregated on networks."
    },
    "marking": "=IF(K270=\"\",\"\",(IF(K270=0,\"not audited\",IF(K270=1,\"\",IF(K270=2,\"V\",IF(K270=3,\"NA\",IF(K270=4,\"HA\",IF(K270=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K270=\"\",0,(IF(K270=1,1,(IF(K270=2,0.8,(IF(K270=3,0.5,IF(K270=4,0,(IF(K270=0,1,(IF(K270=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K270>0,M270,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 271,
    "type": "group",
    "parent": "263",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "section": "h",
    "structure": "A.13.2-0",
    "description": {
      "de": "A.13.2 Informationsübertragung",
      "en": "A.13.2 Information transfer"
    },
    "maturity": "=AVERAGE(M272,M274,M276,M278)",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 272,
    "type": "group",
    "parent": "263",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "changes": "c",
    "section": "b",
    "structure": "A.13.2-0",
    "description": {
      "de": "A.13.2.1 Politiken und Verfahren für die Informationsübertragung",
      "en": "A.13.2.1Information transfer policies and procedures"
    },
    "marking": "=IF(K272=\"\",\"\",(IF(K272=0,\"not audited\",IF(K272=1,\"\",IF(K272=2,\"V\",IF(K272=3,\"NA\",IF(K272=4,\"HA\",IF(K272=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M273)),\"\",SUBTOTAL(101,M273))",
    "_P": "=IF(K272>0,M272,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H272"
    }
  },
  {
    "_id": 273,
    "type": "surveilance",
    "parent": "272",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "changes": "c",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H272"
    },
    "section": "C",
    "structure": "A.13.2-1",
    "description": {
      "de": "Maßnahme: Es müssen formale Politiken, Verfahren und Überwachungsmaßnahmen in Kraft sein, mit denen die Informationsübertragung über alle Arten von Kommunikationseinrichtungen geschützt wird.",
      "en": "Control: Formal transfer policies, procedures and controls shall be in place to protect the transfer of information through the use of all types of communication facilities."
    },
    "marking": "=IF(K273=\"\",\"\",(IF(K273=0,\"not audited\",IF(K273=1,\"\",IF(K273=2,\"V\",IF(K273=3,\"NA\",IF(K273=4,\"HA\",IF(K273=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K273=\"\",0,(IF(K273=1,1,(IF(K273=2,0.8,(IF(K273=3,0.5,IF(K273=4,0,(IF(K273=0,1,(IF(K273=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K273>0,M273,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 274,
    "type": "group",
    "parent": "263",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "section": "b",
    "structure": "A.13.2-0",
    "description": {
      "de": "A.13.2.2 Vereinbarungen zur Informationsübertragung",
      "en": "A.13.2.2 Agreements on information transfer"
    },
    "marking": "=IF(K274=\"\",\"\",(IF(K274=0,\"not audited\",IF(K274=1,\"\",IF(K274=2,\"V\",IF(K274=3,\"NA\",IF(K274=4,\"HA\",IF(K274=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M275)),\"\",SUBTOTAL(101,M275))",
    "_P": "=IF(K274>0,M274,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H274"
    }
  },
  {
    "_id": 275,
    "type": "surveilance",
    "parent": "274",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H274"
    },
    "section": "C",
    "structure": "A.13.2-2",
    "description": {
      "de": "Maßnahme: Es muss Vereinbarungen für die sichere Übertragung von geschäftlichen Informationen zwischen der Organisation und externen Parteien geben.",
      "en": "Control: Agreements shall address the secure transfer of business information between the organization and external parties."
    },
    "marking": "=IF(K275=\"\",\"\",(IF(K275=0,\"not audited\",IF(K275=1,\"\",IF(K275=2,\"V\",IF(K275=3,\"NA\",IF(K275=4,\"HA\",IF(K275=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K275=\"\",0,(IF(K275=1,1,(IF(K275=2,0.8,(IF(K275=3,0.5,IF(K275=4,0,(IF(K275=0,1,(IF(K275=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K275>0,M275,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 276,
    "type": "group",
    "parent": "263",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "section": "b",
    "structure": "A.13.2-0",
    "description": {
      "de": "A.13.2.3 Elektronische Nachrichtenübermittlung",
      "en": "A.13.2.3 Electronic messaging"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M277)),\"\",SUBTOTAL(101,M277))",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H276"
    }
  },
  {
    "_id": 277,
    "type": "surveilance",
    "parent": "276",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H276"
    },
    "section": "C",
    "structure": "A.13.2-3",
    "description": {
      "de": "Maßnahme: Informationen in elektronischen Nachrichten müssen angemessen geschützt werden.",
      "en": "Control: Information involved in electronic messaging shall be appropriately protected."
    },
    "marking": "=IF(K277=\"\",\"\",(IF(K277=0,\"not audited\",IF(K277=1,\"\",IF(K277=2,\"V\",IF(K277=3,\"NA\",IF(K277=4,\"HA\",IF(K277=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K277=\"\",0,(IF(K277=1,1,(IF(K277=2,0.8,(IF(K277=3,0.5,IF(K277=4,0,(IF(K277=0,1,(IF(K277=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K277>0,M277,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 278,
    "type": "group",
    "parent": "263",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "changes": "c",
    "section": "b",
    "structure": "A.13.2-0",
    "description": {
      "de": "A.13.2.4 Vertraulichkeits- oder Geheimhaltungsvereinbarungen",
      "en": "A.13.2.4 Confidentiality or nondisclosure agreements"
    },
    "marking": "=IF(K278=\"\",\"\",(IF(K278=0,\"not audited\",IF(K278=1,\"\",IF(K278=2,\"V\",IF(K278=3,\"NA\",IF(K278=4,\"HA\",IF(K278=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M279)),\"\",SUBTOTAL(101,M279))",
    "_P": "=IF(K278>0,M278,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H278"
    }
  },
  {
    "_id": 279,
    "type": "surveilance",
    "parent": "278",
    "parent_headline": {
      "de": "A.9 Physische und umgebungsbezogene Sicherheit",
      "en": "A.9 Physical and environmental security ",
      "ref": "=IF(Sprache=\"d\",$G$263,$H$263)"
    },
    "changes": "c",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H278"
    },
    "section": "C",
    "structure": "A.13.2-4",
    "description": {
      "de": "Maßnahme: Entsprechend den Bedürfnissen der Organisation in Bezug auf den Schutz von Informationen müssen Anforderungen für Vertraulichkeits- oder Geheimhaltungsvereinbarungen ermittelt, regelmäßig geprüft und dokumentiert werden.",
      "en": "Control: Requirements for confidentiality or non-disclosure agreements reflecting the organization’s needs for the protection of information shall be identified, regularly reviewed and documented."
    },
    "marking": "=IF(K279=\"\",\"\",(IF(K279=0,\"not audited\",IF(K279=1,\"\",IF(K279=2,\"V\",IF(K279=3,\"NA\",IF(K279=4,\"HA\",IF(K279=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K279=\"\",0,(IF(K279=1,1,(IF(K279=2,0.8,(IF(K279=3,0.5,IF(K279=4,0,(IF(K279=0,1,(IF(K279=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K279>0,M279,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 280,
    "type": "group",
    "section": "H1",
    "structure": "A.14-0",
    "description": {
      "de": "A.14 Beschaffung, Entwicklung und Instandhaltung von Systemen",
      "en": "A.14 System acquisition, development and maintenance"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M281,M288,M307)),\"\",SUBTOTAL(101,M281,M288,M307))",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    }
  },
  {
    "_id": 281,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "section": "h",
    "structure": "A.14.1-0",
    "description": {
      "de": "A.14.1 Sicherheitsanforderungen für Informationssysteme",
      "en": "A.14.1 Security requirements of information systems"
    },
    "marking": "=IF(K281=\"\",\"\",(IF(K281=0,\"not audited\",IF(K281=1,\"\",IF(K281=2,\"V\",IF(K281=3,\"NA\",IF(K281=4,\"HA\",IF(K281=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M282,M284,M286)",
    "_P": "=IF(K281>0,M281,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 282,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "section": "b",
    "structure": "A.14.1-0",
    "description": {
      "de": "A.14.1.1 Analyse und Spezifikation von Sicherheitsanforderungen",
      "en": "A.14.1.1Information security requirements analysis and specification"
    },
    "marking": "=IF(K282=\"\",\"\",(IF(K282=0,\"not audited\",IF(K282=1,\"\",IF(K282=2,\"V\",IF(K282=3,\"NA\",IF(K282=4,\"HA\",IF(K282=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M283)),\"\",SUBTOTAL(101,M283))",
    "_P": "=IF(K282>0,M282,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H282"
    }
  },
  {
    "_id": 283,
    "type": "surveilance",
    "parent": "282",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H282"
    },
    "section": "C",
    "structure": "A.14.1-1",
    "description": {
      "de": "Maßnahme: Die Anforderungen für die Überwachung der Informationssicherheit müssen in den Angaben zu den geschäftlichen und technischen Anforderungen für neue Informationssysteme oder Verbesserungen an bestehenden Informationssystemen enthalten sein.",
      "en": "Control: The information security related requirements shall be included in the requirements for new information systems or enhancements to existing information systems."
    },
    "marking": "=IF(K283=\"\",\"\",(IF(K283=0,\"not audited\",IF(K283=1,\"\",IF(K283=2,\"V\",IF(K283=3,\"NA\",IF(K283=4,\"HA\",IF(K283=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K283=\"\",0,(IF(K283=1,1,(IF(K283=2,0.8,(IF(K283=3,0.5,IF(K283=4,0,(IF(K283=0,1,(IF(K283=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K283>0,M283,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 284,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.14.1-0",
    "description": {
      "de": "A.14.1.2 Sicherung von Anwendungsdiensten in öffentlichen Netzen",
      "en": "A.14.1.2 Securing application services on public networks"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M285)),\"\",SUBTOTAL(101,M285))",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H284"
    }
  },
  {
    "_id": 285,
    "type": "surveilance",
    "parent": "284",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H284"
    },
    "section": "C",
    "structure": "A.14.1-2",
    "description": {
      "de": "Maßnahme: Informationen im Zusammenhang mit Anwendungsdiensten, die über öffentliche Netze übertragen werden, müssen gegen betrügerische Aktivitäten, Vertragsstreitigkeiten, unberechtigte Veröffentlichung oder Veränderung geschützt werden.",
      "en": "Control: Information involved in application services passing over public networks shall be protected from fraudulent activity, contract dispute and unauthorized disclosure and modification."
    },
    "marking": "=IF(K285=\"\",\"\",(IF(K285=0,\"not audited\",IF(K285=1,\"\",IF(K285=2,\"V\",IF(K285=3,\"NA\",IF(K285=4,\"HA\",IF(K285=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K285=\"\",0,(IF(K285=1,1,(IF(K285=2,0.8,(IF(K285=3,0.5,IF(K285=4,0,(IF(K285=0,1,(IF(K285=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K285>0,M285,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 286,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "section": "b",
    "structure": "A.14.1-0",
    "description": {
      "de": "A.14.1.3 Schutz von Transaktionen im Zusammenhang mit Anwendungsdiensten",
      "en": "A.14.1.3 Protecting application services transactions"
    },
    "marking": "=IF(K286=\"\",\"\",(IF(K286=0,\"not audited\",IF(K286=1,\"\",IF(K286=2,\"V\",IF(K286=3,\"NA\",IF(K286=4,\"HA\",IF(K286=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M287)),\"\",SUBTOTAL(101,M287))",
    "_P": "=IF(K286>0,M286,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H286"
    }
  },
  {
    "_id": 287,
    "type": "surveilance",
    "parent": "286",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H286"
    },
    "section": "C",
    "structure": "A.14.1-3",
    "description": {
      "de": "Maßnahme: Informationen, die im Zuge von Transaktionen im Zusammenhang mit Anwendungsdiensten übertragen werden, müssen geschützt werden, um unvollständigen Übertragungen und Fehlleitungen sowie unautorisierten Offenlegungen, Vervielfältigungen oder wiederholten Wiedergaben von Nachrichten vorzubeugen.",
      "en": "Control: Information involved in application service transactions shall be protected to prevent incomplete transmission, mis-routing, unauthorized message alteration, unauthorized disclosure, unauthorized message duplication or replay."
    },
    "maturity": "=IF(K287=\"\",0,(IF(K287=1,1,(IF(K287=2,0.8,(IF(K287=3,0.5,IF(K287=4,0,(IF(K287=0,1,(IF(K287=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 288,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "section": "h",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2 Sicherheit in Entwicklungs- und Unterstützungsprozessen",
      "en": "A.14.2 Security in development and support processes"
    },
    "marking": "=IF(K288=\"\",\"\",(IF(K288=0,\"not audited\",IF(K288=1,\"\",IF(K288=2,\"V\",IF(K288=3,\"NA\",IF(K288=4,\"HA\",IF(K288=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M289,M291,M293,M295,M297,M299,M301,M303,M305)",
    "_P": "=IF(K288>0,M288,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 289,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2.1 Politik für sichere Entwicklung",
      "en": "A.14.2.1 Secure development policy"
    },
    "marking": "=IF(K289=\"\",\"\",(IF(K289=0,\"not audited\",IF(K289=1,\"\",IF(K289=2,\"V\",IF(K289=3,\"NA\",IF(K289=4,\"HA\",IF(K289=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M290)),\"\",SUBTOTAL(101,M290))",
    "_P": "=IF(K289>0,M289,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H289"
    }
  },
  {
    "_id": 290,
    "type": "surveilance",
    "parent": "289",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H289"
    },
    "section": "C",
    "structure": "A.14.2-1",
    "description": {
      "de": "Maßnahme: Es müssen Regeln für die Entwicklung von Software und Systemen festgelegt und bei Entwicklungen innerhalb der Organisation angewandt werden.",
      "en": "Control: Rules for the development of software and systems shall be established and applied to developments within the organization."
    },
    "marking": "=IF(K290=\"\",\"\",(IF(K290=0,\"not audited\",IF(K290=1,\"\",IF(K290=2,\"V\",IF(K290=3,\"NA\",IF(K290=4,\"HA\",IF(K290=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K290=\"\",0,(IF(K290=1,1,(IF(K290=2,0.8,(IF(K290=3,0.5,IF(K290=4,0,(IF(K290=0,1,(IF(K290=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K290>0,M290,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 291,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "c",
    "section": "b",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2.2 Überwachung von Änderungen an Systemen",
      "en": "A.14.2.2 System change control procedures"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M292)),\"\",SUBTOTAL(101,M292))",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H291"
    }
  },
  {
    "_id": 292,
    "type": "surveilance",
    "parent": "291",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "c",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H291"
    },
    "section": "C",
    "structure": "A.14.2-2",
    "description": {
      "de": "Maßnahme: Die Umsetzung von Änderungen muss einem formalen Änderungsverfahren während des gesamten Lebenszyklus unterliegen.",
      "en": "Control: Changes to systems within the development lifecycle shall be controlled by the use of formal change control procedures."
    },
    "marking": "=IF(K292=\"\",\"\",(IF(K292=0,\"not audited\",IF(K292=1,\"\",IF(K292=2,\"V\",IF(K292=3,\"NA\",IF(K292=4,\"HA\",IF(K292=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K292=\"\",0,(IF(K292=1,1,(IF(K292=2,0.8,(IF(K292=3,0.5,IF(K292=4,0,(IF(K292=0,1,(IF(K292=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K292>0,M292,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 293,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "section": "b",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2.3 Technische Prüfung von Anwendungen nach Wechseln der Anwendungsplattform",
      "en": "A.14.2.3Technical review of applications after operating platform changes"
    },
    "marking": "=IF(K293=\"\",\"\",(IF(K293=0,\"not audited\",IF(K293=1,\"\",IF(K293=2,\"V\",IF(K293=3,\"NA\",IF(K293=4,\"HA\",IF(K293=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M294)),\"\",SUBTOTAL(101,M294))",
    "_P": "=IF(K293>0,M293,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H293"
    }
  },
  {
    "_id": 294,
    "type": "surveilance",
    "parent": "293",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H293"
    },
    "section": "C",
    "structure": "A.14.2-3",
    "description": {
      "de": "Maßnahme: Bei einem Wechsel der Anwendungsplattform müssen geschäftskritische Anwendungen geprüft und getestet werden, um sicherzustellen, dass es keine negativen Auswirkungen auf die Betriebstätigkeit oder die Sicherheit der Organisation gibt.",
      "en": "Control: When operating platforms are changed, business critical applications shall be reviewed and tested to ensure there is no adverse impact on organizational operations or security."
    },
    "marking": "=IF(K294=\"\",\"\",(IF(K294=0,\"not audited\",IF(K294=1,\"\",IF(K294=2,\"V\",IF(K294=3,\"NA\",IF(K294=4,\"HA\",IF(K294=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K294=\"\",0,(IF(K294=1,1,(IF(K294=2,0.8,(IF(K294=3,0.5,IF(K294=4,0,(IF(K294=0,1,(IF(K294=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K294>0,M294,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 295,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "section": "b",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2.4 Beschränkung von Änderungen an Software-Paketen",
      "en": "A.14.2.4Restrictions on changes to software packages"
    },
    "marking": "=IF(K295=\"\",\"\",(IF(K295=0,\"not audited\",IF(K295=1,\"\",IF(K295=2,\"V\",IF(K295=3,\"NA\",IF(K295=4,\"HA\",IF(K295=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M296)),\"\",SUBTOTAL(101,M296))",
    "_P": "=IF(K295>0,M295,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H295"
    }
  },
  {
    "_id": 296,
    "type": "surveilance",
    "parent": "295",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H295"
    },
    "section": "C",
    "structure": "A.14.2-4",
    "description": {
      "de": "Maßnahme: Von Änderungen an Software-Paketen ist abzuraten. Falls doch Änderungen vorgenommen werden, müssen diese auf das Notwendige beschränkt sein und in jedem Fall streng überwacht werden.",
      "en": "Control: Modifications to software packages shall be discouraged, limited to necessary changes and all changes shall be strictly controlled."
    },
    "marking": "=IF(K296=\"\",\"\",(IF(K296=0,\"not audited\",IF(K296=1,\"\",IF(K296=2,\"V\",IF(K296=3,\"NA\",IF(K296=4,\"HA\",IF(K296=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K296=\"\",0,(IF(K296=1,1,(IF(K296=2,0.8,(IF(K296=3,0.5,IF(K296=4,0,(IF(K296=0,1,(IF(K296=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K296>0,M296,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 297,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "section": "b",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2.5 Sichere Systementwicklungsverfahren",
      "en": "A.14.2.5 Secure system engineering principles"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M298)),\"\",SUBTOTAL(101,M298))",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H297"
    }
  },
  {
    "_id": 298,
    "type": "surveilance",
    "parent": "297",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H297"
    },
    "section": "C",
    "structure": "A.14.2-5",
    "description": {
      "de": "Maßnahme: Es sind Grundsätze für die Entwicklung sicherer Systeme festzulegen, zu dokumentieren, aufrechtzuerhalten und bei jedem Systementwicklungsvorhaben anzuwenden.",
      "en": "Control: Principles for engineering secure systems shall be established, documented, maintained and applied to any information system implementation efforts."
    },
    "marking": "=IF(K298=\"\",\"\",(IF(K298=0,\"not audited\",IF(K298=1,\"\",IF(K298=2,\"V\",IF(K298=3,\"NA\",IF(K298=4,\"HA\",IF(K298=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K298=\"\",0,(IF(K298=1,1,(IF(K298=2,0.8,(IF(K298=3,0.5,IF(K298=4,0,(IF(K298=0,1,(IF(K298=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K298>0,M298,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 299,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2.6 Sichere Entwicklungsumgebung",
      "en": "A.14.2.6 Secure development environment"
    },
    "marking": "=IF(K299=\"\",\"\",(IF(K299=0,\"not audited\",IF(K299=1,\"\",IF(K299=2,\"V\",IF(K299=3,\"NA\",IF(K299=4,\"HA\",IF(K299=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M300)),\"\",SUBTOTAL(101,M300))",
    "_P": "=IF(K299>0,M299,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H299"
    }
  },
  {
    "_id": 300,
    "type": "surveilance",
    "parent": "299",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H299"
    },
    "section": "C",
    "structure": "A.14.2-6",
    "description": {
      "de": "Maßnahme: Organisationen müssen für eine angemessene sichere Entwicklungsumgebung für Systementwicklungen und Integrationsvorhaben sorgen, die den gesamten Zyklus der Systementwicklung abdeckt.",
      "en": "Control: Organizations shall establish and appropriately protect secure development environments for system development and integration efforts that cover the entire system development lifecycle."
    },
    "marking": "=IF(K300=\"\",\"\",(IF(K300=0,\"not audited\",IF(K300=1,\"\",IF(K300=2,\"V\",IF(K300=3,\"NA\",IF(K300=4,\"HA\",IF(K300=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K300=\"\",0,(IF(K300=1,1,(IF(K300=2,0.8,(IF(K300=3,0.5,IF(K300=4,0,(IF(K300=0,1,(IF(K300=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K300>0,M300,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 301,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "c",
    "section": "b",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2.7 Ausgelagerte Entwicklung",
      "en": "A.14.2.7 Outsourced development"
    },
    "marking": "=IF(K301=\"\",\"\",(IF(K301=0,\"not audited\",IF(K301=1,\"\",IF(K301=2,\"V\",IF(K301=3,\"NA\",IF(K301=4,\"HA\",IF(K301=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M302)),\"\",SUBTOTAL(101,M302))",
    "_P": "=IF(K301>0,M301,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H301"
    }
  },
  {
    "_id": 302,
    "type": "surveilance",
    "parent": "301",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "c",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H301"
    },
    "section": "C",
    "structure": "A.14.2-7",
    "description": {
      "de": "Maßnahme: Die Organisation muss ausgelagerte Systementwicklungstätigkeiten beaufsichtigen und überwachen.",
      "en": "Control: The organization shall supervise and monitor the activity of outsourced system development."
    },
    "marking": "=IF(K302=\"\",\"\",(IF(K302=0,\"not audited\",IF(K302=1,\"\",IF(K302=2,\"V\",IF(K302=3,\"NA\",IF(K302=4,\"HA\",IF(K302=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K302=\"\",0,(IF(K302=1,1,(IF(K302=2,0.8,(IF(K302=3,0.5,IF(K302=4,0,(IF(K302=0,1,(IF(K302=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K302>0,M302,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 303,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2.8 Systemsicherheitsprüfungen",
      "en": "A.14.2.8 System security testing"
    },
    "marking": "=IF(K303=\"\",\"\",(IF(K303=0,\"not audited\",IF(K303=1,\"\",IF(K303=2,\"V\",IF(K303=3,\"NA\",IF(K303=4,\"HA\",IF(K303=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M304)),\"\",SUBTOTAL(101,M304))",
    "_P": "=IF(K303>0,M303,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H303"
    }
  },
  {
    "_id": 304,
    "type": "surveilance",
    "parent": "303",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "changes": "n",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H303"
    },
    "section": "C",
    "structure": "A.14.2-8",
    "description": {
      "de": "Maßnahme: Während der Entwicklung müssen die Sicherheitsvorkehrungen auf Funktion geprüft werden.",
      "en": "Control: Testing of security functionality shall be carried out during development."
    },
    "maturity": "=IF(K304=\"\",0,(IF(K304=1,1,(IF(K304=2,0.8,(IF(K304=3,0.5,IF(K304=4,0,(IF(K304=0,1,(IF(K304=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 305,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "section": "b",
    "structure": "A.14.2-0",
    "description": {
      "de": "A.14.2.9 Systemabnahmeprüfung",
      "en": "A.14.2.9 System acceptance testing"
    },
    "marking": "=IF(K305=\"\",\"\",(IF(K305=0,\"not audited\",IF(K305=1,\"\",IF(K305=2,\"V\",IF(K305=3,\"NA\",IF(K305=4,\"HA\",IF(K305=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M306)),\"\",SUBTOTAL(101,M306))",
    "_P": "=IF(K305>0,M305,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H305"
    }
  },
  {
    "_id": 306,
    "type": "surveilance",
    "parent": "305",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H305"
    },
    "section": "C",
    "structure": "A.14.2-9",
    "description": {
      "de": "Maßnahme: Für neue Informationssysteme, Upgrades und neue Versionen sind Abnahmeprüfungsprogramme und dazugehörige Kriterien festzulegen.",
      "en": "Control: Acceptance testing programs and related criteria shall be established for new information systems, upgrades and new versions."
    },
    "marking": "=IF(K306=\"\",\"\",(IF(K306=0,\"not audited\",IF(K306=1,\"\",IF(K306=2,\"V\",IF(K306=3,\"NA\",IF(K306=4,\"HA\",IF(K306=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K306=\"\",0,(IF(K306=1,1,(IF(K306=2,0.8,(IF(K306=3,0.5,IF(K306=4,0,(IF(K306=0,1,(IF(K306=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K306>0,M306,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 307,
    "type": "group",
    "parent": "280",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "section": "h",
    "structure": "A.14.3-0",
    "description": {
      "de": "A.14.3 Prüfdaten",
      "en": "A.14.3 Test data"
    },
    "marking": "=IF(K307=\"\",\"\",(IF(K307=0,\"not audited\",IF(K307=1,\"\",IF(K307=2,\"V\",IF(K307=3,\"NA\",IF(K307=4,\"HA\",IF(K307=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M308)),\"\",SUBTOTAL(101,M308))",
    "_P": "=IF(K307>0,M307,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H307"
    }
  },
  {
    "_id": 308,
    "type": "surveilance",
    "parent": "307",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$280,$H$280)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=H307"
    },
    "section": "C",
    "structure": "A.14.3-1",
    "description": {
      "de": "A.14.3.1 Schutz von Prüfdaten Maßnahme: Prüfdaten müssen sorgfältig ausgewählt, geschützt und überwacht werden.",
      "en": "Control: Test data shall be selected carefully, protected and controlled."
    },
    "maturity": "=IF(K308=\"\",0,(IF(K308=1,1,(IF(K308=2,0.8,(IF(K308=3,0.5,IF(K308=4,0,(IF(K308=0,1,(IF(K308=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management "
    }
  },
  {
    "_id": 309,
    "type": "group",
    "changes": "n",
    "section": "H1",
    "structure": "A.15-0",
    "description": {
      "de": "A.15 Lieferantenbeziehungen",
      "en": "A.15 Supplier relationships"
    },
    "marking": "=IF(K309=\"\",\"\",(IF(K309=0,\"not audited\",IF(K309=1,\"\",IF(K309=2,\"V\",IF(K309=3,\"NA\",IF(K309=4,\"HA\",IF(K309=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M310,M317)),\"\",SUBTOTAL(101,M310,M317))",
    "_P": "=IF(K309>0,M309,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    }
  },
  {
    "_id": 310,
    "type": "group",
    "parent": "309",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "changes": "n",
    "section": "h",
    "structure": "A.15.1-0",
    "description": {
      "de": "A.15.1 Sicherheit in Lieferantenbeziehungen",
      "en": "A.15.1 Information security in supplier relationships"
    },
    "marking": "=IF(K310=\"\",\"\",(IF(K310=0,\"not audited\",IF(K310=1,\"\",IF(K310=2,\"V\",IF(K310=3,\"NA\",IF(K310=4,\"HA\",IF(K310=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M311,M313,M315)",
    "_P": "=IF(K310>0,M310,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement / Communications and operations management "
    }
  },
  {
    "_id": 311,
    "type": "group",
    "parent": "309",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.15.1-0",
    "description": {
      "de": "A.15.1.1 Informationssicherheitspolitik für Lieferantenbeziehungen",
      "en": "A.15.1.1Information security policy for supplier relationships"
    },
    "marking": "=IF(K311=\"\",\"\",(IF(K311=0,\"not audited\",IF(K311=1,\"\",IF(K311=2,\"V\",IF(K311=3,\"NA\",IF(K311=4,\"HA\",IF(K311=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M312)),\"\",SUBTOTAL(101,M312))",
    "_P": "=IF(K311>0,M311,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement / Communications and operations management ",
      "ref": "=H311"
    }
  },
  {
    "_id": 312,
    "type": "surveilance",
    "parent": "311",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "changes": "c",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement / Communications and operations management ",
      "ref": "=H311"
    },
    "section": "C",
    "structure": "A.15.1-1",
    "description": {
      "de": "Maßnahme: Die Informationssicherheitsanforderungen zur Verringerung von Risiken im Zusammenhang mit dem Zugriff von Lieferanten auf organisationseigene Werte sind zu vereinbaren und zu dokumentieren.",
      "en": "Control: Information security requirements for mitigating the risks associated with supplier’s access to the organization’s assets shall be agreed with the supplier and documented."
    },
    "marking": "=IF(K312=\"\",\"\",(IF(K312=0,\"not audited\",IF(K312=1,\"\",IF(K312=2,\"V\",IF(K312=3,\"NA\",IF(K312=4,\"HA\",IF(K312=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K312=\"\",0,(IF(K312=1,1,(IF(K312=2,0.8,(IF(K312=3,0.5,IF(K312=4,0,(IF(K312=0,1,(IF(K312=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K312>0,M312,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement / Communications and operations management "
    }
  },
  {
    "_id": 313,
    "type": "group",
    "parent": "309",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "section": "b",
    "structure": "A.15.1-0",
    "description": {
      "de": "A.15.1.2 Sicherheitsthemen in Lieferantenverträgen",
      "en": "A.15.1.2 Addressing security within supplier agreements"
    },
    "marking": "=IF(K313=\"\",\"\",(IF(K313=0,\"not audited\",IF(K313=1,\"\",IF(K313=2,\"V\",IF(K313=3,\"NA\",IF(K313=4,\"HA\",IF(K313=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M314)),\"\",SUBTOTAL(101,M314))",
    "_P": "=IF(K313>0,M313,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement / Communications and operations management ",
      "ref": "=H313"
    }
  },
  {
    "_id": 314,
    "type": "surveilance",
    "parent": "313",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement / Communications and operations management ",
      "ref": "=H313"
    },
    "section": "C",
    "structure": "A.15.1-2",
    "description": {
      "de": "Maßnahme: Mit jedem Lieferanten, der u. U. Zugriff auf Informationen der Organisation hat, sie verarbeitet, speichert, weitergibt oder IT-Infrastrukturkomponenten dafür bereitstellt, müssen jeweils alle relevanten Informationssicherheitsanforderungen festgelegt und vereinbart werden.",
      "en": "Control: All relevant information security requirements shall be established and agreed with each supplier that may access, process, store, communicate, or provide IT infrastructure components for, the organization's information."
    },
    "marking": "=IF(K314=\"\",\"\",(IF(K314=0,\"not audited\",IF(K314=1,\"\",IF(K314=2,\"V\",IF(K314=3,\"NA\",IF(K314=4,\"HA\",IF(K314=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K314=\"\",0,(IF(K314=1,1,(IF(K314=2,0.8,(IF(K314=3,0.5,IF(K314=4,0,(IF(K314=0,1,(IF(K314=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K314>0,M314,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement / Communications and operations management "
    }
  },
  {
    "_id": 315,
    "type": "group",
    "parent": "309",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.15.1-0",
    "description": {
      "de": "A.15.1.3 Informationswege und -Technologien in Lieferketten ",
      "en": "A.15.1.3 Information and communication technology supply chain"
    },
    "marking": "=IF(K315=\"\",\"\",(IF(K315=0,\"not audited\",IF(K315=1,\"\",IF(K315=2,\"V\",IF(K315=3,\"NA\",IF(K315=4,\"HA\",IF(K315=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M316)),\"\",SUBTOTAL(101,M316))",
    "_P": "=IF(K315>0,M315,\"x\")",
    "headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement / Communications and operations management ",
      "ref": "=H315"
    }
  },
  {
    "_id": 316,
    "type": "surveilance",
    "parent": "315",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "changes": "n",
    "group": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement / Communications and operations management ",
      "ref": "=H315"
    },
    "section": "C",
    "structure": "A.15.1-3",
    "description": {
      "de": "Maßnahme: Vereinbarungen mit Lieferanten müssen Anforderungen für den Umgang mit Informationssicherheitsrisiken im Zusammenhang mit der Dienstleistungs- und Produktlieferkette im Bereich der Informations- und Kommunikationstechnologie enthalten.",
      "en": "Control: Agreements with suppliers shall include requirements to address the information security risks associated with information and communications technology services and product supply chain."
    },
    "maturity": "=IF(K316=\"\",0,(IF(K316=1,1,(IF(K316=2,0.8,(IF(K316=3,0.5,IF(K316=4,0,(IF(K316=0,1,(IF(K316=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 317,
    "type": "group",
    "parent": "309",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "changes": "n",
    "section": "h",
    "structure": "A.15.2-0",
    "description": {
      "de": "A.15.2 Management der Dienstleistungserbringung durch Lieferanten",
      "en": "A.15.2 Supplier service delivery management"
    },
    "maturity": "=AVERAGE(M318,M320)",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 318,
    "type": "group",
    "parent": "309",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "section": "b",
    "structure": "A.15.2-0",
    "description": {
      "de": "A.15.2.1 Überwachung und Prüfung von Lieferantendienstleistungen",
      "en": "A.15.2.1 Monitoring and review of supplier services"
    },
    "marking": "=IF(K318=\"\",\"\",(IF(K318=0,\"not audited\",IF(K318=1,\"\",IF(K318=2,\"V\",IF(K318=3,\"NA\",IF(K318=4,\"HA\",IF(K318=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M319)),\"\",SUBTOTAL(101,M319))",
    "_P": "=IF(K318>0,M318,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H318"
    }
  },
  {
    "_id": 319,
    "type": "surveilance",
    "parent": "318",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H318"
    },
    "section": "C",
    "structure": "A.15.2-1",
    "description": {
      "de": "Maßnahme: Organisationen müssen die Dienstleistungserbringung durch Lieferanten regelmäßig überwachen, prüfen und auditieren.",
      "en": "Control: Organizations shall regularly monitor, review and audit supplier service delivery."
    },
    "marking": "=IF(K319=\"\",\"\",(IF(K319=0,\"not audited\",IF(K319=1,\"\",IF(K319=2,\"V\",IF(K319=3,\"NA\",IF(K319=4,\"HA\",IF(K319=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K319=\"\",0,(IF(K319=1,1,(IF(K319=2,0.8,(IF(K319=3,0.5,IF(K319=4,0,(IF(K319=0,1,(IF(K319=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K319>0,M319,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 320,
    "type": "group",
    "parent": "309",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "section": "b",
    "structure": "A.15.2-0",
    "description": {
      "de": "A.15.2.2 Management von Änderungen an Lieferantendienstleistungen",
      "en": "A.15.2.2 Managing changes to supplier services"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M321)),\"\",SUBTOTAL(101,M321))",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H320"
    }
  },
  {
    "_id": 321,
    "type": "surveilance",
    "parent": "320",
    "parent_headline": {
      "de": "A.10 Betriebs- und Kommunikationsmanagement",
      "en": "A.10 Communications and operations management ",
      "ref": "=IF(Sprache=\"d\",$G$309,$H$309)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H320"
    },
    "section": "C",
    "structure": "A.15.2-2",
    "description": {
      "de": "Maßnahme: Änderungen an der Erbringung von Dienstleistungen durch Lieferanten einschließlich der Pflege und Verbesserung bestehender Informationssicherheitspolitiken, -verfahren und -Überwachungn müssen unter Berücksichtigung der Kritikalität der betroffenen geschäftlichen Informationen, Systeme und Prozesse müssen verwaltet sowie einer erneuten Risikobewertung unterzogen werden.",
      "en": "Control: Changes to the provision of services by suppliers, including maintaining and improving existing information security policies, procedures and controls, shall be managed, taking account of the criticality of business information, systems and processes involved and re-assessment of risks."
    },
    "marking": "=IF(K321=\"\",\"\",(IF(K321=0,\"not audited\",IF(K321=1,\"\",IF(K321=2,\"V\",IF(K321=3,\"NA\",IF(K321=4,\"HA\",IF(K321=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K321=\"\",0,(IF(K321=1,1,(IF(K321=2,0.8,(IF(K321=3,0.5,IF(K321=4,0,(IF(K321=0,1,(IF(K321=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K321>0,M321,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 322,
    "type": "group",
    "section": "H1",
    "structure": "A.16-0",
    "description": {
      "de": "A.16 Management von Informationssicherheitsvorfällen",
      "en": "A.16 Information security incident management"
    },
    "marking": "=IF(K322=\"\",\"\",(IF(K322=0,\"not audited\",IF(K322=1,\"\",IF(K322=2,\"V\",IF(K322=3,\"NA\",IF(K322=4,\"HA\",IF(K322=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M323)),\"\",SUBTOTAL(101,M323))",
    "_P": "=IF(K322>0,M322,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    }
  },
  {
    "_id": 323,
    "type": "group",
    "parent": "322",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "section": "h",
    "structure": "A.16.1-0",
    "description": {
      "de": "A.16.1 Management von Informationssicherheitsvorfällen und Verbesserungen",
      "en": "A.16.1 Management of information security incidents and improvements"
    },
    "marking": "=IF(K323=\"\",\"\",(IF(K323=0,\"not audited\",IF(K323=1,\"\",IF(K323=2,\"V\",IF(K323=3,\"NA\",IF(K323=4,\"HA\",IF(K323=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M324,M326,M328,M330,M332,M334,M336)",
    "_P": "=IF(K323>0,M323,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 324,
    "type": "group",
    "parent": "322",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "section": "b",
    "structure": "A.16.1-0",
    "description": {
      "de": "A.16.1.1 Verantwortlichkeiten und Verfahren",
      "en": "A.16.1.1 Responsibilities and procedures"
    },
    "marking": "=IF(K324=\"\",\"\",(IF(K324=0,\"not audited\",IF(K324=1,\"\",IF(K324=2,\"V\",IF(K324=3,\"NA\",IF(K324=4,\"HA\",IF(K324=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M325)),\"\",SUBTOTAL(101,M325))",
    "_P": "=IF(K324>0,M324,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H324"
    }
  },
  {
    "_id": 325,
    "type": "surveilance",
    "parent": "324",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H324"
    },
    "section": "C",
    "structure": "A.16.1-1",
    "description": {
      "de": "Maßnahme: Verantwortlichkeiten und Verfahren für das Managen von Informationssicherheitsvorfällen sind festzulegen, damit schnell, effektiv und koordiniert auf diese reagiert werden kann.",
      "en": "Control: Management responsibilities and procedures shall be established to ensure a quick, effective and orderly response to information security incidents."
    },
    "marking": "=IF(K325=\"\",\"\",(IF(K325=0,\"not audited\",IF(K325=1,\"\",IF(K325=2,\"V\",IF(K325=3,\"NA\",IF(K325=4,\"HA\",IF(K325=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K325=\"\",0,(IF(K325=1,1,(IF(K325=2,0.8,(IF(K325=3,0.5,IF(K325=4,0,(IF(K325=0,1,(IF(K325=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K325>0,M325,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 326,
    "type": "group",
    "parent": "322",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "section": "b",
    "structure": "A.16.1-0",
    "description": {
      "de": "A.16.1.2 Meldung von Informationssicherheitsereignissen",
      "en": "A.16.1.2 Reporting information security events"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M327)),\"\",SUBTOTAL(101,M327))",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H326"
    }
  },
  {
    "_id": 327,
    "type": "surveilance",
    "parent": "326",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H326"
    },
    "section": "C",
    "structure": "A.16.1-2",
    "description": {
      "de": "Maßnahme: Informationssicherheitsereignisse müssen so schnell wie möglich über geeignete Management-Kanäle gemeldet werden.",
      "en": "Control: Information security events shall be reported through appropriate management channels as quickly as possible."
    },
    "marking": "=IF(K327=\"\",\"\",(IF(K327=0,\"not audited\",IF(K327=1,\"\",IF(K327=2,\"V\",IF(K327=3,\"NA\",IF(K327=4,\"HA\",IF(K327=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K327=\"\",0,(IF(K327=1,1,(IF(K327=2,0.8,(IF(K327=3,0.5,IF(K327=4,0,(IF(K327=0,1,(IF(K327=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K327>0,M327,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 328,
    "type": "group",
    "parent": "322",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "section": "b",
    "structure": "A.16.1-0",
    "description": {
      "de": "A.16.1.3 Meldung von Informations-Sicherheits-Schwachstellen",
      "en": "A.16.1.3 Reporting information security weaknesses"
    },
    "marking": "=IF(K328=\"\",\"\",(IF(K328=0,\"not audited\",IF(K328=1,\"\",IF(K328=2,\"V\",IF(K328=3,\"NA\",IF(K328=4,\"HA\",IF(K328=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M329)),\"\",SUBTOTAL(101,M329))",
    "_P": "=IF(K328>0,M328,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H328"
    }
  },
  {
    "_id": 329,
    "type": "surveilance",
    "parent": "328",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H328"
    },
    "section": "C",
    "structure": "A.16.1-3",
    "description": {
      "de": "Maßnahme: Mitarbeiter und externe Parteien, die die Informationssysteme und -dienste der Organisation nutzen, müssen dazu aufgefordert werden, jegliche beobachteten oder vermuteten Informationssicherheitsschwachstellen in Systemen oder Diensten zu erfassen und zu melden.",
      "en": "Control: Employees and contractors using the organization’s information systems and services shall be required to note and report any observed or suspected information security weaknesses in systems or services."
    },
    "marking": "=IF(K329=\"\",\"\",(IF(K329=0,\"not audited\",IF(K329=1,\"\",IF(K329=2,\"V\",IF(K329=3,\"NA\",IF(K329=4,\"HA\",IF(K329=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K329=\"\",0,(IF(K329=1,1,(IF(K329=2,0.8,(IF(K329=3,0.5,IF(K329=4,0,(IF(K329=0,1,(IF(K329=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K329>0,M329,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 330,
    "type": "group",
    "parent": "322",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "changes": "n",
    "section": "b",
    "structure": "A.16.1-0",
    "description": {
      "de": "A.16.1.4 Bewertung und Einstufung von Informations-Sicherheits-Ereignissen",
      "en": "A.16.1.4Assessment of and decision on information security events"
    },
    "marking": "=IF(K330=\"\",\"\",(IF(K330=0,\"not audited\",IF(K330=1,\"\",IF(K330=2,\"V\",IF(K330=3,\"NA\",IF(K330=4,\"HA\",IF(K330=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M331)),\"\",SUBTOTAL(101,M331))",
    "_P": "=IF(K330>0,M330,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H330"
    }
  },
  {
    "_id": 331,
    "type": "surveilance",
    "parent": "330",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "changes": "n",
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H330"
    },
    "section": "C",
    "structure": "A.16.1-4",
    "description": {
      "de": "Maßnahme: Informationssicherheitsereignisse sind zu bewerten, und es muss darüber entschieden werden, ob sie als Informationssicherheitsvorfälle eingestuft werden.",
      "en": "Control: Information security events shall be assessed and it shall be decided if they are to be classified as information security incidents."
    },
    "maturity": "=IF(K331=\"\",0,(IF(K331=1,1,(IF(K331=2,0.8,(IF(K331=3,0.5,IF(K331=4,0,(IF(K331=0,1,(IF(K331=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 332,
    "type": "group",
    "parent": "322",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "changes": "c",
    "section": "b",
    "structure": "A.16.1-0",
    "description": {
      "de": "A.16.1.5 Reaktion auf Informations-Sicherheitsvorfälle",
      "en": "A.16.1.5 Response to information security incidents"
    },
    "marking": "=IF(K332=\"\",\"\",(IF(K332=0,\"not audited\",IF(K332=1,\"\",IF(K332=2,\"V\",IF(K332=3,\"NA\",IF(K332=4,\"HA\",IF(K332=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M333)),\"\",SUBTOTAL(101,M333))",
    "_P": "=IF(K332>0,M332,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H332"
    }
  },
  {
    "_id": 333,
    "type": "surveilance",
    "parent": "332",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "changes": "c",
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H332"
    },
    "section": "C",
    "structure": "A.16.1-5",
    "description": {
      "de": "Maßnahme: Auf Informationssicherheitsvorfälle muss entsprechend den dokumentierten Verfahren reagiert werden.",
      "en": "Control: Information security incidents shall be responded to in accordance with the documented procedures."
    },
    "marking": "=IF(K333=\"\",\"\",(IF(K333=0,\"not audited\",IF(K333=1,\"\",IF(K333=2,\"V\",IF(K333=3,\"NA\",IF(K333=4,\"HA\",IF(K333=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K333=\"\",0,(IF(K333=1,1,(IF(K333=2,0.8,(IF(K333=3,0.5,IF(K333=4,0,(IF(K333=0,1,(IF(K333=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K333>0,M333,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 334,
    "type": "group",
    "parent": "322",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "section": "b",
    "structure": "A.16.1-0",
    "description": {
      "de": "A.16.1.6 Erkenntnisse aus Informations-Sicherheitsvorfällen",
      "en": "A.16.1.6Learning from information security incidents"
    },
    "marking": "=IF(K334=\"\",\"\",(IF(K334=0,\"not audited\",IF(K334=1,\"\",IF(K334=2,\"V\",IF(K334=3,\"NA\",IF(K334=4,\"HA\",IF(K334=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M335)),\"\",SUBTOTAL(101,M335))",
    "_P": "=IF(K334>0,M334,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H334"
    }
  },
  {
    "_id": 335,
    "type": "surveilance",
    "parent": "334",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H334"
    },
    "section": "C",
    "structure": "A.16.1-6",
    "description": {
      "de": "Maßnahme: Aus der Analyse und Lösung von Informationssicherheitsvorfällen gewonnene Erkenntnisse müssen dazu genutzt werden, die Auftretenswahrscheinlichkeit oder die Auswirkungen zukünftiger Vorfälle zu verringern.",
      "en": "Control: Knowledge gained from analysing and resolving information security incidents shall be used to reduce the likelihood or impact of future incidents."
    },
    "marking": "=IF(K335=\"\",\"\",(IF(K335=0,\"not audited\",IF(K335=1,\"\",IF(K335=2,\"V\",IF(K335=3,\"NA\",IF(K335=4,\"HA\",IF(K335=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K335=\"\",0,(IF(K335=1,1,(IF(K335=2,0.8,(IF(K335=3,0.5,IF(K335=4,0,(IF(K335=0,1,(IF(K335=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K335>0,M335,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 336,
    "type": "group",
    "parent": "322",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "section": "b",
    "structure": "A.16.1-0",
    "description": {
      "de": "A.16.1.7 Sammeln von Nachweisen",
      "en": "A.16.1.7 Catalog of evidence"
    },
    "marking": "=IF(K336=\"\",\"\",(IF(K336=0,\"not audited\",IF(K336=1,\"\",IF(K336=2,\"V\",IF(K336=3,\"NA\",IF(K336=4,\"HA\",IF(K336=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M337)),\"\",SUBTOTAL(101,M337))",
    "_P": "=IF(K336>0,M336,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H336"
    }
  },
  {
    "_id": 337,
    "type": "surveilance",
    "parent": "336",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$322,$H$322)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H336"
    },
    "section": "C",
    "structure": "A.16.1-7",
    "description": {
      "de": "Maßnahme: Die Organisation muss Verfahren für die Ermittlung, Sammlung, Aneignung und Aufbewahrung von Informationen, die als Beweismaterial dienen können, festlegen und anwenden.",
      "en": "Control: The organization shall define and apply procedures for the identification, catalog, acquisition and preservation of information, which can serve as evidence."
    },
    "marking": "=IF(K337=\"\",\"\",(IF(K337=0,\"not audited\",IF(K337=1,\"\",IF(K337=2,\"V\",IF(K337=3,\"NA\",IF(K337=4,\"HA\",IF(K337=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K337=\"\",0,(IF(K337=1,1,(IF(K337=2,0.8,(IF(K337=3,0.5,IF(K337=4,0,(IF(K337=0,1,(IF(K337=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K337>0,M337,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 338,
    "type": "group",
    "section": "H1",
    "structure": "A.17-0",
    "description": {
      "de": "A.17 Informationssicherheitsaspekte des Business Continuity Management",
      "en": "A.17 Information security aspects of business continuity management"
    },
    "marking": "=IF(K338=\"\",\"\",(IF(K338=0,\"not audited\",IF(K338=1,\"\",IF(K338=2,\"V\",IF(K338=3,\"NA\",IF(K338=4,\"HA\",IF(K338=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M339,M346)),\"\",SUBTOTAL(101,M339,M346))",
    "_P": "=IF(K338>0,M338,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    }
  },
  {
    "_id": 339,
    "type": "group",
    "parent": "338",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "section": "h",
    "structure": "A.17.1-0",
    "description": {
      "de": "A.17.1 Kontinuität der Informationssicherheit",
      "en": "A.17.1 Information security continuity"
    },
    "marking": "=IF(K339=\"\",\"\",(IF(K339=0,\"not audited\",IF(K339=1,\"\",IF(K339=2,\"V\",IF(K339=3,\"NA\",IF(K339=4,\"HA\",IF(K339=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M340,M342,M344)",
    "_P": "=IF(K339>0,M339,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 340,
    "type": "group",
    "parent": "338",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "section": "b",
    "structure": "A.17.1-0",
    "description": {
      "de": "A.17.1.1 Planung der Kontinuität der Informationssicherheit",
      "en": "A.17.1.1 Planning information security continuity"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M341)),\"\",SUBTOTAL(101,M341))",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H340"
    }
  },
  {
    "_id": 341,
    "type": "surveilance",
    "parent": "340",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H340"
    },
    "section": "C",
    "structure": "A.17.1-1",
    "description": {
      "de": "Maßnahme: Die Organisation muss ihre Anforderungen für die Informationssicherheit und für die Aufrechterhaltung des Informationssicherheitsmanagements auch in schwierigen Situationen wie z.B. während einer Krise oder Katastrophe festlegen.",
      "en": "Control: The organization shall determine its requirements for information security and the continuity of information security management in adverse situations, e.g. during a crisis or disaster."
    },
    "marking": "=IF(K341=\"\",\"\",(IF(K341=0,\"not audited\",IF(K341=1,\"\",IF(K341=2,\"V\",IF(K341=3,\"NA\",IF(K341=4,\"HA\",IF(K341=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K341=\"\",0,(IF(K341=1,1,(IF(K341=2,0.8,(IF(K341=3,0.5,IF(K341=4,0,(IF(K341=0,1,(IF(K341=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K341>0,M341,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 342,
    "type": "group",
    "parent": "338",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "section": "b",
    "structure": "A.17.1-0",
    "description": {
      "de": "A.17.1.2 Implementierung der Kontinuität der Informationssicherheit",
      "en": "A.17.1.2Implementing information security continuity"
    },
    "marking": "=IF(K342=\"\",\"\",(IF(K342=0,\"not audited\",IF(K342=1,\"\",IF(K342=2,\"V\",IF(K342=3,\"NA\",IF(K342=4,\"HA\",IF(K342=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M343)),\"\",SUBTOTAL(101,M343))",
    "_P": "=IF(K342>0,M342,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H342"
    }
  },
  {
    "_id": 343,
    "type": "surveilance",
    "parent": "342",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H342"
    },
    "section": "C",
    "structure": "A.17.1-2",
    "description": {
      "de": "Maßnahme: Die Organisation muss Prozesse, Verfahren undMaßnahmen festlegen, dokumentieren, implementieren und aufrechterhalten, um das erforderliche Maß an Kontinuität der Informationssicherheit in einer schwierigen Situation sicherstellen zu können.",
      "en": "Control: The organization shall establish, document, implement and maintain processes, procedures and controls to ensure the required level of continuity for information security during an adverse situation. Level of continuity for information security during an adverse situation."
    },
    "marking": "=IF(K343=\"\",\"\",(IF(K343=0,\"not audited\",IF(K343=1,\"\",IF(K343=2,\"V\",IF(K343=3,\"NA\",IF(K343=4,\"HA\",IF(K343=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K343=\"\",0,(IF(K343=1,1,(IF(K343=2,0.8,(IF(K343=3,0.5,IF(K343=4,0,(IF(K343=0,1,(IF(K343=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K343>0,M343,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 344,
    "type": "group",
    "parent": "338",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "section": "b",
    "structure": "A.17.1-0",
    "description": {
      "de": "A.17.1.3 Überprüfung, Überarbeitung und Auswertung der Kontinuität der Informationssicherheit",
      "en": "A.17.1.3: Verify, review and evaluate information security continuity"
    },
    "marking": "=IF(K344=\"\",\"\",(IF(K344=0,\"not audited\",IF(K344=1,\"\",IF(K344=2,\"V\",IF(K344=3,\"NA\",IF(K344=4,\"HA\",IF(K344=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M345)),\"\",SUBTOTAL(101,M345))",
    "_P": "=IF(K344>0,M344,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H344"
    }
  },
  {
    "_id": 345,
    "type": "surveilance",
    "parent": "344",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "changes": "n",
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H344"
    },
    "section": "C",
    "structure": "A.17.1-3",
    "description": {
      "de": "Maßnahme: Die Organisation muss die festgelegten und implementierten Kontrollmaßnahmen für die Kontinuität der Informationssicherheit in regelmäßigen Abständen überprüfen, um sicherzustellen, dass sie gültig und auch in schwierigen Situationen wirksam sind.",
      "en": "Control: The organization shall verify the established and implemented information security continuity controls at regular intervals in order to ensure that they are valid and effective during adverse situations."
    },
    "marking": "=IF(K345=\"\",\"\",(IF(K345=0,\"not audited\",IF(K345=1,\"\",IF(K345=2,\"V\",IF(K345=3,\"NA\",IF(K345=4,\"HA\",IF(K345=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K345=\"\",0,(IF(K345=1,1,(IF(K345=2,0.8,(IF(K345=3,0.5,IF(K345=4,0,(IF(K345=0,1,(IF(K345=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K345>0,M345,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 346,
    "type": "group",
    "parent": "338",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "section": "h",
    "structure": "A.17.2-0",
    "description": {
      "de": "A.17.2 Redundanzen",
      "en": "A.17.2 Redundancies"
    },
    "marking": "=IF(K346=\"\",\"\",(IF(K346=0,\"not audited\",IF(K346=1,\"\",IF(K346=2,\"V\",IF(K346=3,\"NA\",IF(K346=4,\"HA\",IF(K346=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M347)",
    "_P": "=IF(K346>0,M346,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 347,
    "type": "group",
    "parent": "338",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "section": "b",
    "structure": "A.17.2-0",
    "description": {
      "de": "A.17.2.1 Verfügbarkeit von informationsverarbeitenden Einrichtungen",
      "en": "A.17.2.1Availability of information processing facilities"
    },
    "marking": "=IF(K347=\"\",\"\",(IF(K347=0,\"not audited\",IF(K347=1,\"\",IF(K347=2,\"V\",IF(K347=3,\"NA\",IF(K347=4,\"HA\",IF(K347=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M348)),\"\",SUBTOTAL(101,M348))",
    "_P": "=IF(K347>0,M347,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H347"
    }
  },
  {
    "_id": 348,
    "type": "surveilance",
    "parent": "347",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$338,$H$338)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H347"
    },
    "section": "C",
    "structure": "A.17.2-1",
    "description": {
      "de": "Maßnahme: Informationsverarbeitende Einrichtungen müssen mit ausreichender Redundanz für die Einhaltung der Verfügbarkeitsanforderungen implementiert werden.",
      "en": "Control: Information processing facilities shall be implemented with redundancy sufficient to meet availability requirements."
    },
    "maturity": "=IF(K348=\"\",0,(IF(K348=1,1,(IF(K348=2,0.8,(IF(K348=3,0.5,IF(K348=4,0,(IF(K348=0,1,(IF(K348=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 349,
    "type": "group",
    "section": "H1",
    "structure": "A.18-0",
    "description": {
      "de": "A.18 Richtlinienkonformität",
      "en": "A.18 Compliance"
    },
    "marking": "=IF(K349=\"\",\"\",(IF(K349=0,\"not audited\",IF(K349=1,\"\",IF(K349=2,\"V\",IF(K349=3,\"NA\",IF(K349=4,\"HA\",IF(K349=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M350,M361)),\"\",SUBTOTAL(101,M350,M361))",
    "_P": "=IF(K349>0,M349,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    }
  },
  {
    "_id": 350,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "section": "h",
    "structure": "A.18.1-0",
    "description": {
      "de": "A.18.1 Einhaltung gesetzlicher und vertraglicher Anforderungen ",
      "en": "A.18.1 Compliance with legal and contractual requirements"
    },
    "marking": "=IF(K350=\"\",\"\",(IF(K350=0,\"not audited\",IF(K350=1,\"\",IF(K350=2,\"V\",IF(K350=3,\"NA\",IF(K350=4,\"HA\",IF(K350=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M351,M353,M355,M357,M359)",
    "_P": "=IF(K350>0,M350,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 351,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "section": "b",
    "structure": "A.18.1-0",
    "description": {
      "de": "A.18.1.1 Ermittlung anwendbarer gesetzlicher und vertraglicher Anforderungen",
      "en": "A.18.1.1Identification of applicable legislation and contractual requirements"
    },
    "marking": "=IF(K351=\"\",\"\",(IF(K351=0,\"not audited\",IF(K351=1,\"\",IF(K351=2,\"V\",IF(K351=3,\"NA\",IF(K351=4,\"HA\",IF(K351=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M352)),\"\",SUBTOTAL(101,M352))",
    "_P": "=IF(K351>0,M351,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H351"
    }
  },
  {
    "_id": 352,
    "type": "surveilance",
    "parent": "351",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H351"
    },
    "section": "C",
    "structure": "A.18.1-1",
    "description": {
      "de": "Maßnahme: Alle relevanten gesetzlichen, amtlichen und vertraglichen Anforderungen sowie die Strategie der Organisation zur Erfüllung dieser Anforderungen müssen für jedes Informationssystem sowie für die Organisation ausdrücklich ermittelt, dokumentiert und auf dem neuesten Stand gehalten werden.",
      "en": "Control: All relevant legislative statutory, regulatory, contractual requirements and the organization’s approach to meet these requirements shall be explicitly identified, documented and kept up to date for each information system and the organization."
    },
    "maturity": "=IF(K352=\"\",0,(IF(K352=1,1,(IF(K352=2,0.8,(IF(K352=3,0.5,IF(K352=4,0,(IF(K352=0,1,(IF(K352=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 353,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "section": "b",
    "structure": "A.18.1-0",
    "description": {
      "de": "A.18.1.2 Rechte an geistigem Eigentum",
      "en": "A.18.1.2 Intellectual property rights"
    },
    "marking": "=IF(K353=\"\",\"\",(IF(K353=0,\"not audited\",IF(K353=1,\"\",IF(K353=2,\"V\",IF(K353=3,\"NA\",IF(K353=4,\"HA\",IF(K353=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M354)),\"\",SUBTOTAL(101,M354))",
    "_P": "=IF(K353>0,M353,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H353"
    }
  },
  {
    "_id": 354,
    "type": "surveilance",
    "parent": "353",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H353"
    },
    "section": "C",
    "structure": "A.18.1-2",
    "description": {
      "de": "Maßnahme: Es sind angemessene Verfahren zu implementieren, mit denen die Einhaltung gesetzlicher, amtlicher und vertraglicher Anforderungen zur Verwendung von Material, an dem möglicherweise Schutzrechte bestehen, sowie von urheberrechtlich geschützten Software-Produkten sichergestellt wird.",
      "en": "Control: Appropriate procedures shall be implemented to ensure compliance with legislative, regulatory and contractual requirements related to intellectual property rights and use of proprietary software products."
    },
    "marking": "=IF(K354=\"\",\"\",(IF(K354=0,\"not audited\",IF(K354=1,\"\",IF(K354=2,\"V\",IF(K354=3,\"NA\",IF(K354=4,\"HA\",IF(K354=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K354=\"\",0,(IF(K354=1,1,(IF(K354=2,0.8,(IF(K354=3,0.5,IF(K354=4,0,(IF(K354=0,1,(IF(K354=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K354>0,M354,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control "
    }
  },
  {
    "_id": 355,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "section": "b",
    "structure": "A.18.1-0",
    "description": {
      "de": "A.18.1.3 Schutz dokumentierter Informationen",
      "en": "A.18.1.3 Protection of records"
    },
    "marking": "=IF(K355=\"\",\"\",(IF(K355=0,\"not audited\",IF(K355=1,\"\",IF(K355=2,\"V\",IF(K355=3,\"NA\",IF(K355=4,\"HA\",IF(K355=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M356)),\"\",SUBTOTAL(101,M356))",
    "_P": "=IF(K355>0,M355,\"x\")",
    "headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H355"
    }
  },
  {
    "_id": 356,
    "type": "surveilance",
    "parent": "355",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "group": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=H355"
    },
    "section": "C",
    "structure": "A.18.1-3",
    "description": {
      "de": "Maßnahme: Aufzeichnungen sind gemäß gesetzlichen, amtlichen, vertraglichen und geschäftlichen Anforderungen vor Verlust, Zerstörung, Fälschung, unautorisiertem Zugriff und unautorisierter Freigabe zu schützen.",
      "en": "Control: Records shall be protected from loss, destruction, falsification, unauthorized access and unauthorized release, in accordance with legislatory, regulatory, contractual and business requirements."
    },
    "maturity": "=IF(K356=\"\",0,(IF(K356=1,1,(IF(K356=2,0.8,(IF(K356=3,0.5,IF(K356=4,0,(IF(K356=0,1,(IF(K356=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance "
    }
  },
  {
    "_id": 357,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "section": "b",
    "structure": "A.18.1-0",
    "description": {
      "de": "A.18.1.4 Privatsphäre und Schutz von personenbezogenen Informationen",
      "en": "A.18.1.4: Privacy and protection of personally identifiable information"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M358)),\"\",SUBTOTAL(101,M358))",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance ",
      "ref": "=H357"
    }
  },
  {
    "_id": 358,
    "type": "surveilance",
    "parent": "357",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "group": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance ",
      "ref": "=H357"
    },
    "section": "C",
    "structure": "A.18.1-4",
    "description": {
      "de": "Maßnahme: Die Privatsphäre sowie der Schutz von personenbezogenen Informationen müssen entsprechend den Anforderungen der relevanten Gesetze, Vorschriften und ggf. Vertragsbestimmungen sichergestellt werden.",
      "en": "Control: Privacy and protection of personally identifiable information shall be ensured as required in relevant legislation and regulation where applicable."
    },
    "marking": "=IF(K358=\"\",\"\",(IF(K358=0,\"not audited\",IF(K358=1,\"\",IF(K358=2,\"V\",IF(K358=3,\"NA\",IF(K358=4,\"HA\",IF(K358=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K358=\"\",0,(IF(K358=1,1,(IF(K358=2,0.8,(IF(K358=3,0.5,IF(K358=4,0,(IF(K358=0,1,(IF(K358=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K358>0,M358,\"x\")",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance "
    }
  },
  {
    "_id": 359,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "section": "b",
    "structure": "A.18.1-0",
    "description": {
      "de": "A.18.1.5 Regelung kryptographischerMaßnahmen ",
      "en": "A.18.1.5 Regulation of cryptographic controls"
    },
    "marking": "=IF(K359=\"\",\"\",(IF(K359=0,\"not audited\",IF(K359=1,\"\",IF(K359=2,\"V\",IF(K359=3,\"NA\",IF(K359=4,\"HA\",IF(K359=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M360)),\"\",SUBTOTAL(101,M360))",
    "_P": "=IF(K359>0,M359,\"x\")",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance ",
      "ref": "=H359"
    }
  },
  {
    "_id": 360,
    "type": "surveilance",
    "parent": "359",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "group": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance ",
      "ref": "=H359"
    },
    "section": "C",
    "structure": "A.18.1-5",
    "description": {
      "de": "Maßnahme: KryptographischeMaßnahmen müssen unter Einhaltung aller relevanten Vereinbarungen, Gesetze und Vorschriften angewandt werden.",
      "en": "Control: Cryptographic controls shall be used in compliance with all relevant agreements, legislation and regulations."
    },
    "maturity": "=IF(K360=\"\",0,(IF(K360=1,1,(IF(K360=2,0.8,(IF(K360=3,0.5,IF(K360=4,0,(IF(K360=0,1,(IF(K360=\"n.a.\",1,\"\"))))))))))))",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance "
    }
  },
  {
    "_id": 361,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "section": "h",
    "structure": "A.18.2-0",
    "description": {
      "de": "A.18.2 Bewertungen der Informationssicherheit",
      "en": "A.18.2 Information security reviews"
    },
    "marking": "=IF(K361=\"\",\"\",(IF(K361=0,\"not audited\",IF(K361=1,\"\",IF(K361=2,\"V\",IF(K361=3,\"NA\",IF(K361=4,\"HA\",IF(K361=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=AVERAGE(M362,M364,M366)",
    "_P": "=IF(K361>0,M361,\"x\")",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance "
    }
  },
  {
    "_id": 362,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "changes": "c",
    "section": "b",
    "structure": "A.18.2-0",
    "description": {
      "de": "A.18.2.1 Unabhängige Bewertung der Informationssicherheit",
      "en": "A.18.2.1 Independent review of: information security"
    },
    "marking": "=IF(K362=\"\",\"\",(IF(K362=0,\"not audited\",IF(K362=1,\"\",IF(K362=2,\"V\",IF(K362=3,\"NA\",IF(K362=4,\"HA\",IF(K362=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M363)),\"\",SUBTOTAL(101,M363))",
    "_P": "=IF(K362>0,M362,\"x\")",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance ",
      "ref": "=H362"
    }
  },
  {
    "_id": 363,
    "type": "surveilance",
    "parent": "362",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "changes": "c",
    "group": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance ",
      "ref": "=H362"
    },
    "section": "C",
    "structure": "A.18.2-1",
    "description": {
      "de": "Maßnahme: Der Ansatz der Organisation für das Managen der Informationssicherheit und deren Implementierung (d. h. Überwachungsziele und -maßnahmen, Politiken, Prozesse und Verfahren zur Informationssicherheit) müssen in planmäßigen Abständen oder bei erheblichen Änderungen unabhängig bewertet werden.",
      "en": "Control: The organization’s approach to managing information security and its implementation (i.e. control objectives, controls, policies, processes and procedures for information security) shall be reviewed independently at planned intervals or when significant changes occur."
    },
    "marking": "=IF(K363=\"\",\"\",(IF(K363=0,\"not audited\",IF(K363=1,\"\",IF(K363=2,\"V\",IF(K363=3,\"NA\",IF(K363=4,\"HA\",IF(K363=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K363=\"\",0,(IF(K363=1,1,(IF(K363=2,0.8,(IF(K363=3,0.5,IF(K363=4,0,(IF(K363=0,1,(IF(K363=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K363>0,M363,\"x\")",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance "
    }
  },
  {
    "_id": 364,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "section": "b",
    "structure": "A.18.2-0",
    "description": {
      "de": "A.18.2.2 Einhaltung der Sicherheitspolitiken und -normen",
      "en": "A.18.2.2: Compliance with security policies and standards"
    },
    "marking": "=IF(K364=\"\",\"\",(IF(K364=0,\"not audited\",IF(K364=1,\"\",IF(K364=2,\"V\",IF(K364=3,\"NA\",IF(K364=4,\"HA\",IF(K364=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M365)),\"\",SUBTOTAL(101,M365))",
    "_P": "=IF(K364>0,M364,\"x\")",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance ",
      "ref": "=H364"
    }
  },
  {
    "_id": 365,
    "type": "surveilance",
    "parent": "364",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "group": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance ",
      "ref": "=H364"
    },
    "section": "C",
    "structure": "A.18.2-2",
    "description": {
      "de": "Maßnahme: Vorgesetzte müssen regelmäßig die Konformität der Informationsverarbeitung und der Verfahren in ihrem Zuständigkeitsbereich mit den jeweils anwendbaren Sicherheitspolitiken, Normen und jeglichen sonstigen Sicherheitsanforderungen bewerten.",
      "en": "Control: Managers shall regularly review the compliance of information processing and procedures within their area of responsibility with the appropriate security policies, standards and any other security requirements."
    },
    "marking": "=IF(K365=\"\",\"\",(IF(K365=0,\"not audited\",IF(K365=1,\"\",IF(K365=2,\"V\",IF(K365=3,\"NA\",IF(K365=4,\"HA\",IF(K365=\"n.a.\",\"Grund? /Verify !\",\"\"))))))))",
    "maturity": "=IF(K365=\"\",0,(IF(K365=1,1,(IF(K365=2,0.8,(IF(K365=3,0.5,IF(K365=4,0,(IF(K365=0,1,(IF(K365=\"n.a.\",1,\"\"))))))))))))",
    "_P": "=IF(K365>0,M365,\"x\")",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance "
    }
  },
  {
    "_id": 366,
    "type": "group",
    "parent": "349",
    "parent_headline": {
      "de": "A.11 Zugangskontrolle",
      "en": "A.11 Access control ",
      "ref": "=IF(Sprache=\"d\",$G$349,$H$349)"
    },
    "section": "b",
    "structure": "A.18.2-0",
    "description": {
      "de": "A.18.2.3 Inspektion der Technik auf Richtlinienkonformität",
      "en": "A.18.2.3 Technical compliance: review"
    },
    "maturity": "=IF(ISERROR(SUBTOTAL(101,M367)),\"\",SUBTOTAL(101,M367))",
    "headline": {
      "de": "A.12 Beschaffung, Entwicklung und Wartung von Informationssystemen",
      "en": "A.12 Information systems acquisition, development and maintenance "
    }
  }
]
