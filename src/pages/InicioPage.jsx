
import { Button, Card, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function InicioPage() {

    const modulos = [
        {
            titulo: 'Sucursales',
            descripcion: 'Administra las sedes del gimnasio, su ubicación y dirección.',
            icono: '🏢',
            ruta: '/sucursales',
            color: 'primary'
        },
        {
            titulo: 'Planes de membresía',
            descripcion: 'Gestiona los planes, sus precios y las clases semanales.',
            icono: '💳',
            ruta: '/membresia',
            color: 'success'
        },
        {
            titulo: 'Socios',
            descripcion: 'Registra nuevos socios y administra sus membresías.',
            icono: '👥',
            ruta: '/socios',
            color: 'warning'
        },
        {
            titulo: 'Reservas de clases',
            descripcion: 'Gestiona las inscripciones, cancelaciones y cupos disponibles.',
            icono: '📅',
            ruta: '/clases',
            color: 'info'
        }
    ];

    return (
        <div className="py-4">

            {/* Encabezado de bienvenida */}
            <div className="text-center mb-5">

                <h1 className="fw-bold">
                    Bienvenido a Pulso Urbano Gym
                </h1>

                <h5 className="text-muted mt-3">
                    Panel de gestión operativa del gimnasio
                </h5>

                <p className="text-secondary">
                    Selecciona el módulo que deseas administrar.
                </p>

            </div>

            {/* Tarjetas de navegación */}
            <Row className="g-4 justify-content-center">

                {modulos.map((modulo) => (

                    <Col xs={12} md={6} key={modulo.ruta}>

                        <Card className="shadow-sm h-100">

                            <Card.Body className="d-flex flex-column text-center p-4">

                                <div
                                    className="mb-3"
                                    style={{ fontSize: '45px' }}
                                >
                                    {modulo.icono}
                                </div>

                                <Card.Title as="h4" className="fw-bold">
                                    {modulo.titulo}
                                </Card.Title>

                                <Card.Text className="text-muted mb-4">
                                    {modulo.descripcion}
                                </Card.Text>

                                <Button
                                    as={Link}
                                    to={modulo.ruta}
                                    variant={modulo.color}
                                    className="mt-auto"
                                >
                                    Ingresar al módulo
                                </Button>

                            </Card.Body>

                        </Card>

                    </Col>

                ))}

            </Row>

            {/* Pie de página */}
            <footer className="text-center text-muted mt-5 pt-3 border-top">

                <small>
                    Pulso Urbano Gym | Sistema de gestión
                </small>

            </footer>

        </div>
    );
}
