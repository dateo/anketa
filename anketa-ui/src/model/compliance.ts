import { AnketaGroup, AnketaFact } from './anketa_base'
import { AnketaCatalog } from './anketa_catalog';

export class ComplianceGroup extends AnketaGroup {
  public getCompletionPercent(catalog: AnketaCatalog): number | undefined {
    let results: number[] = [];
    this.getItems(catalog).forEach((child: AnketaFact) => {
      if (child instanceof ComplianceItem) {
        let completion = child.completionPercent;
        if (completion !== undefined) {
          results.push(completion);
        }
      }
    })
    if (results.length === 0) {
      return undefined;
    }
    let sum = 0;
    results.forEach((score: number) => { sum += score });
    return sum / results.length;
  }
};

export interface FactWithCompleteness {
  completion: number | undefined;
  get completionPercent(): number | undefined;
}

export interface FactQuestions {
  completion: number | undefined;
  get completionPercent(): number | undefined;
}

export class ComplianceItem extends AnketaFact implements FactWithCompleteness  {
  _popover: boolean = false;
  structure: string | undefined;
  changes: string | undefined;
  reference_documents: string[] | undefined;
  audit_evidence: string[] | undefined;
  phase: string | undefined;
  completion: number | undefined;

  public get completionPercent(): number | undefined {
    switch (this.completion) {
      case 1:
        return 100;
      case 2:
        return 80;
      case 3:
        return 50;
      case 4:
        return 0;
    }
    return undefined;
  }
};


