package com.martinien.moviesupload.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.martinien.moviesupload.model.Movie;
import com.martinien.moviesupload.repository.MovieRepository;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "*")
public class MovieController {

    private final MovieRepository repository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    public MovieController(MovieRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Movie> getAllMovies() {
        return repository.findAll();
    }

    @PostMapping
    public ResponseEntity<Movie> uploadMovie(
            @RequestParam("name") String name,
            @RequestParam("video") MultipartFile video,
            @RequestParam("poster") MultipartFile poster
    ) throws IOException {

        // Créer le dossier si nécessaire
        File uploadFolder = new File(uploadDir);
        if (!uploadFolder.exists()) {
            uploadFolder.mkdirs();
        }

        // Noms uniques pour éviter les conflits
        String videoName = UUID.randomUUID() + "_" + video.getOriginalFilename();
        String posterName = UUID.randomUUID() + "_" + poster.getOriginalFilename();

        // Sauvegarder localement
        File videoFile = new File(uploadDir + "/" + videoName);
        File posterFile = new File(uploadDir + "/" + posterName);

        video.transferTo(videoFile);
        poster.transferTo(posterFile);

        // Créer et sauvegarder en DB
        Movie movie = new Movie(
                name,
                "/uploads/" + videoName,
                "/uploads/" + posterName
        );

        repository.save(movie);

        return new ResponseEntity<>(movie, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMovie(@PathVariable Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
