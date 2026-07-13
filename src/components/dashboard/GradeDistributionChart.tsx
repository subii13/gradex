import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import type { Semester } from '../../types/academic'
import { getGradeDistribution } from '../../lib/gradePoints'

interface GradeDistributionChartProps {
  semesters: Semester[]
}

const COLORS = ['#f5a623', '#3fa9f5', '#22c55e', '#a855f7', '#ec4899', '#eab308', '#ef4444']

export function GradeDistributionChart({ semesters }: GradeDistributionChartProps) {
  const data = getGradeDistribution(semesters)

  if (data.length === 0) {
    return (
      <div className="rounded-xl border border-paper-grid/20 dark:border-blueprint-grid/20 p-4">
        <h2 className="text-lg font-semibold font-sans text-paper-text dark:text-blueprint-text mb-2">
          Grade Distribution
        </h2>
        <p className="text-paper-text/60 dark:text-blueprint-text/60 font-sans text-sm">
          Add subjects to see your grade breakdown.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-paper-grid/20 dark:border-blueprint-grid/20 p-4">
      <h2 className="text-lg font-semibold font-sans text-paper-text dark:text-blueprint-text mb-4">
        Grade Distribution
      </h2>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="grade"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={2}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'var(--color-blueprint-bg)',
              border: '1px solid var(--color-blueprint-grid)',
              borderRadius: 8,
              fontSize: 13,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'var(--font-sans)' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}