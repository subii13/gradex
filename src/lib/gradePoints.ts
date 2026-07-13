import type { Grade, Subject, Semester } from '../types/academic'

export const GRADE_POINTS: Record<Grade, number> = {
  'S': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'RA': 0,
}

export function calculateSGPA(subjects: Subject[]): number {
  const totalCredits = subjects.reduce((sum, s) => sum + s.credits, 0)
  if (totalCredits === 0) return 0

  const totalPoints = subjects.reduce(
    (sum, s) => sum + s.credits * GRADE_POINTS[s.grade],
    0
  )

  return Number((totalPoints / totalCredits).toFixed(2))
}

export function calculateCGPA(semesters: Semester[]): number {
  return calculateSGPA(semesters.flatMap(s => s.subjects))
}

export function getSGPATrend(semesters: Semester[]) {
  return semesters.map((semester) => ({
    semester: `Sem ${semester.number}`,
    sgpa: calculateSGPA(semester.subjects),
  }))
}
export function getGradeDistribution(semesters: Semester[]) {
  const allSubjects = semesters.flatMap((s) => s.subjects)
  const counts: Record<Grade, number> = {
    'S': 0, 'A+': 0, 'A': 0, 'B+': 0, 'B': 0, 'C': 0, 'RA': 0,
  }

  allSubjects.forEach((subject) => {
    counts[subject.grade]++
  })

  return Object.entries(counts)
    .filter(([, count]) => count > 0)
    .map(([grade, count]) => ({ grade, count }))
}