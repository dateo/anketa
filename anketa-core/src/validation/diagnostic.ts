export enum Severity {
    Info = 0,
    Warning = 1,
    Error = 2,
}

export class Diagnostic {
    #severity: Severity;
    #summary: string;
    #detail: string | undefined;

    constructor(severity: Severity, summary: string, detail?: string | undefined) {
        this.#severity = severity;
        this.#summary = summary;
        this.#detail = detail;
    }

    // Severity indicates the level of the Diagnostic. Currently can be set to
    // either Error or Warning
    public get severity(): Severity {
        return this.#severity;
    }

    // Severity indicates the level of the Diagnostic. Currently can be set to
    // either Error or Warning
    public get summary(): string {
        return this.#summary || "N/A";
    }

    // Summary is a short description of the problem, rendered above location
    // information
    public get detail(): string {
        return this.#summary || "N/A";
    }
}