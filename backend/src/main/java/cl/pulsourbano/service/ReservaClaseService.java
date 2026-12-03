package cl.pulsourbano.service;

import cl.pulsourbano.model.ClaseGrupal;
import cl.pulsourbano.model.ReservaClase;
import cl.pulsourbano.model.Socio;
import cl.pulsourbano.repository.ClaseGrupalRepository;
import cl.pulsourbano.repository.ReservaClaseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReservaClaseService {

    private final ReservaClaseRepository reservaRepo;
    private final ClaseGrupalRepository claseRepo;
    private final SocioService socioService;
    private final ClaseGrupalService claseService;

    public List<ReservaClase> listarReservas() {
        return reservaRepo.findAll();
    }

    public List<ReservaClase> listarReservasPorSocio(Long socioId) {
        return reservaRepo.findBySocioId(socioId);
    }

    public ReservaClase obtenerReserva(Long id) {
        return reservaRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Reserva no encontrada con ID: " + id));
    }

    @Transactional
    public ReservaClase reservarCupo(ReservaClase reserva) {
        Socio socio = socioService.obtenerSocio(reserva.getSocio().getId());
        ClaseGrupal clase = claseService.obtenerClase(reserva.getClaseGrupal().getId());

        // Regla 1: El socio debe tener membresía ACTIVA
        if (!"ACTIVO".equalsIgnoreCase(socio.getEstadoMembresia())) {
            throw new RuntimeException("El socio " + socio.getNombreCompleto() +
                    " tiene su membresía SUSPENDIDA y no puede reservar clases.");
        }

        // Regla 2: Deben quedar cupos disponibles
        if (clase.getCuposDisponibles() <= 0) {
            throw new RuntimeException("No quedan cupos disponibles para la clase de " +
                    clase.getDisciplina() + " (" + clase.getHorario() + ").");
        }

        // Regla 3: Evitar doble inscripción activa del mismo socio en la misma clase
        if (reservaRepo.existsBySocioIdAndClaseGrupalIdAndEstado(socio.getId(), clase.getId(), "CONFIRMADA")) {
            throw new RuntimeException("El socio ya tiene una reserva CONFIRMADA en esta clase.");
        }

        // Descontar 1 cupo
        clase.setCuposDisponibles(clase.getCuposDisponibles() - 1);
        claseRepo.save(clase);

        reserva.setSocio(socio);
        reserva.setClaseGrupal(clase);
        reserva.setFechaReserva(LocalDate.now());
        reserva.setEstado("CONFIRMADA");

        return reservaRepo.save(reserva);
    }

    @Transactional
    public ReservaClase cancelarReserva(Long id) {
        ReservaClase reserva = obtenerReserva(id);

        if ("CANCELADA".equalsIgnoreCase(reserva.getEstado())) {
            throw new RuntimeException("Esta reserva ya fue cancelada previamente.");
        }

        reserva.setEstado("CANCELADA");

        // Liberar 1 cupo de vuelta a la clase grupal
        ClaseGrupal clase = reserva.getClaseGrupal();
        clase.setCuposDisponibles(clase.getCuposDisponibles() + 1);
        claseRepo.save(clase);

        return reservaRepo.save(reserva);
    }
}