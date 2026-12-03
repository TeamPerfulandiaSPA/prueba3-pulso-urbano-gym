package cl.pulsourbano.service;

import cl.pulsourbano.model.Sucursal;
import cl.pulsourbano.repository.SucursalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SucursalService {

    private final SucursalRepository sucursalRepo;

    public List<Sucursal> listarSucursales() {
        return sucursalRepo.findAll();
    }

    public Sucursal obtenerSucursal(Long id) {
        return sucursalRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Sucursal no encontrada con ID: " + id));
    }

    public Sucursal guardarSucursal(Sucursal sucursal) {
        return sucursalRepo.save(sucursal);
    }

    public Sucursal actualizarSucursal(Long id, Sucursal datos) {
        Sucursal existente = obtenerSucursal(id);
        existente.setNombre(datos.getNombre());
        existente.setComuna(datos.getComuna());
        existente.setDireccion(datos.getDireccion());
        return sucursalRepo.save(existente);
    }

    public void eliminarSucursal(Long id) {
        sucursalRepo.deleteById(id);
    }
}