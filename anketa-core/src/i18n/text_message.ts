import { validPath } from "../";
import { Message } from "./message";

export type TextMessage = Message | string;

export function validText(text: TextMessage): boolean  {
    if (typeof(text) === "string") {
        return validPath.test(text)
    } else {
        return validPath.test(text.path);
    }
}

export function saveTextMessage(msg: TextMessage) : any {
    if (typeof msg === "string") {
        return msg;
    }
    return msg.save();
} 

export function readTextMessage(o: any) : TextMessage {
    if (typeof o === "string") {
        return o;
    }
    return Message.load(o);
} 