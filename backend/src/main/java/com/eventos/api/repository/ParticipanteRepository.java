package com.eventos.api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.eventos.api.model.Participante;

public interface ParticipanteRepository extends JpaRepository<Participante, Long> {

    List<Participante> findByEventoId(Long eventoId);

    boolean existsByEventoId(Long eventoId);
}