import type { Subject } from '../../types/academic'
import { GRADE_POINTS } from '../../lib/gradePoints'

interface SubjectTableProps {
  subjects: Subject[]
}

export function SubjectTable({ subjects }: SubjectTableProps) {
  return (
    <div className="rounded-xl border border-blueprint-grid/20 p-4">
      <h2 className="mb-4 text-lg font-semibold font-sans text-blueprint-text">
        Subjects
      </h2>
      {subjects.length === 0 ? (
        <p className="text-blueprint-text/60 font-sans">No subjects added yet.</p>
      ) : (
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-blueprint-grid/20 text-blueprint-text/60 text-sm font-sans">
              <th className="py-2">Code</th>
              <th className="py-2">Name</th>
              <th className="py-2">Credits</th>
              <th className="py-2">Grade</th>
              <th className="py-2">Points</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject) => (
              <tr
                key={subject.id}
                className="border-b border-blueprint-grid/10 font-mono text-sm text-blueprint-text"
              >
                <td className="py-2">{subject.code}</td>
                <td className="py-2 font-sans">{subject.name}</td>
                <td className="py-2">{subject.credits}</td>
                <td className="py-2">{subject.grade}</td>
                <td className="py-2 text-blueprint-accent">
                  {subject.credits * GRADE_POINTS[subject.grade]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}