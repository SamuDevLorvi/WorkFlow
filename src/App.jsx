import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import BolsaTrabajoPage from './pages/BolsaTrabajo/BolsaTrabajoPage'
import TableroTecnicosPage from './pages/TableroTecnicos/TableroTecnicosPage'
import VistaTrabajadorPage from './pages/VistaTrabajador/VistaTrabajadorPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<BolsaTrabajoPage />} />
        <Route path="tablero" element={<TableroTecnicosPage />} />
        <Route path="trabajador" element={<VistaTrabajadorPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
