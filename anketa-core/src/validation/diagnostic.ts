export enum Severity {
    Info = 0,
    Warning = 1,
    Error = 2,
}

export class Diagnostic {

    // Severity indicates the level of the Diagnostic. Currently can be set to
    // either Error or Warning
    readonly severity: Severity;

    // Severity indicates the level of the Diagnostic. Currently can be set to
    // either Error or Warning
    readonly summary: string;
    // Summary is a short description of the problem, rendered above location
    // information
    readonly detail: string | undefined;

    constructor(severity: Severity, summary: string, detail?: string | undefined) {
        this.severity = severity;
        this.summary = summary;
        this.detail = detail;
    }
}