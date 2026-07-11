interface SummaryCardProps {
  label: string
  value: string | number
  suffix?: string
}

export function SummaryCard({ label, value, suffix }: SummaryCardProps) {
  return (
    <div className="bg-paper-grid/10 dark:bg-blueprint-grid/10 border border-paper-grid/20 dark:border-blueprint-grid/20 rounded-2xl p-5 flex-1">
      <p className="text-sm text-paper-text/60 dark:text-blueprint-text/60 font-sans mb-2">
        {label}
      </p>
      <p className="text-3xl font-mono text-paper-accent dark:text-blueprint-accent">
        {value}
        {suffix && (
          <span className="text-lg text-paper-text/60 dark:text-blueprint-text/60">
            {suffix}
          </span>
        )}
      </p>
    </div>
  )
}