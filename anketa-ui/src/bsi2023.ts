import { Catalog, Translation } from 'anketa-core'
import { load as ymlLoad } from 'js-yaml'

export class Bsi2023Catalog extends Catalog {
  private static _instance: Bsi2023Catalog

  constructor () {
    super('bsi2023', new Translation('de', 'BSI Katalog 2023 Edition'))
  }

  public static get instance (): Bsi2023Catalog {
    if (Bsi2023Catalog._instance !== undefined) {
      return Bsi2023Catalog._instance
    }
    /* eslint-disable no-useless-escape */
    const src = `id: bsi2023
type: Catalog
title:
- language: de
  message: BSI Katalog 2023 Edition
children:
- id: APP.4.6
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.4.6 SAP ABAP-Programmierung
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.4.6 SAP ABAP-Programmierung von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.4.6 SAP ABAP-Programmierung aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Entwickelnde |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: DER.2.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: DER.2.3 Bereinigung weitreichender Sicherheitsvorfälle
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein DER.2.3 Bereinigung weitreichender Sicherheitsvorfälle von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins DER.2.3 Bereinigung weitreichender Sicherheitsvorfälle aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: DER.2.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: DER.2.2 Vorsorge für die IT-Forensik
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein DER.2.2 Vorsorge für die IT-Forensik von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins DER.2.2 Vorsorge für die IT-Forensik aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Informationssicherheitsbeauftragte (ISB) |
        | Weitere Zuständigkeiten | Fachverantwortliche, Datenschutzbeauftragte, Institutionsleitung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.3.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.3.2 Firewall
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.3.2 Firewall von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.3.2 Firewall aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: IND.2.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: IND.2.2 Speicherprogrammierbare Steuerung (SPS)
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein IND.2.2 Speicherprogrammierbare Steuerung (SPS) von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins IND.2.2 Speicherprogrammierbare Steuerung (SPS) aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeit| Rolle |
        |------|------|
        | Grundsätzlich zuständig | ICS-Informationssicherheitsbeauftragte |
        | Weitere Zuständigkeiten | OT-Betrieb (Operational Technology, OT) |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.3.2.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.3.2.3 iOS (for Enterprise)
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.3.2.3 iOS (for Enterprise) von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.3.2.3 iOS (for Enterprise) aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.4.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.4.1 Drucker, Kopierer und Multifunktionsgeräte
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.4.1 Drucker, Kopierer und Multifunktionsgeräte von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.4.1 Drucker, Kopierer und Multifunktionsgeräte aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Informationssicherheitsbeauftragte (ISB) |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.5.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.5.4 Unified Communications und Collaboration (UCC)
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.5.4 Unified Communications und Collaboration (UCC) von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.5.4 Unified Communications und Collaboration (UCC) aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.1.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.1.1 Netzarchitektur und -design
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.1.1 Netzarchitektur und -design von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.1.1 Netzarchitektur und -design aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Planende |
        | Weitere Zuständigkeiten | IT-Betrieb |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.1.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.1.1 Office-Produkte
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.1.1 Office-Produkte von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.1.1 Office-Produkte aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist bei strategischen Entscheidungen stets einzubeziehen. Außerdem ist der oder die ISB dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.2.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.2.2 Cloud-Nutzung
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.2.2 Cloud-Nutzung von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.2.2 Cloud-Nutzung aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche, Datenschutzbeauftragte, Institutionsleitung, Personalabteilung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.4.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.4.4 Kubernetes
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.4.4 Kubernetes von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.4.4 Kubernetes aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.1.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.1.2 Ordnungsgemäße IT-Administration
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.1.2 Ordnungsgemäße IT-Administration von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.1.2 Ordnungsgemäße IT-Administration aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.3.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.3.2 Anbieten von Outsourcing
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.3.2 Anbieten von Outsourcing von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.3.2 Anbieten von Outsourcing aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Institution, Datenschutzbeauftragte, Notfallbeauftragte |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.1.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.1.3 Patch- und Änderungsmanagement
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.1.3 Patch- und Änderungsmanagement von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.1.3 Patch- und Änderungsmanagement aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.5.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.5.2 Microsoft Exchange und Outlook
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.5.2 Microsoft Exchange und Outlook von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.5.2 Microsoft Exchange und Outlook aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.4.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.4.2 VoIP
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.4.2 VoIP von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.4.2 VoIP aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: IND.2.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: IND.2.1 Allgemeine ICS-Komponente
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein IND.2.1 Allgemeine ICS-Komponente von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins IND.2.1 Allgemeine ICS-Komponente aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeit| Rolle |
        |------|------|
        | Grundsätzlich zuständig | ICS-Informationssicherheitsbeauftragte |
        | Weitere Zuständigkeiten | Mitarbeitende, Planende, Wartungspersonal, OT-Betrieb (Operational Technology, OT) |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.4.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.4.4 Allgemeines IoT-Gerät
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.4.4 Allgemeines IoT-Gerät von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.4.4 Allgemeines IoT-Gerät aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rolle |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Beschaffungsstelle, Haustechnik |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.2.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.2.3 Nutzung von Outsourcing
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.2.3 Nutzung von Outsourcing von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.2.3 Nutzung von Outsourcing aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche, Beschaffungsstelle, Zentrale Verwaltung, Notfallbeauftragte, Personalabteilung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.1.8
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.1.8 Speicherlösungen
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.1.8 Speicherlösungen von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.1.8 Speicherlösungen aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Haustechnik |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.2.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.2.2 Active Directory Domain Services
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.2.2 Active Directory Domain Services von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.2.2 Active Directory Domain Services aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.2.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.2.1 Allgemeiner Client
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.2.1 Allgemeiner Client von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.2.1 Allgemeiner Client aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende, Haustechnik |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.2.6
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.2.6 Virtual Desktop Infrastructure
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.2.6 Virtual Desktop Infrastructure von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.2.6 Virtual Desktop Infrastructure aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Planende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.3.6
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.3.6 DNS-Server
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.3.6 DNS-Server von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.3.6 DNS-Server aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Zentrale Verwaltung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.1.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.1.4 Mobile Anwendungen (Apps)
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.1.4 Mobile Anwendungen (Apps) von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.1.4 Mobile Anwendungen (Apps) aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.3.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.3.3 Mobiltelefon
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.3.3 Mobiltelefon von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.3.3 Mobiltelefon aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.1.7
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.1.7 IBM Z
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.1.7 IBM Z von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.1.7 IBM Z aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Vorgesetzte |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.3.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.3.1 Webanwendungen und Webservices
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.3.1 Webanwendungen und Webservices von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.3.1 Webanwendungen und Webservice aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Beschaffungsstelle |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.1.7
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.1.7 Systemmanagement
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.1.7 Systemmanagement von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.1.7 Systemmanagement aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: DER.3.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: DER.3.1 Audits und Revisionen
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein DER.3.1 Audits und Revisionen von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins DER.3.1 Audits und Revisionen aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Informationssicherheitsbeauftragte (ISB) |
        | Weitere Zuständigkeiten | Auditteam, Institutionsleitung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.3.2.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.3.2.2 Mobile Device Management (MDM)
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: 'Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.3.2.2 Mobile Device Management (MDM) von besonderer Bedeutung:'
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.3.2.2 Mobile Device Management (MDM) aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.1.2.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.1.2.3 Windows Server
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.1.2.3 Windows Server von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.1.2.3 Windows Server aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.1.5
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.1.5 Protokollierung
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.1.5 Protokollierung von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.1.5 Protokollierung aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.4.5
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.4.5 Wechseldatenträger
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.4.5 Wechseldatenträger von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.4.5 Wechseldatenträger aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche, Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.3.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.3.4 Network Access Control
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.3.4 Network Access Control von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.3.4 Network Access Control aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Institution |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.2.5
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.2.5 Fernwartung
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.2.5 Fernwartung von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.2.5 Fernwartung aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.1.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.1.1 Allgemeiner IT-Betrieb
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.1.1 Allgemeiner IT-Betrieb von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.1.1 Allgemeiner IT-Betrieb aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: 2 Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: 2 Weiterführende Informationen
- id: NET.2.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.2.1 WLAN-Betrieb
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.2.1 WLAN-Betrieb von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.2.1 WLAN-Betrieb aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Planende, Haustechnik |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.1.5
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.1.5 Virtualisierung
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.1.5 Virtualisierung von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.1.5 Virtualisierung aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Planende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.2.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.2.1 Allgemeiner Verzeichnisdienst
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.2.1 Allgemeiner Verzeichnisdienst von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.2.1 Allgemeiner Verzeichnisdienst aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche, Datenschutzbeauftragte |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.2.6
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.2.6 NTP-Zeitsynchronisation
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.2.6 NTP-Zeitsynchronisation von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.2.6 NTP-Zeitsynchronisation aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.3.2.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.3.2.4 Android
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.3.2.4 Android von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.3.2.4 Android aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.4.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.4.3 Faxgeräte und Faxserver
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.4.3 Faxgeräte und Faxserver von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET:4.3 Faxgeräte und Faxserver aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Fachverantwortliche |
        | Weitere Zuständigkeiten | Benutzende, Beschaffungsstelle, IT-Betrieb, Haustechnik |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.1.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.1.2 Netzmanagement
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.1.2 Netzmanagement von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.1.2 Netzmanagement aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Planende, Vorgesetzte |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: DER.3.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: DER.3.2 Revisionen auf Basis des Leitfadens IS-Revision
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein DER.3.2 Revisionen auf Basis des Leitfadens von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins DER.3.2 Revisionen auf Basis des Leitfadens IS-Revision aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Informationssicherheitsbeauftragte (ISB) |
        | Weitere Zuständigkeiten | IS-Revisionsteam, Institutionsleitung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.1.2.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.1.2.2 Windows Server 2012
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.1.2.2 Windows Server 2012 von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.1.2.2 Windows Server 2012 aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: DER.2.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: DER.2.1 Behandlung von Sicherheitsvorfällen
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein DER.2.1 Behandlung von Sicherheitsvorfällen von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins DER.2.1 Behandlung von Sicherheitsvorfällen aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Informationssicherheitsbeauftragte (ISB) |
        | Weitere Zuständigkeiten | IT-Betrieb, Institutionsleitung, Fachverantwortliche, Datenschutzbeauftragte, Notfallbeauftragte |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: IND.3.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: IND.3.2 Fernwartung im industriellen Umfeld
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein IND.3.2 Fernwartung im industriellen Umfeld von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins IND.3.2 Fernwartung im industriellen Umfeld aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | OT-Betrieb |
        | Weitere Zuständigkeiten | IT-Betrieb, Planende, Wartungspersonal, Datenschutzbeauftragte, Mitarbeitende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.2.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.2.3 OpenLDAP
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.2.3 OpenLDAP von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.2.3 OpenLDAP aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.2.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.2.3 Clients unter Linux und Unix
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.2.3 Clients unter Linux und Unix von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.2.3 Clients unter Linux und Unix aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.3.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.3.1 Laptops
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.3.1 Laptops von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.3.1 Laptops aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende, Beschaffungsstelle |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.1.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.1.4 Schutz vor Schadprogrammen
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.1.4 Schutz vor Schadprogrammen von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.1.4 Schutz vor Schadprogrammen aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.2.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.2.4 Clients unter macOS
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.2.4 Clients unter macOS von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.2.4 Clients unter macOS aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.1.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.1.2 Webbrowser
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.1.2 Webbrowser von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.1.2 Webbrowser aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.4.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.4.2 SAP-ERP-System
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: 'Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.4.2 SAP-ERP-System von besonderer Bedeutung:'
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.4.2 SAP-ERP-System aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachabteilung, Notfallbeauftragte, Entwickelnde |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: IND.2.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: IND.2.3 Sensoren und Aktoren
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein IND.2.3 Sensoren und Aktoren von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins IND.2.3 Sensoren und Aktoren aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeit| Rolle |
        |------|------|
        | Grundsätzlich zuständig | ICS-Informationssicherheitsbeauftragte |
        | Weitere Zuständigkeiten | Wartungspersonal, OT-Betrieb (Operational Technology, OT) |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.3.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.3.4 Samba
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.3.4 Samba von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.3.4 Samba aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.2.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.2.2 WLAN-Nutzung
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.2.2 WLAN-Nutzung von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.2.2 WLAN-Nutzung aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Benutzende |
        | Weitere Zuständigkeiten | IT-Betrieb, Vorgesetzte |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: IND.2.7
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: IND.2.7 Safety Instrumented Systems
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein IND.2.7 Safety Instrumented Systems von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins IND.2.7 Safety Instrumented Systems aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeit| Rolle |
        |------|------|
        | Grundsätzlich zuständig | OT-Leitung |
        | Weitere Zuständigkeiten | Planende, ICS-Informationssicherheitsbeauftragte, Wartungspersonal |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.1.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.1.3 Server unter Linux und Unix
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.1.3 Server unter Linux und Unix von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.1.3 Server unter Linux und Unix aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.2.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.2.4 Telearbeit
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.2.4 Telearbeit von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.2.4 Telearbeit aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Informationssicherheitsbeauftragte (ISB) |
        | Weitere Zuständigkeiten | Mitarbeitende, IT-Betrieb, Vorgesetzte, Personalabteilung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.3.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.3.2 Webserver
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.3.2 Webserver von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.3.2 Webserver aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche, Compliance-Beauftragte, Zentrale Verwaltung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.1.6
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.1.6 Software-Tests und -Freigaben
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.1.6 Software-Tests und -Freigaben von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.1.6 Software-Tests und -Freigaben aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Testende, Fachverantwortliche, Datenschutzbeauftragte, Personalabteilung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.3.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.3.3 VPN
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.3.3 VPN von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.3.3 VPN aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.1.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.1.1 Allgemeiner Server
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.1.1 Allgemeiner Server von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.1.1 Allgemeiner Server aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Haustechnik |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.3.2.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.3.2.1 Allgemeine Smartphones und Tablets
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.3.2.1 Allgemeine Smartphones und Tablets von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.3.2.1 Allgemeine Smartphones und Tablets aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.3.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.3.3 Fileserver
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.3.3 Fileserver von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.3.3 Fileserver aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.2.2.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.2.2.3 Clients unter Windows
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.2.2.3 Clients unter Windows von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.2.2.3 Clients unter Windows aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.5.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.5.3 Allgemeiner E-Mail-Client und -Server
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.5.3 Allgemeiner E-Mail-Client und -Server von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.5.3 Allgemeiner E-Mail-Client und -Server aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Benutzende, Vorgesetzte |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.3.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.3.1 Router und Switches
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.3.1 Router und Switches von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.3.1 Router und Switches aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: NET.4.1
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: NET.4.1 TK-Anlagen
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein NET.4.1 TK-Anlagen von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins NET.4.1 TK-Anlagen aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Fachverantwortliche |
        | Weitere Zuständigkeiten | IT-Betrieb, Vorgesetzte |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: APP.4.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: APP.4.3 Relationale Datenbanken
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein APP.4.3 Relationale Datenbanken von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins APP.4.3 Relationale Datenbanken aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Fachverantwortliche, Entwickelnde |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.2.5
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.2.5 Client-Virtualisierung
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.2.5 Client-Virtualisierung von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.2.5 Client-Virtualisierung aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Planende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: OPS.1.2.2
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: OPS.1.2.2 Archivierung
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein OPS.1.2.2 Archivierung von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins OPS.1.2.2 Archivierung aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | Fachverantwortliche |
        | Weitere Zuständigkeiten | Benutzende, IT-Betrieb, Institutionsleitung |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.4.3
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.4.3 Eingebettete Systeme
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: 'Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.4.3 Eingebettete Systeme von besonderer Bedeutung:'
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.4.3 Eingebettete Systeme aufgeführt. Der oder die ISB ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Planende, Beschaffungsstelle, Entwickelnde |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.1.6
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.1.6 Containerisierung
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.1.6 Containerisierung von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.1.6 Containerisierung aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Keine |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: IND.2.4
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: IND.2.4 Maschine
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein IND.2.4 Maschine von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins IND.2.4 Maschine aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeit| Rolle |
        |------|------|
        | Grundsätzlich zuständig | ICS-Informationssicherheitsbeauftragte |
        | Weitere Zuständigkeiten | OT-Betrieb (Operational Technology, OT) |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
- id: SYS.1.9
  type: Section
  sectionType: Volume
  title:
  - language: de
    message: SYS.1.9 Terminalserver
  children:
  - id: Beschreibung
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Beschreibung
  - id: Gefährdungslage
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Gefährdungslage
    description:
    - language: de
      message: Da IT-Grundschutz-Bausteine nicht auf individuelle Informationsverbünde eingehen können, werden zur Darstellung der Gefährdungslage typische Szenarien zugrunde gelegt. Die folgenden spezifischen Bedrohungen und Schwachstellen sind für den Baustein SYS.1.9 Terminalserver von besonderer Bedeutung.
  - id: Anforderungen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Anforderungen
    description:
    - language: de
      message: |-
        Im Folgenden sind die spezifischen Anforderungen des Bausteins SYS.1.9 Terminalserver aufgeführt. Der oder die Informationssicherheitsbeauftragte (ISB) ist dafür zuständig, dass alle Anforderungen gemäß dem festgelegten Sicherheitskonzept erfüllt und überprüft werden. Bei strategischen Entscheidungen ist der oder die ISB stets einzubeziehen.

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.


        | Zuständigkeiten| Rollen |
        |------|------|
        | Grundsätzlich zuständig | IT-Betrieb |
        | Weitere Zuständigkeiten | Planende |

        <br/>

        Im IT-Grundschutz-Kompendium sind darüber hinaus weitere Rollen definiert. Sie sollten besetzt werden, insofern dies sinnvoll und angemessen ist.

        Genau eine Rolle sollte Grundsätzlich zuständig sein. Darüber hinaus kann es noch Weitere Zuständigkeiten geben. Falls eine dieser weiteren Rollen für die Erfüllung einer Anforderung vorrangig zuständig ist, dann wird diese Rolle hinter der Überschrift der Anforderung in eckigen Klammern aufgeführt. Die Verwendung des Singulars oder Plurals sagt nichts darüber aus, wie viele Personen diese Rollen ausfüllen sollen.
  - id: Weiterführende Informationen
    type: Section
    sectionType: Chapter
    title:
    - language: de
      message: Weiterführende Informationen
`
    Bsi2023Catalog._instance = new Bsi2023Catalog()
    Bsi2023Catalog._instance.read(ymlLoad(src))
    return Bsi2023Catalog._instance
  }
}
