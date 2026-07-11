import type { Semester } from './types/academic'
import { useLocalStorage } from './hooks/useLocalStorage'

function App() {
  const [semesters, setSemesters] = useLocalStorage<Semester[]>(
    'gradex-semesters',
    []
  )

  return (
    <div style={{ padding: '2rem' }}>
      <h1>GradeX Local Storage Test</h1>
      <pre>{JSON.stringify(semesters, null, 2)}</pre>
      <button
        onClick={() =>
          setSemesters([
            ...semesters,
            { id: crypto.randomUUID(), number: 1, subjects: [] },
          ])
        }
      >
        Add Test Semester
      </button>
      <button onClick={() => setSemesters([])}>Reset</button>
    </div>
  )
}

export default App