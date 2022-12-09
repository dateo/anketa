import { TextMessage } from "../i18n";
import { DiagnosticInfo, Severity } from "./diagnostic";

export class ValidationError extends Error implements DiagnosticInfo {
    summary: TextMessage;
    detail?: TextMessage | undefined;
    readonly severity: Severity = Severity.Error;
    readonly source?: Object;

    constructor(summary: TextMessage, detail?: TextMessage, options?: ErrorOptions, source?: Object) {
        super(summary.toString(), options);
        this.summary = summary;
        this.detail = detail;
        this.source = source;
    }
}
