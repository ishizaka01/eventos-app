package com.eventos.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.eventos.api.model.Evento;

public interface EventoRepository extends JpaRepository<Evento, Long> {
}