package cl.pulsourbano.config;

import cl.pulsourbano.model.*;
import cl.pulsourbano.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final SucursalRepository sucursalRepo;
    private final PlanMembresiaRepository planRepo;
    private final SocioRepository socioRepo;
    private final ClaseGrupalRepository claseRepo;
    private final ReservaClaseRepository reservaRepo;

    @Override
    public void run(String... args) {
        if (sucursalRepo.count() == 0) {
            Sucursal s1 = sucursalRepo.save(Sucursal.builder()
                    .nombre("Pulso Urbano Providencia").comuna("Providencia").direccion("Av. Nueva Providencia 2150").build());
            Sucursal s2 = sucursalRepo.save(Sucursal.builder()
                    .nombre("Pulso Urbano Ñuñoa").comuna("Ñuñoa").direccion("Av. Irarrázaval 3480").build());

            PlanMembresia p1 = planRepo.save(PlanMembresia.builder()
                    .nombre("Plan Básico 3x").precioMensual(27990.0).clasesSemanalesMax(3).build());
            PlanMembresia p2 = planRepo.save(PlanMembresia.builder()
                    .nombre("Plan Full Energía").precioMensual(39990.0).clasesSemanalesMax(6).build());

            Socio socio1 = socioRepo.save(Socio.builder()
                    .nombreCompleto("Camila Valdés").rut("18.456.789-2")
                    .email("camila.valdes@email.cl").estadoMembresia("ACTIVO").plan(p2).build());
            Socio socio2 = socioRepo.save(Socio.builder()
                    .nombreCompleto("Felipe Contreras").rut("19.112.334-5")
                    .email("felipe.c@email.cl").estadoMembresia("SUSPENDIDO").plan(p1).build());

            ClaseGrupal c1 = claseRepo.save(ClaseGrupal.builder()
                    .disciplina("Spinning HIIT").instructor("Matías Rojas")
                    .horario("Lunes 19:00 hrs").cuposDisponibles(14).sucursal(s1).build());
            ClaseGrupal c2 = claseRepo.save(ClaseGrupal.builder()
                    .disciplina("Entrenamiento Funcional").instructor("Daniela Soto")
                    .horario("Martes 18:30 hrs").cuposDisponibles(10).sucursal(s2).build());
            claseRepo.save(ClaseGrupal.builder()
                    .disciplina("CrossFit Intenso").instructor("Ignacio Muñoz")
                    .horario("Miércoles 20:00 hrs").cuposDisponibles(0).sucursal(s1).build());

            reservaRepo.save(ReservaClase.builder()
                    .fechaReserva(LocalDate.now()).estado("CONFIRMADA")
                    .socio(socio1).claseGrupal(c1).build());
        }
    }
}