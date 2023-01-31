import { AnketaBase, AnketaGroup, Title, LanguageMapping } from './anketa_base'

import { ComplianceGroup, ComplianceItem  } from './compliance'
import { anketa_iso_raw } from './static'
import { load as ymlLoad } from "js-yaml";

export type  FilterFunction = (item: AnketaBase) =>  boolean;


export class AnketaCatalog extends AnketaBase {

  items: Map<string, AnketaBase> = new Map<string, AnketaBase>();
  source: string | undefined;
  translations: Map<string, LanguageMapping> = new Map<string, LanguageMapping>()

  public loadUrl(fileName: string): Promise<AnketaCatalog> {
    return new Promise<AnketaCatalog>( (resolve, reject) => {
      fetch(fileName, {
        method: 'GET',
        headers: {
          Accept: 'application/*',
        }
      }).then( response => {
        if (response.status !== 200) {
          return reject(response.statusText);
        }
        if (fileName.endsWith(".yml") || fileName.endsWith(".yaml")) {
          response.text().then( body => {
            this.source = fileName;
            return resolve(this.loadYaml(body));
          }).catch( reason => {
            return reject(reason);
          });
        } else {
          response.json().then( json => {
            this.source = fileName;
            resolve(this.loadObject (json));
          }).catch( reason => {
            return reject(reason);
          });
        }
      }).catch( reason => {
        reject(reason);
      });
    });

  }

  public loadYaml(yaml: string): AnketaCatalog{
    var raw = ymlLoad(yaml);
    return this.loadObject(raw)
  }

  public loadObject(o: any): AnketaCatalog{
    return this;
  }

  public getRootItems(): Array<AnketaBase> {
    let result = new Array<AnketaBase>();
    this.items.forEach((item) => {
      if (!item.parent) {
        result.push(item);
      };
    });
    return result;
  }

  public getFiltered(filter: FilterFunction, removeEmptyGroups: boolean): AnketaCatalog {
    let result = new AnketaCatalog();
    this.items.forEach( (item) => {
      if (filter(item)) {
        result.items.set(item.id, item)
      }
    })

    if (removeEmptyGroups) {
      result.items.forEach ( (item) => {
        if (item instanceof AnketaGroup) {
          let group = item as AnketaGroup;
          if (group.getItems(result).length === 0) {
            result.items.delete(group.id);
          }
        };
      });
    }
    console.log("RESULT", result.getRootItems(), result);
    return result;
  }


  public loadStaticX(): AnketaCatalog {
    anketa_iso_raw.forEach((v, k) => {
      if (v.type && (v.type === "group") && v._id && v.description) {
        let group = new ComplianceGroup("anketa.iso27001." + v._id, v.parent ? "anketa.iso27001." + v.parent : undefined, new Title(v.description?.en, v.description?.de));
        group.sub_type = v.section;
        this.items.set("anketa.iso27001." + v._id, group);
        let parent = this.items.get("anketa.iso27001." + v.parent);
        if (parent) {
          if (parent.type === "group") {
            (parent as ComplianceGroup).addChild(group);
          } else {
            console.warn("Not a group", v._id, v.parent, parent);
          }
        }
      }
    });

    anketa_iso_raw.forEach((v, k) => {
      if (v.type && v._id && v.description && v.type !== "group") {
        let item = new ComplianceItem("anketa.iso27001." + v._id, "question", "anketa.iso27001." + v.parent, new Title(v.description?.en, v.description?.de));

        item.completion = Math.floor(Math.random() * 6);
        if (item.completion === 6) {
          item.completion = undefined;
        }
        item.phase = v.type;
        if (v.structure) {
          item.structure = v.structure;
        }
        if (v.changes) {
          item.changes = v.changes;
        }
        let parent = this.items.get("anketa.iso27001." + v.parent);
        if (parent) {
          if (parent.type === "group") {
            (parent as ComplianceGroup).addChild(item);
          } else {
            console.warn("Not a group", v._id, v.parent, parent);
          }
        }
        this.items.set("anketa.iso27001." + v._id, item);
      }
    })
    let rootItems = this.getRootItems();
    let newRoot = new ComplianceGroup("anketa.iso27001.0", undefined, new Title("ISO 27001", "ISO 27001") );
    newRoot.sub_type = 'root';
    rootItems.forEach ( ( oldRootItem ) => {
      oldRootItem.parent = "anketa.iso27001.0";
      newRoot.children.push(oldRootItem.id);
    })
    this.items.set(newRoot.id, newRoot)
    console.log("items", this.items);
    console.log("rootItems", this.getRootItems());
    return this;
  }

}
