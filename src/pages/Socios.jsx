
import { useEffect, useState } from 'react';
import {
    Badge, Button, Card, Col, Form,
    Row, Spinner, Table
} from 'react-bootstrap';

import {
    planesService,
    sociosService
} from '../api/entidadService';

import AlertaError from '../components/AlertaError';

const formularioInicial = {
    nombreCompleto: '',
    rut: '',
    email: '',
    planId: ''
};

export default function Socios() {

    const [socios, setSocios] = useState([]);
    const [planes, setPlanes] = useState([]);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [cargando, setCargando] = useState(true);
    const [ocupado, setOcupado] = useState(false);
    const [error, setError] = useState('');

    // Obtener socios y planes desde el backend.
    const cargarDatos = async () => {
        setCargando(true);

        try {
            const [listaSocios, listaPlanes] = await Promise.all([
                sociosService.listar(),
                planesService.listar()
            ]);

            setSocios(listaSocios);
            setPlanes(listaPlanes);

        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    // Actualizar los campos del formulario.
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormulario(anterior => ({
            ...anterior,
            [name]: value
        }));
    };

    // Registrar un nuevo socio.
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setOcupado(true);

        try {
            await sociosService.crear({
                nombreCompleto: formulario.nombreCompleto.trim(),
                rut: formulario.rut.trim(),
                email: formulario.email.trim(),
                plan: {
                    id: Number(formulario.planId)
                }
            });

            setFormulario(formularioInicial);
            await cargarDatos();

        } catch (err) {
            setError(err.message);
        } finally {
            setOcupado(false);
        }
    };

    // Activar o suspender un socio.
    const handleEstado = async (socio) => {
        setError('');
        setOcupado(true);

        try {
            const nuevoEstado =
                socio.estadoMembresia === 'ACTIVO'
                    ? 'SUSPENDIDO'
                    : 'ACTIVO';

            await sociosService.cambiarEstado(
                socio.id,
                nuevoEstado
            );

            await cargarDatos();

        } catch (err) {
            setError(err.message);
        } finally {
            setOcupado(false);
        }
    };

    return (
        <div className="text-start pb-4">

            <h2 className="mb-3">Gestión de Socios</h2>

            <AlertaError
                mensaje={error}
                onClose={() => setError('')}
            />

            <Row className="g-4">

                {/* Formulario de creación */}
                <Col lg={4}>
                    <Card className="shadow-sm">

                        <Card.Header as="h5">
                            Nuevo socio
                        </Card.Header>

                        <Card.Body>
                            <Form onSubmit={handleSubmit}>
                                <fieldset disabled={ocupado || cargando}>

                                    <Form.Group className="mb-3" controlId="nombreCompleto">
                                        <Form.Label>Nombre completo</Form.Label>

                                        <Form.Control
                                            name="nombreCompleto"
                                            value={formulario.nombreCompleto}
                                            onChange={handleChange}
                                            required
                                            placeholder="Ej: Camila Valdés"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="rut">
                                        <Form.Label>RUT</Form.Label>

                                        <Form.Control
                                            name="rut"
                                            value={formulario.rut}
                                            onChange={handleChange}
                                            required
                                            placeholder="18.456.789-2"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="email">
                                        <Form.Label>Correo electrónico</Form.Label>

                                        <Form.Control
                                            type="email"
                                            name="email"
                                            value={formulario.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="correo@ejemplo.cl"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="planId">
                                        <Form.Label>Plan de membresía</Form.Label>

                                        <Form.Select
                                            name="planId"
                                            value={formulario.planId}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">
                                                Selecciona un plan
                                            </option>

                                            {planes.map(plan => (
                                                <option
                                                    key={plan.id}
                                                    value={plan.id}
                                                >
                                                    {plan.nombre}
                                                </option>
                                            ))}
                                        </Form.Select>

                                        {!cargando && planes.length === 0 && (
                                            <Form.Text>
                                                No hay planes disponibles.
                                            </Form.Text>
                                        )}
                                    </Form.Group>

                                    <Button
                                        type="submit"
                                        variant="success"
                                        className="w-100"
                                        disabled={!planes.length}
                                    >
                                        Registrar socio
                                    </Button>

                                </fieldset>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Tabla de socios */}
                <Col lg={8}>
                    <Card className="shadow-sm">

                        <Card.Header as="h5">
                            Socios registrados
                        </Card.Header>

                        <Card.Body>
                            {cargando ? (
                                <div className="text-center py-4">
                                    <Spinner
                                        animation="border"
                                        role="status"
                                        aria-label="Cargando socios"
                                    />
                                </div>
                            ) : (
                                <Table striped bordered hover responsive>

                                    <thead>
                                        <tr>
                                            <th>Nombre</th>
                                            <th>RUT</th>
                                            <th>Correo</th>
                                            <th>Plan</th>
                                            <th>Estado</th>
                                            <th>Acción</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {socios.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="text-center text-muted">
                                                    No hay socios registrados.
                                                </td>
                                            </tr>
                                        ) : (
                                            socios.map(socio => (
                                                <tr key={socio.id}>

                                                    <td>{socio.nombreCompleto}</td>
                                                    <td>{socio.rut}</td>
                                                    <td>{socio.email}</td>
                                                    <td>{socio.plan?.nombre}</td>

                                                    <td>
                                                        <Badge
                                                            bg={socio.estadoMembresia === 'ACTIVO'
                                                                ? 'success'
                                                                : 'warning'}
                                                            text={socio.estadoMembresia === 'ACTIVO'
                                                                ? 'light'
                                                                : 'dark'}
                                                        >
                                                            {socio.estadoMembresia}
                                                        </Badge>
                                                    </td>

                                                    <td>
                                                        <Button
                                                            size="sm"
                                                            disabled={ocupado}
                                                            variant={
                                                                socio.estadoMembresia === 'ACTIVO'
                                                                    ? 'outline-danger'
                                                                    : 'outline-success'
                                                            }
                                                            onClick={() => handleEstado(socio)}
                                                        >
                                                            {socio.estadoMembresia === 'ACTIVO'
                                                                ? 'Suspender'
                                                                : 'Activar'}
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
