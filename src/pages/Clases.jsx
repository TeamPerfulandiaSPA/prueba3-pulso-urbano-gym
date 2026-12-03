
import { useEffect, useState } from 'react';
import {
    Badge, Button, Card, Col, Form,
    Row, Spinner, Table
} from 'react-bootstrap';

import {
    clasesService,
    reservasService,
    sociosService
} from '../api/entidadService';

import AlertaError from '../components/AlertaError';

const formularioInicial = {
    socioId: '',
    claseId: ''
};

export default function Clases() {

    const [reservas, setReservas] = useState([]);
    const [socios, setSocios] = useState([]);
    const [clases, setClases] = useState([]);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [cargando, setCargando] = useState(true);
    const [ocupado, setOcupado] = useState(false);
    const [error, setError] = useState('');

    // Obtener reservas, socios y clases del backend.
    const cargarDatos = async () => {
        setCargando(true);

        try {
            const [listaReservas, listaSocios, listaClases] =
                await Promise.all([
                    reservasService.listar(),
                    sociosService.listar(),
                    clasesService.listar()
                ]);

            setReservas(listaReservas);
            setSocios(listaSocios);
            setClases(listaClases);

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

    // Crear una reserva.
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setOcupado(true);

        try {
            await reservasService.crear({
                socio: {
                    id: Number(formulario.socioId)
                },
                claseGrupal: {
                    id: Number(formulario.claseId)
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

    // Cancelar una reserva existente.
    const handleCancelar = async (id) => {
        setError('');
        setOcupado(true);

        try {
            await reservasService.cancelar(id);
            await cargarDatos();

        } catch (err) {
            setError(err.message);
        } finally {
            setOcupado(false);
        }
    };

    return (
        <div className="text-start pb-4">

            <h2 className="mb-3">Reservas de Clases</h2>

            <AlertaError
                mensaje={error}
                onClose={() => setError('')}
            />

            <Row className="g-4">

                {/* Formulario para reservar clases */}
                <Col lg={4}>
                    <Card className="shadow-sm">

                        <Card.Header as="h5">
                            Nueva reserva
                        </Card.Header>

                        <Card.Body>
                            <Form onSubmit={handleSubmit}>
                                <fieldset disabled={ocupado || cargando}>

                                    <Form.Group className="mb-3" controlId="socioId">
                                        <Form.Label>Socio</Form.Label>

                                        <Form.Select
                                            name="socioId"
                                            value={formulario.socioId}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">
                                                Selecciona un socio
                                            </option>

                                            {socios.map(socio => (
                                                <option
                                                    key={socio.id}
                                                    value={socio.id}
                                                >
                                                    {socio.nombreCompleto}
                                                    {' '}
                                                    ({socio.estadoMembresia})
                                                </option>
                                            ))}
                                        </Form.Select>
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="claseId">
                                        <Form.Label>Clase grupal</Form.Label>

                                        <Form.Select
                                            name="claseId"
                                            value={formulario.claseId}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">
                                                Selecciona una clase
                                            </option>

                                            {clases.map(clase => (
                                                <option
                                                    key={clase.id}
                                                    value={clase.id}
                                                >
                                                    {clase.disciplina} - {clase.horario}
                                                    {' '}
                                                    ({clase.cuposDisponibles} cupos)
                                                </option>
                                            ))}
                                        </Form.Select>
                                    </Form.Group>

                                    <Form.Text className="d-block mb-3">
                                        El servidor verifica la membresía,
                                        los cupos y las inscripciones duplicadas.
                                    </Form.Text>

                                    <Button
                                        type="submit"
                                        variant="success"
                                        className="w-100"
                                        disabled={!socios.length || !clases.length}
                                    >
                                        Reservar cupo
                                    </Button>

                                </fieldset>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={8}>

                    {/* Tabla de reservas */}
                    <Card className="shadow-sm">

                        <Card.Header as="h5">
                            Reservas registradas
                        </Card.Header>

                        <Card.Body>
                            {cargando ? (
                                <div className="text-center py-4">
                                    <Spinner
                                        animation="border"
                                        role="status"
                                        aria-label="Cargando reservas"
                                    />
                                </div>
                            ) : (
                                <Table striped bordered hover responsive>

                                    <thead>
                                        <tr>
                                            <th>Socio</th>
                                            <th>Clase</th>
                                            <th>Fecha reserva</th>
                                            <th>Estado</th>
                                            <th>Acción</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {reservas.length === 0 ? (
                                            <tr>
                                                <td colSpan={5} className="text-center text-muted">
                                                    No hay reservas registradas.
                                                </td>
                                            </tr>
                                        ) : (
                                            reservas.map(reserva => (
                                                <tr key={reserva.id}>

                                                    <td>
                                                        {reserva.socio?.nombreCompleto}
                                                    </td>

                                                    <td>
                                                        {reserva.claseGrupal?.disciplina}
                                                    </td>

                                                    <td>
                                                        {reserva.fechaReserva}
                                                    </td>

                                                    <td>
                                                        <Badge
                                                            bg={reserva.estado === 'CONFIRMADA'
                                                                ? 'success'
                                                                : 'secondary'}
                                                        >
                                                            {reserva.estado}
                                                        </Badge>
                                                    </td>

                                                    <td>
                                                        {reserva.estado === 'CONFIRMADA' ? (
                                                            <Button
                                                                variant="outline-danger"
                                                                size="sm"
                                                                disabled={ocupado}
                                                                onClick={() => handleCancelar(reserva.id)}
                                                            >
                                                                Cancelar
                                                            </Button>
                                                        ) : '—'}
                                                    </td>

                                                </tr>
                                            ))
                                        )}
                                    </tbody>

                                </Table>
                            )}
                        </Card.Body>
                    </Card>

                    {/* Tabla de cupos disponibles */}
                    <Card className="shadow-sm mt-4">

                        <Card.Header as="h5">
                            Cupos actuales por clase
                        </Card.Header>

                        <Card.Body>
                            {cargando ? (
                                <div className="text-center py-4">
                                    <Spinner
                                        animation="border"
                                        role="status"
                                        aria-label="Cargando cupos"
                                    />
                                </div>
                            ) : (
                                <Table striped bordered hover responsive>

                                    <thead>
                                        <tr>
                                            <th>Disciplina</th>
                                            <th>Sede</th>
                                            <th>Horario</th>
                                            <th>Cupos disponibles</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {clases.length === 0 ? (
                                            <tr>
                                                <td colSpan={4} className="text-center text-muted">
                                                    No hay clases disponibles.
                                                </td>
                                            </tr>
                                        ) : (
                                            clases.map(clase => (
                                                <tr key={clase.id}>

                                                    <td>{clase.disciplina}</td>
                                                    <td>{clase.sucursal?.nombre}</td>
                                                    <td>{clase.horario}</td>

                                                    <td>
                                                        <Badge
                                                            bg={clase.cuposDisponibles > 0
                                                                ? 'success'
                                                                : 'danger'}
                                                        >
                                                            {clase.cuposDisponibles}
                                                        </Badge>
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
