package cl.pulsourbano.repository;

import cl.pulsourbano.model.ClaseGrupal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClaseGrupalRepository extends JpaRepository<ClaseGrupal, Long> {
    List<ClaseGrupal> findBySucursalId(Long sucursalId);
    List<ClaseGrupal> findByCuposDisponiblesGreaterThan(Integer cupos);
}