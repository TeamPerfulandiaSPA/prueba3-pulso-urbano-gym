package cl.pulsourbano.service;

import cl.pulsourbano.model.PlanMembresia;
import cl.pulsourbano.repository.PlanMembresiaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PlanMembresiaService {

    private final PlanMembresiaRepository planRepo;

    public List<PlanMembresia> listarPlanes() {
        return planRepo.findAll();
    }

    public PlanMembresia obtenerPlan(Long id) {
        return planRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Plan de membresía no encontrado con ID: " + id));
    }

    public PlanMembresia guardarPlan(PlanMembresia plan) {
        return planRepo.save(plan);
    }

    public PlanMembresia actualizarPlan(Long id, PlanMembresia datos) {
        PlanMembresia existente = obtenerPlan(id);
        existente.setNombre(datos.getNombre());
        existente.setPrecioMensual(datos.getPrecioMensual());
        existente.setClasesSemanalesMax(datos.getClasesSemanalesMax());
        return planRepo.save(existente);
    }

    public void eliminarPlan(Long id) {
        planRepo.deleteById(id);
    }
}