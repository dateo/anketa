import { AnketaGroup, AnketaItem } from './anketa_base'
import { AnketaCollection } from './anketa_collection';

export class ComplianceGroup extends AnketaGroup {
  public getCompletionPercent(collection: AnketaCollection): number | undefined {
    let results: number[] = [];
    this.getItems(collection).forEach((child: AnketaItem) => {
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
    // console.log("Completion", this.getDisplayName('en'), sum, results.length, sum / results.length)
    return sum / results.length;
  }
};

export class ComplianceItem extends AnketaItem {
  _popover: boolean = false;
  structure: string | undefined;
  changes: string | undefined;
  reference_documents: string[] | undefined;
  audit_evidence: string[] | undefined;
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


