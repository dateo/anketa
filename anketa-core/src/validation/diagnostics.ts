import { Diagnostic, Severity } from "./diagnostic";

export class Diagnostics extends Array<Diagnostic> {
    // HasError returns true is Diagnostics contains an instance of
    // Severity == Error.
    public hasError():boolean {
        for (let diag of this) {
            if (diag.severity == Severity.Error) {
                return true;
            }
        }
        return false;
    }   
}