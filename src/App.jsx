import { Container } from 'react-bootstrap';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NavbarApp from './components/NavbarApp';
import CrudEntidadPage from './pages/CrudEntidadPage';
import InicioPage from './pages/InicioPage';
import SucursalesPage from './pages/SucursalesPage';
import Membresia from './pages/Membresia';

export default function App() {
  return (
    <BrowserRouter>
      <NavbarApp titulo="Examen Fullstack" />
      <Container>
        <Routes>
          <Route path="/" element={<InicioPage />} />
          <Route path="/sucursales" element={<SucursalesPage />} />
          <Route path="/membresia" element={<Membresia />} />
          <Route path="/socios" element={<CrudEntidadPage />} />
          <Route path="/clases" element={<CrudEntidadPage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}