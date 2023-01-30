import { DiagnosticInfo, Severity } from './'

export class Diagnostics extends Array<DiagnosticInfo> {
  // HasError returns true is Diagnostics contains an instance of
  // Severity == Error.
  public get hasError (): boolean {
    for (const diag of this) {
      if (diag.severity === Severity.Error) {
        return true
      }
    }
    return false
  }
}
