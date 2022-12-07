import { Catalog, OpenQuestion, Question, Item,QuestionType, Group, ItemType } from "./";

function questionFromAny(src: any): Question {
    if (!src.hasOwnProperty("questionType")) {
        throw new Error("no questionType specified");
    }

    let qt: QuestionType;
    if (typeof(src.questionType) === "string") {
        qt = (<any>QuestionType)[src.questionType];
    } else {
        qt = src.questionType as QuestionType;
    }
    switch (qt) {
        case QuestionType.Open as QuestionType:
            let q = new OpenQuestion("t_m_p", "tmp");
            q.read(src);
            return q;
    }
    throw new Error("unsupported question type " + src.questionType);
}

export function itemFromAny(src: any): Item {
    if (!src.hasOwnProperty("type")) {
        console.log(src);
        throw new Error("Item has no type");
    }
    let typ: ItemType;
    if (typeof src.type === "string") {
        typ = (<any>ItemType)[src.type];
    } else {
        typ = src.type as ItemType;
    }
    switch (typ) {
        case ItemType.Catalog as ItemType:
            let cat = new Catalog("t_m_p", "import");
            return cat.read(src);
            case ItemType.Group as ItemType:
                let grp = new Group("t_m_p", "import");
                return grp.read(src);
            case ItemType.Question as ItemType:
                return questionFromAny(src);
    }
    throw new Error("unsupported item type '" + src.type + "'");
}