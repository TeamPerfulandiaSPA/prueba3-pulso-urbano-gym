import { useEffect, useState } from 'react';
import { Button, Card, Col, Form, Row, Spinner, Table } from 'react-bootstrap';
import { planesService } from '../api/entidadService';
import AlertaError from '../components/AlertaError';

const FORMULARIO_VACIO = { nombre: '', precioMensual: '', clasesSemanalesMax: '' };

export default function Membresia() {
  const [planes, setPlanes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);

  const cargarPlanes = async () => {
    try {
      setCargando(true);
      setError('');
      const data = await planesService.listar();
      setPlanes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarPlanes();
  }, []);

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const payload = {
        nombre: formulario.nombre,
        precioMensual:
          formulario.precioMensual === '' ? null : Number(formulario.precioMensual),
        clasesSemanalesMax:
          formulario.clasesSemanalesMax === '' ? null : Number(formulario.clasesSemanalesMax),
      };
      await planesService.crear(payload);
      setFormulario(FORMULARIO_VACIO);
      await cargarPlanes();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEliminar = async (id) => {
    try {
      setError('');
      await planesService.eliminar(id);
      await cargarPlanes();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 className="mb-3">Planes de Membresía</h2>
      <AlertaError mensaje={error} onClose={() => setError('')} />

      <Row className="g-4">
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Header as="h5">Nuevo Plan</Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-2">
                  <Form.Label htmlFor="nombre">Nombre del plan</Form.Label>
                  <Form.Control
                    id="nombre"
                    name="nombre"
                    value={formulario.nombre}
                    onChange={handleChange}
                    placeholder="Ej: Plan Full Energía"
                  />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label htmlFor="precioMensual">Precio mensual (CLP)</Form.Label>
                  <Form.Control
                    id="precioMensual"
                    name="precioMensual"
                    type="number"
                    value={formulario.precioMensual}
                    onChange={handleChange}
                    placeholder="Ej: 39990"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label htmlFor="clasesSemanalesMax">Clases por semana</Form.Label>
                  <Form.Control
                    id="clasesSemanalesMax"
                    name="clasesSemanalesMax"
                    type="number"
                    value={formulario.clasesSemanalesMax}
                    onChange={handleChange}
                    placeholder="Ej: 5"
                  />
                </Form.Group>

                <Button type="submit" variant="success" className="w-100">
                  Guardar Plan
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Header as="h5">Planes Registrados</Card.Header>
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
                      <th>Valor mensual</th>
                      <th>Clases / semana</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {planes.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center text-muted">
                          No hay planes registrados.
                        </td>
                      </tr>
                    ) : (
                      planes.map((p) => (
                        <tr key={p.id}>
                          <td>{p.id}</td>
                          <td>{p.nombre}</td>
                          <td>${p.precioMensual}</td>
                          <td>{p.clasesSemanalesMax}</td>
                          <td>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleEliminar(p.id)}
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