import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { planesService } from '../api/entidadService';
import Membresia from '../pages/Membresia';

// CU-02: Planes de Membresía -> /api/v1/planes
vi.mock('../api/entidadService', () => ({
  planesService: {
    listar: vi.fn(),
    crear: vi.fn(),
    eliminar: vi.fn(),
  },
}));

const fullEnergia = { id: 2, nombre: 'Plan Full Energía', precioMensual: 39990, clasesSemanalesMax: 6 };

describe('CU-02 Planes de Membresía', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('lista los planes que entrega el backend', async () => {
    planesService.listar.mockResolvedValueOnce([fullEnergia]);

    render(<Membresia />);

    expect(await screen.findByText('Plan Full Energía')).toBeInTheDocument();
    expect(planesService.listar).toHaveBeenCalledTimes(1);
  });

  it('envía precio y clases como NÚMEROS en el POST y recarga la lista', async () => {
    const user = userEvent.setup();
    planesService.listar.mockResolvedValue([]);
    planesService.crear.mockResolvedValueOnce({ id: 3, nombre: 'Plan Estudiante' });

    render(<Membresia />);
    await waitFor(() => expect(planesService.listar).toHaveBeenCalledTimes(1));

    await user.type(screen.getByLabelText(/nombre/i), 'Plan Estudiante');
    await user.type(screen.getByLabelText(/valor|precio/i), '19990');
    await user.type(screen.getByLabelText(/clases/i), '3');
    await user.click(screen.getByRole('button', { name: /guardar/i }));

    await waitFor(() => {
      expect(planesService.crear).toHaveBeenCalledWith(
        expect.objectContaining({
          nombre: 'Plan Estudiante',
          precioMensual: 19990, // número, no "19990"
          clasesSemanalesMax: 3,
        })
      );
    });
    await waitFor(() => expect(planesService.listar).toHaveBeenCalledTimes(2));
  });

  it('muestra la alerta cuando el backend rechaza el plan (400)', async () => {
    const user = userEvent.setup();
    planesService.listar.mockResolvedValue([]);
    planesService.crear.mockRejectedValueOnce(
      new Error('precioMensual: El precio debe ser mayor o igual a 1000')
    );

    render(<Membresia />);
    await waitFor(() => expect(planesService.listar).toHaveBeenCalled());
    await user.click(screen.getByRole('button', { name: /guardar/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('mayor o igual a 1000');
  });
});
