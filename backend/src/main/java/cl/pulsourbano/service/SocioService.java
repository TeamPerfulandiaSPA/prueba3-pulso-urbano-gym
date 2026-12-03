package cl.pulsourbano.service;

import cl.pulsourbano.model.PlanMembresia;
import cl.pulsourbano.model.Socio;
import cl.pulsourbano.repository.SocioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SocioService {

    private final SocioRepository socioRepo;
    private final PlanMembresiaService planService;

    public List<Socio> listarSocios() {
        return socioRepo.findAll();
    }

    public Socio obtenerSocio(Long id) {
        return socioRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Socio no encontrado con ID: " + id));
    }

    public Socio guardarSocio(Socio socio) {
        PlanMembresia plan = planService.obtenerPlan(socio.getPlan().getId());
        socio.setPlan(plan);
        if (socio.getEstadoMembresia() == null || socio.getEstadoMembresia().isBlank()) {
            socio.setEstadoMembresia("ACTIVO");
        }
        return socioRepo.save(socio);
    }

    public Socio actualizarSocio(Long id, Socio datos) {
        Socio existente = obtenerSocio(id);
        PlanMembresia plan = planService.obtenerPlan(datos.getPlan().getId());
        existente.setNombreCompleto(datos.getNombreCompleto());
        existente.setRut(datos.getRut());
        existente.setEmail(datos.getEmail());
        existente.setEstadoMembresia(datos.getEstadoMembresia());
        existente.setPlan(plan);
        return socioRepo.save(existente);
    }

    public Socio cambiarEstadoMembresia(Long id, String nuevoEstado) {
        Socio socio = obtenerSocio(id);
        if (!"ACTIVO".equalsIgnoreCase(nuevoEstado) && !"SUSPENDIDO".equalsIgnoreCase(nuevoEstado)) {
            throw new RuntimeException("Estado inválido. Use ACTIVO o SUSPENDIDO.");
        }
        socio.setEstadoMembresia(nuevoEstado.toUpperCase());
        return socioRepo.save(socio);
    }

    public void eliminarSocio(Long id) {
        socioRepo.deleteById(id);
    }
}
