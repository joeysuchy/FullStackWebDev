import { VictoryChart, VictoryBar, VictoryAxis, VictoryTheme } from 'victory'

export function DailyViewsChart({ data = [] }) {
  return (
    <VictoryChart
      theme={VictoryTheme.material}
      domainPadding={20}
      width={700}
      height={350}
      padding={{ top: 20, bottom: 70, left: 70, right: 20 }}
    >
      <VictoryAxis
        label="Date"
        tickFormat={(day) => day.slice(5)}
        fixLabelOverlap
        style={{ axisLabel: { padding: 45 } }}
      />
      <VictoryAxis
        dependentAxis
        label="Views"
        style={{ axisLabel: { padding: 45 } }}
      />
      <VictoryBar data={data} x="day" y="views" />
    </VictoryChart>
  )
}