import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { planesService, sociosService } from '../api/entidadService';
import Socios from '../pages/Socios';

// CU-03: Socios -> /api/v1/socios + PATCH /socios/{id}/estado?valor=
vi.mock('../api/entidadService', () => ({
  sociosService: {
    listar: vi.fn(),
    crear: vi.fn(),
    cambiarEstado: vi.fn(),
  },
  planesService: {
    listar: vi.fn(),
  },
}));

const planes = [
  { id: 1, nombre: 'Plan Básico 3x', precioMensual: 27990, clasesSemanalesMax: 3 },
  { id: 2, nombre: 'Plan Full Energía', precioMensual: 39990, clasesSemanalesMax: 6 },
];
const felipe = {
  id: 2, nombreCompleto: 'Felipe Contreras', rut: '19.112.334-5', email: 'felipe.c@email.cl',
  estadoMembresia: 'SUSPENDIDO', plan: planes[0],
};

describe('CU-03 Gestión de Socios', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    planesService.listar.mockResolvedValue(planes);
  });

  it('lista socios con su estado y llena el <Form.Select> con los planes', async () => {
    sociosService.listar.mockResolvedValueOnce([felipe]);

    render(<Socios />);

    expect(await screen.findByText('Felipe Contreras')).toBeInTheDocument();
    expect(screen.getAllByText('SUSPENDIDO').length).toBeGreaterThan(0);
    // Las opciones del select salen de planesService.listar()
    expect(await screen.findByRole('option', { name: /Plan Full Energía/ })).toBeInTheDocument();
  });

  it('envía el plan como objeto anidado { id } al inscribir un socio', async () => {
    const user = userEvent.setup();
    sociosService.listar.mockResolvedValue([]);
    sociosService.crear.mockResolvedValueOnce({ id: 3, nombreCompleto: 'Valentina Rojas', estadoMembresia: 'ACTIVO' });

    render(<Socios />);
    await screen.findByRole('option', { name: /Plan Full Energía/ });

    await user.type(screen.getByLabelText(/nombre/i), 'Valentina Rojas');
    await user.type(screen.getByLabelText(/rut/i), '20.123.456-7');
    await user.type(screen.getByLabelText(/correo|email/i), 'vale@email.cl');
    await user.selectOptions(screen.getByLabelText(/plan/i), '2');
    await user.click(screen.getByRole('button', { name: /inscribir|guardar|registrar/i }));

    await waitFor(() => {
      expect(sociosService.crear).toHaveBeenCalledWith(
        expect.objectContaining({
          nombreCompleto: 'Valentina Rojas',
          rut: '20.123.456-7',
          email: 'vale@email.cl',
          plan: { id: 2 }, // ✅ objeto anidado, NO planId: 2
        })
      );
    });
  });

  it('cambia el estado con PATCH: un socio SUSPENDIDO pasa a ACTIVO', async () => {
    const user = userEvent.setup();
    sociosService.listar
      .mockResolvedValueOnce([felipe])
      .mockResolvedValue([{ ...felipe, estadoMembresia: 'ACTIVO' }]);
    sociosService.cambiarEstado.mockResolvedValueOnce({ ...felipe, estadoMembresia: 'ACTIVO' });

    render(<Socios />);
    await screen.findByText('Felipe Contreras');
    await user.click(screen.getByRole('button', { name: /activar/i }));

    await waitFor(() => {
      expect(sociosService.cambiarEstado).toHaveBeenCalledWith(2, 'ACTIVO');
    });
  });
});
