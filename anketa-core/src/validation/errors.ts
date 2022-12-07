import { TextMessage } from "../i18n";
import { DiagnosticInfo, Severity } from "./diagnostic";

export class ValidationError extends Error implements DiagnosticInfo {
    summary: TextMessage;
    detail?: TextMessage | undefined;
    readonly severity: Severity = Severity.Error;

    constructor(summary: TextMessage, detail?: TextMessage, options?: ErrorOptions) {
        super(summary.toString(), options);
        this.summary = summary;
        this.detail = detail;
    }
}
