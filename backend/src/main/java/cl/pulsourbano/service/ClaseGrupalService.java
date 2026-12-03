package cl.pulsourbano.service;

import cl.pulsourbano.model.ClaseGrupal;
import cl.pulsourbano.model.Sucursal;
import cl.pulsourbano.repository.ClaseGrupalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ClaseGrupalService {

    private final ClaseGrupalRepository claseRepo;
    private final SucursalService sucursalService;

    public List<ClaseGrupal> listarClases() {
        return claseRepo.findAll();
    }

    public List<ClaseGrupal> listarClasesConCupo() {
        return claseRepo.findByCuposDisponiblesGreaterThan(0);
    }

    public List<ClaseGrupal> listarClasesPorSucursal(Long sucursalId) {
        return claseRepo.findBySucursalId(sucursalId);
    }

    public ClaseGrupal obtenerClase(Long id) {
        return claseRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Clase grupal no encontrada con ID: " + id));
    }

    public ClaseGrupal guardarClase(ClaseGrupal clase) {
        Sucursal sucursal = sucursalService.obtenerSucursal(clase.getSucursal().getId());
        clase.setSucursal(sucursal);
        return claseRepo.save(clase);
    }

    public ClaseGrupal actualizarClase(Long id, ClaseGrupal datos) {
        ClaseGrupal existente = obtenerClase(id);
        Sucursal sucursal = sucursalService.obtenerSucursal(datos.getSucursal().getId());
        existente.setDisciplina(datos.getDisciplina());
        existente.setInstructor(datos.getInstructor());
        existente.setHorario(datos.getHorario());
        existente.setCuposDisponibles(datos.getCuposDisponibles());
        existente.setSucursal(sucursal);
        return claseRepo.save(existente);
    }

    public void eliminarClase(Long id) {
        claseRepo.deleteById(id);
    }
}