import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { Semester } from '../../types/academic'
import { getSGPATrend } from '../../lib/gradePoints'

interface CGPATrendChartProps {
  semesters: Semester[]
}

export function CGPATrendChart({ semesters }: CGPATrendChartProps) {
  const data = getSGPATrend(semesters)

  if (data.length === 0) {
    return (
      <div className="rounded-xl border border-paper-grid/20 dark:border-blueprint-grid/20 p-4">
        <h2 className="text-lg font-semibold font-sans text-paper-text dark:text-blueprint-text mb-2">
          CGPA Trend
        </h2>
        <p className="text-paper-text/60 dark:text-blueprint-text/60 font-sans text-sm">
          Add semesters to see your trend.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-paper-grid/20 dark:border-blueprint-grid/20 p-4">
      <h2 className="text-lg font-semibold font-sans text-paper-text dark:text-blueprint-text mb-4">
        CGPA Trend
      </h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
          <XAxis
            dataKey="semester"
            stroke="currentColor"
            fontSize={12}
            className="text-paper-text/60 dark:text-blueprint-text/60"
          />
          <YAxis
            domain={[0, 10]}
            stroke="currentColor"
            fontSize={12}
            className="text-paper-text/60 dark:text-blueprint-text/60"
          />
          <Tooltip
            contentStyle={{
              background: 'var(--color-blueprint-bg)',
              border: '1px solid var(--color-blueprint-grid)',
              borderRadius: 8,
              fontSize: 13,
            }}
          />
          <Line
            type="monotone"
            dataKey="sgpa"
            stroke="var(--color-blueprint-accent)"
            strokeWidth={2}
            dot={{ fill: 'var(--color-blueprint-accent)', r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}