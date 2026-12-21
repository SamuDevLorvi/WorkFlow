import BolsaTrabajoPage from './pages/BolsaTrabajo/BolsaTrabajoPage'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-14 items-center border-b border-border bg-surface px-6">
        <span className="text-xl font-bold text-primary">WorkFlow</span>
      </header>
      <main className="flex-1 p-6">
        <BolsaTrabajoPage />
      </main>
    </div>
  )
}

export default App
