package cl.pulsourbano.repository;

import cl.pulsourbano.model.Socio;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SocioRepository extends JpaRepository<Socio, Long> {
    List<Socio> findByEstadoMembresia(String estadoMembresia);
}