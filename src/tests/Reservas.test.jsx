import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clasesService, reservasService, sociosService } from '../api/entidadService';
import Reservas from '../pages/Clases'; // la página de reservas (CU-04) se llama Clases.jsx

// CU-04: Reservas -> /api/v1/reservas + PATCH /reservas/{id}/cancelar
vi.mock('../api/entidadService', () => ({
  reservasService: {
    listar: vi.fn(),
    crear: vi.fn(),
    cancelar: vi.fn(),
  },
  sociosService: { listar: vi.fn() },
  clasesService: { listar: vi.fn(), listarDisponibles: vi.fn() },
}));

const camila = { id: 1, nombreCompleto: 'Camila Valdés', estadoMembresia: 'ACTIVO' };
const felipe = { id: 2, nombreCompleto: 'Felipe Contreras', estadoMembresia: 'SUSPENDIDO' };
const spinning = { id: 1, disciplina: 'Spinning HIIT', horario: 'Lunes 19:00 hrs', cuposDisponibles: 14 };
const funcional = { id: 2, disciplina: 'Entrenamiento Funcional', horario: 'Martes 18:30 hrs', cuposDisponibles: 10 };
const reservaInicial = {
  id: 1, fechaReserva: '2026-12-03', estado: 'CONFIRMADA', socio: camila, claseGrupal: spinning,
};

describe('CU-04 Reservas de Clases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sociosService.listar.mockResolvedValue([camila, felipe]);
    clasesService.listar.mockResolvedValue([spinning, funcional]);
    clasesService.listarDisponibles.mockResolvedValue([spinning, funcional]);
  });

  it('lista las reservas con su estado', async () => {
    reservasService.listar.mockResolvedValueOnce([reservaInicial]);

    render(<Reservas />);

    expect(await screen.findByText('CONFIRMADA')).toBeInTheDocument();
    expect(screen.getAllByText(/Camila Valdés/).length).toBeGreaterThan(0);
  });

  it('crea la reserva con socio y claseGrupal anidados y recarga los datos', async () => {
    const user = userEvent.setup();
    reservasService.listar.mockResolvedValue([]);
    reservasService.crear.mockResolvedValueOnce({
      id: 2, estado: 'CONFIRMADA', socio: camila, claseGrupal: { ...funcional, cuposDisponibles: 9 },
    });

    render(<Reservas />);
    await screen.findByRole('option', { name: /Entrenamiento Funcional/ });

    await user.selectOptions(screen.getByLabelText(/socio/i), '1');
    await user.selectOptions(screen.getByLabelText(/clase/i), '2');
    await user.click(screen.getByRole('button', { name: /reservar/i }));

    await waitFor(() => {
      expect(reservasService.crear).toHaveBeenCalledWith(
        expect.objectContaining({
          socio: { id: 1 },
          claseGrupal: { id: 2 }, // el backend usa "claseGrupal", no "clase"
        })
      );
    });
    // Tras reservar se vuelve a consultar: así se ve el cupo descontado al instante
    await waitFor(() => expect(reservasService.listar).toHaveBeenCalledTimes(2));
  });

  it('muestra la alerta 400 si el socio está SUSPENDIDO', async () => {
    const user = userEvent.setup();
    reservasService.listar.mockResolvedValue([]);
    reservasService.crear.mockRejectedValueOnce(
      new Error('El socio Felipe Contreras tiene su membresía SUSPENDIDA y no puede reservar clases.')
    );

    render(<Reservas />);
    await screen.findByRole('option', { name: /Spinning HIIT/ });

    await user.selectOptions(screen.getByLabelText(/socio/i), '2');
    await user.selectOptions(screen.getByLabelText(/clase/i), '1');
    await user.click(screen.getByRole('button', { name: /reservar/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('SUSPENDIDA');
  });

  it('muestra la alerta 400 si la clase no tiene cupos', async () => {
    const user = userEvent.setup();
    reservasService.listar.mockResolvedValue([]);
    reservasService.crear.mockRejectedValueOnce(
      new Error('No quedan cupos disponibles para la clase de CrossFit Intenso (Miércoles 20:00 hrs).')
    );

    render(<Reservas />);
    await screen.findByRole('option', { name: /Spinning HIIT/ });

    await user.selectOptions(screen.getByLabelText(/socio/i), '1');
    await user.selectOptions(screen.getByLabelText(/clase/i), '1');
    await user.click(screen.getByRole('button', { name: /reservar/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('No quedan cupos');
  });

  it('cancela una reserva con PATCH', async () => {
    const user = userEvent.setup();
    reservasService.listar
      .mockResolvedValueOnce([reservaInicial])
      .mockResolvedValue([{ ...reservaInicial, estado: 'CANCELADA' }]);
    reservasService.cancelar.mockResolvedValueOnce({ ...reservaInicial, estado: 'CANCELADA' });

    render(<Reservas />);
    await screen.findByText('CONFIRMADA');
    await user.click(screen.getByRole('button', { name: /cancelar/i }));

    await waitFor(() => expect(reservasService.cancelar).toHaveBeenCalledWith(1));
    expect(await screen.findByText('CANCELADA')).toBeInTheDocument();
  });
});
