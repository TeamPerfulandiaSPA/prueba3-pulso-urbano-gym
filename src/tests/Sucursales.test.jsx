import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { sucursalService } from '../api/entidadService';
import SucursalesPage from '../pages/SucursalesPage';

// vi.mock reemplaza el módulo real de servicios por funciones falsas:
// la página no llama al backend y en cada prueba decidimos qué "responde".
vi.mock('../api/entidadService', () => ({
  sucursalService: {
    listar: vi.fn(),
    crear: vi.fn(),
    eliminar: vi.fn(),
  },
}));

const providencia = {
  id: 1,
  nombre: 'Pulso Urbano Providencia',
  comuna: 'Providencia',
  direccion: 'Av. Nueva Providencia 2150',
};

describe('CU-01 Gestión de Sucursales', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('muestra el spinner y luego las sedes que entrega el backend', async () => {
    sucursalService.listar.mockResolvedValueOnce([providencia]);

    render(<SucursalesPage />);

    // Mientras carga se ve el Spinner (role="status")
    expect(screen.getByRole('status')).toBeInTheDocument();
    // Cuando la promesa se resuelve, aparecen los datos en la tabla
    expect(await screen.findByText('Pulso Urbano Providencia')).toBeInTheDocument();
    expect(screen.getByText('Av. Nueva Providencia 2150')).toBeInTheDocument();
  });

  it('muestra un mensaje cuando no hay sedes registradas', async () => {
    sucursalService.listar.mockResolvedValueOnce([]);

    render(<SucursalesPage />);

    expect(await screen.findByText('No hay sucursales registradas.')).toBeInTheDocument();
  });

  it('envía el JSON del formulario (POST) y recarga la tabla', async () => {
    const user = userEvent.setup();
    const nueva = { id: 3, nombre: 'Pulso Urbano Maipú', comuna: 'Maipú', direccion: 'Av. Pajaritos 1200' };
    sucursalService.listar.mockResolvedValueOnce([]).mockResolvedValueOnce([nueva]);
    sucursalService.crear.mockResolvedValueOnce(nueva);

    render(<SucursalesPage />);
    await screen.findByText('No hay sucursales registradas.');

    await user.type(screen.getByLabelText('Nombre'), 'Pulso Urbano Maipú');
    await user.type(screen.getByLabelText('Comuna'), 'Maipú');
    await user.type(screen.getByLabelText('Dirección'), 'Av. Pajaritos 1200');
    await user.click(screen.getByRole('button', { name: 'Guardar Sucursal' }));

    await waitFor(() => {
      expect(sucursalService.crear).toHaveBeenCalledWith({
        nombre: 'Pulso Urbano Maipú',
        comuna: 'Maipú',
        direccion: 'Av. Pajaritos 1200',
      });
    });
    // Después de crear, la página vuelve a llamar a listar() y muestra la nueva sede
    expect(await screen.findByText('Av. Pajaritos 1200')).toBeInTheDocument();
    expect(sucursalService.listar).toHaveBeenCalledTimes(2);
  });

  it('elimina una sede (DELETE) al presionar Eliminar', async () => {
    const user = userEvent.setup();
    sucursalService.listar.mockResolvedValueOnce([providencia]).mockResolvedValueOnce([]);
    sucursalService.eliminar.mockResolvedValueOnce();

    render(<SucursalesPage />);
    await user.click(await screen.findByRole('button', { name: 'Eliminar' }));

    expect(sucursalService.eliminar).toHaveBeenCalledWith(1);
    expect(await screen.findByText('No hay sucursales registradas.')).toBeInTheDocument();
  });

  it('muestra la alerta de error cuando el backend responde 400', async () => {
    const user = userEvent.setup();
    sucursalService.listar.mockResolvedValueOnce([]);
    // mockRejectedValueOnce simula el error que entrega el interceptor de axiosConfig
    sucursalService.crear.mockRejectedValueOnce(
      new Error('nombre: El nombre de la sede es obligatorio')
    );

    render(<SucursalesPage />);
    await screen.findByText('No hay sucursales registradas.');
    await user.click(screen.getByRole('button', { name: 'Guardar Sucursal' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('El nombre de la sede es obligatorio');
  });
});
