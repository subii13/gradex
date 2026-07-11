export type View = 'dashboard' | 'semester'
export type Grade = 'S' | 'A+' | 'A' | 'B+' | 'B' | 'C' | 'RA'

export interface Subject {
  id: string
  code: string
  name: string
  credits: number
  grade: Grade
}

export interface Semester {
  id: string
  number: number
  subjects: Subject[]
}