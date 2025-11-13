package com.martinien.moviesupload.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.martinien.moviesupload.model.Movie;

public interface MovieRepository extends JpaRepository<Movie, Long> {}

