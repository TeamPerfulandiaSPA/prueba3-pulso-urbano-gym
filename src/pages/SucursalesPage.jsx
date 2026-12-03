import { useEffect, useState } from 'react';
import { Button, Card, Col, Form, Row, Spinner, Table } from 'react-bootstrap';
import { sucursalService } from '../api/entidadService';
import AlertaError from '../components/AlertaError';

const FORMULARIO_VACIO = { nombre: '', comuna: '', direccion: '' };

export default function SucursalesPage() {
  const [sucursales, setSucursales] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);

  const cargarSucursales = async () => {
    try {
      setCargando(true);
      setError('');
      const data = await sucursalService.listar();
      setSucursales(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarSucursales();
  }, []);

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await sucursalService.crear(formulario);
      setFormulario(FORMULARIO_VACIO);
      await cargarSucursales();
    } catch (err) {
      setError(err.message);
    }
  };

    const handleEliminar = async (id) => {
    try {
      setError('');
      await sucursalService.eliminar(id);
      await cargarSucursales();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 className="mb-3">Gestión de Sucursales</h2>
      <AlertaError mensaje={error} onClose={() => setError('')} />

      <Row className="g-4">
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Header as="h5">Nueva Sucursal</Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-2">
                  <Form.Label htmlFor="nombre">Nombre</Form.Label>
                  <Form.Control
                    id="nombre"
                    name="nombre"
                    value={formulario.nombre}
                    onChange={handleChange}
                    placeholder="Ej: Pulso Urbano Providencia"
                  />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label htmlFor="comuna">Comuna</Form.Label>
                  <Form.Control
                    id="comuna"
                    name="comuna"
                    value={formulario.comuna}
                    onChange={handleChange}
                    placeholder="Ej: Providencia"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label htmlFor="direccion">Dirección</Form.Label>
                  <Form.Control
                    id="direccion"
                    name="direccion"
                    value={formulario.direccion}
                    onChange={handleChange}
                    placeholder="Ej: Av. Nueva Providencia 2150"
                  />
                </Form.Group>

                <Button type="submit" variant="success" className="w-100">
                  Guardar Sucursal
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Header as="h5">Sucursales Registradas</Card.Header>
            <Card.Body>
              {cargando ? (
                <div className="text-center py-4">
                  <Spinner animation="border" role="status" />
                </div>
              ) : (
                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Comuna</th>
                      <th>Dirección</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sucursales.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center text-muted">
                          No hay sucursales registradas.
                        </td>
                      </tr>
                    ) : (
                      sucursales.map((s) => (
                        <tr key={s.id}>
                          <td>{s.id}</td>
                          <td>{s.nombre}</td>
                          <td>{s.comuna}</td>
                          <td>{s.direccion}</td>
                          <td>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleEliminar(s.id)}
                            >
                              Eliminar
                            </Button>
                          </td>
                          
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}