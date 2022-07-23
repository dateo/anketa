import { AnketaBase, Title } from './anketa_base'
import { ComplianceGroup, ComplianceItem  } from './compliance'
import { anketa_iso_raw } from './static'

export class AnketaCollection {
  items: Map<string, AnketaBase> = new Map<string, AnketaBase>();

  public getRootItems(): Array<AnketaBase> {
    let result = new Array<AnketaBase>();
    this.items.forEach((item) => {
      if (!item.parent) {
        result.push(item);
      };
    });
    return result;
  }

  public loadStatic(): AnketaCollection {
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
        item.sub_type = v.type;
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
    return this;
  }

}
