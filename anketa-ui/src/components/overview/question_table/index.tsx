import { useContext } from 'react';
import { catalogContext, CatalogContextType } from '../../overview';

import {
  useEuiI18n,
  EuiIcon,
  EuiInMemoryTable,
  EuiTableFieldDataColumnType,
  EuiBasicTableColumn,
} from '@elastic/eui';

import { ResultPopover } from '../result_popover'
import { AnketaBase } from '../../../model/anketa_base';
import { ComplianceItem } from '../../../model/compliance';

export const QuestionTable = () => {
  let items: ComplianceItem[] = [];
  const lang = useEuiI18n('euiContext.language_id', 'en');
  const {catalog}  = useContext(catalogContext) as CatalogContextType;

  catalog.items.forEach((base: AnketaBase) => {
    if (base instanceof ComplianceItem) {
      let item = base as ComplianceItem;
      if (item.parent && item.type !== "group") {
        items.push(item);
      };
    }
  });

  let titlePhaseSA=useEuiI18n('euiContext.system_analysis', 'System Analysis');
  let titlePhaseSurveilance=useEuiI18n('euiContext.surveilance', 'Surveilance');
  let columns = [
    {
      field: 'phase',
      name: useEuiI18n('euiContext.phase', 'Phase'),
      dataType: "string",
      sortable: true,
      truncateText: false,
      width: "20px",
      render: (value: any, item: ComplianceItem) => {
        let type ='documentEdit';
        let title:string =titlePhaseSA;
        if (item.phase === 'surveilance') {
          type='eye';
          title=titlePhaseSurveilance;
        }
        return (<EuiIcon title={title} type={type}></EuiIcon>)
      }

    } as EuiTableFieldDataColumnType<ComplianceItem>,
    {
    field: 'structure',
    name: useEuiI18n('euiContext.structure', 'Structure'),
    dataType: "string",
    sortable: true,
    truncateText: false,
    width: "20px",
  } as EuiTableFieldDataColumnType<ComplianceItem>,


  {
    field: 'changes',
    name: useEuiI18n('euiContext.changes', 'Changes'),
    dataType: "string",
    sortable: true,
    truncateText: false,
    width: "20px",
  } as EuiTableFieldDataColumnType<ComplianceItem>,
  {
    field: 'description',
    name: useEuiI18n('euiContext.description', 'Description'),
    dataType: "string",
    sortable: true,
    truncateText: false,
    // width: "110px",
    render: (value: any, item: ComplianceItem) => {
      return (<span >{item.getDisplayName(lang)}</span>)
    }
  } as EuiTableFieldDataColumnType<ComplianceItem>,

  {
    field: 'reference_documents',
    name: useEuiI18n('euiContext.reference_documents', 'Reference Documents'),
    dataType: "string",
    sortable: true,
    truncateText: false,
    width: "60px",
  } as EuiTableFieldDataColumnType<ComplianceItem>,


  {
    field: 'audit_evidence',
    name: useEuiI18n('euiContext.evidence', 'Audit Evidences'),
    dataType: "string",
    sortable: true,
    truncateText: false,
    width: "60px",
  } as EuiTableFieldDataColumnType<ComplianceItem>,

  {
    field: 'result',
    name: useEuiI18n('euiContext.completion', 'Result'),
    dataType: "number",
    sortable: true,
    truncateText: false,
    width: "120px",
    render: (value: any, item: ComplianceItem) => {
      item._popover = false;
      return (
        <ResultPopover item={item}></ResultPopover>
      )
    },
  } as EuiTableFieldDataColumnType<ComplianceItem>,


  ] as EuiBasicTableColumn<ComplianceItem>[];

  return (
    <EuiInMemoryTable
      tableLayout="auto"
      rowProps={(row: any) => {
        return {
          isExpandable: true
        };
      }}
      items={items}
      itemId={(item: AnketaBase): string => { return item.id }}
      columns={columns}
      pagination={{
        pageSizeOptions: [1000],
        initialPageSize: 1000,
      }}
    ></EuiInMemoryTable>
  );
}

export default QuestionTable
