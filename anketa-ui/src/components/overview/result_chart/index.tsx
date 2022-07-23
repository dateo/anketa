import { useContext } from 'react';
import { collectionContext, CollectionContextType } from '../../overview';
import {
  useEuiI18n,
  EuiPanel,
} from '@elastic/eui';

import {
  Datum,
  Chart,
  BarSeries,
  Settings,
  ChartSize,
  ScaleType,
  Position,
  Axis,
} from '@elastic/charts';

import { EUI_CHARTS_THEME_LIGHT } from '@elastic/eui/dist/eui_charts_theme';
import { ComplianceGroup } from '../../../model/compliance';
import { AnketaBase } from '../../../model';

export const ResultChart = () => {
  const { collection } = useContext(collectionContext) as CollectionContextType;
  const lang = useEuiI18n('euiContext.language_id', 'en');
  const data: Datum[] = [];

  if (collection) {
    collection.getRootItems().forEach((item: AnketaBase) => {
      if (item instanceof ComplianceGroup) {
        const group = item as ComplianceGroup;
        data.push({
          title: group.getDisplayName(lang),
          value: group.getCompletionPercent(collection),
        } as Datum)
      }

    })
  }
  console.log(data);
  const chartProps = {
    id: 'resultChart',
    legendPosition: 'bottom',
    size: { width: "100%", height: "200px" } as ChartSize,
  };

  return (
    <EuiPanel>
      <Chart  {...chartProps}>
        <Settings
          debug={true}
          rotation={90}
          theme={EUI_CHARTS_THEME_LIGHT.theme} showLegend={false} tooltip="none" />
        <Axis id="left" position={Position.Left} title="Bottom axis" />
        <Axis id="top" title="Left axis" position={Position.Top} tickFormat={(d: any) => Number(d).toFixed(2)} />
        <BarSeries
          id="result"
          xScaleType={ScaleType.Ordinal}
          yScaleType={ScaleType.Linear}
          data={data}
          xAccessor="title"
          yAccessors={['value']}
        />
      </Chart>
    </EuiPanel>


  );
}

export default ResultChart
