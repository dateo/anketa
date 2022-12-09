import { validPath } from "../";
import { Message, Translation, Translations } from "./message";

export type TextMessage = Translation | Translations | Message | string;

export function validText(text: TextMessage): boolean  {
    if (typeof(text) === "string") {
        return validPath.test(text)
    } else if (text instanceof Message) {
        return validPath.test(text.id);
    } else if (text instanceof Translation ) {
        return true;
    } else if (Array.isArray(text)) {
        return text.length > 0;
    }  
    return false;
}

export function saveTextMessage(msg: TextMessage) : any {
    if (typeof msg === "string") {
        return msg;
    } else if (msg instanceof Message) {
        return msg.save();
    } else if (msg instanceof Translation) {
        return msg.save();
    } else if (Array.isArray(msg)) {
        return msg;
    } 
    throw new Error("Unsupport message");
} 

export function readTextMessage(o: any, path: string) : TextMessage {
    if (typeof o === "string") {
        return o;
    }
    if (Array.isArray(o)) {
        let t = new Array<Translation>( );
        for (let i in o ){
            t.push(o[i] as Translation);
        }
        return t;
    }
    if (o.hasOwnProperty("id")){
        let msg = Message.load(o);
        msg.id = path;
        return msg;
    }

    let t = new Translation("_t_m_p_", "");
    t.read(o);
    return t;
} 