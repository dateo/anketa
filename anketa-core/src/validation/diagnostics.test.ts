import { Diagnostic, Severity } from './diagnostic';
import { Diagnostics } from './diagnostics';

describe('testing Diagnostics', () => {
  test('basic function', () => {
    const diagnostics = new Diagnostics();
    const infoDiagnostic = new Diagnostic(Severity.Info, 'Info Summary', 'Detailed Info');
    expect(infoDiagnostic.severity).toBe(Severity.Info);
    expect(infoDiagnostic.summary).toBe('Info Summary');
    expect(infoDiagnostic.detail).toBe('Detailed Info');
    expect(diagnostics.length).toBe(0);
    diagnostics.push(infoDiagnostic);
    expect(diagnostics.length).toBe(1);
    expect(diagnostics.hasProblems).toBe(false);
    expect(diagnostics.hasError).toBe(false);

    const errorDiagnostic = new Diagnostic(Severity.Error, 'Info Summary', 'Detailed Info');
    expect(errorDiagnostic.severity).toBe(Severity.Error);
    diagnostics.push(errorDiagnostic);
    expect(diagnostics.length).toBe(2);
    expect(diagnostics.hasError).toBe(true);
    expect(diagnostics.hasProblems).toBe(true);
  });
});
