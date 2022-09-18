import { AnketaCatalog } from "./anketa_catalog";

export interface LanguageMapping {
  en: any,
  de: any
}

export class Title implements LanguageMapping {
  en: string;
  de: string | null | undefined;
  constructor(en: string, de: string | null | undefined) {
    this.en = en;
    this.de = de;
  }
}

export class AnketaBase {
  parent: undefined | null | string;
  id: string;
  type: string;
  sub_type: string | undefined;
  display_name: Title;

  constructor(id: string, type: string, parent: undefined | null | string, display_name: string | Title) {
    this.id = id;
    this.type = type;
    this.parent = parent;
    if (display_name instanceof (Title)) {
      this.display_name = display_name
    } else {
      this.display_name = {
        en: display_name
      } as LanguageMapping
    }
  }

  public getDisplayName(lang: keyof LanguageMapping): string {
    if (!this.display_name) {
      return this.id;
    }

    if (lang in this.display_name) {
      return this.display_name[lang] || this.id;
    }

    if ((lang !== 'en') && ('en' in this.display_name)) {
      return this.display_name['en'] || this.id;;
    }

    return this.id;
  }
}

export class AnketaGroup extends AnketaBase {
  children: string[] = [];
  constructor(id: string, parent: undefined | null | string, display_name: string | Title) {
    super(id, "group", parent, display_name);
  }

  public addChild(child: AnketaBase): AnketaGroup {
    if (this.children.indexOf(child.id) === -1) {
      this.children.push(child.id);
    }
    return this;
  }

  public getItems(catalog: AnketaCatalog): AnketaFact[] {
    let result: AnketaFact[] = [];
    this.children.forEach((childId) => {
      let child = catalog.items.get(childId);
      if (!child) {
        return;
      }
      if (child instanceof AnketaFact) {
        result.push(child);
      } else {
        if (child instanceof AnketaGroup) {
          child.getItems(catalog).forEach((subItem: AnketaFact) => {
            result.push(subItem);
          });
        }
      }
    });
    return result;
  }

}

export class AnketaFact extends AnketaBase {

}

export class AnketaAggregatedFact extends AnketaBase {
  
}
