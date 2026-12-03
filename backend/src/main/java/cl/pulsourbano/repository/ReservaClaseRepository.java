package cl.pulsourbano.repository;

import cl.pulsourbano.model.ReservaClase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReservaClaseRepository extends JpaRepository<ReservaClase, Long> {
    List<ReservaClase> findBySocioId(Long socioId);
    boolean existsBySocioIdAndClaseGrupalIdAndEstado(Long socioId, Long claseId, String estado);
}