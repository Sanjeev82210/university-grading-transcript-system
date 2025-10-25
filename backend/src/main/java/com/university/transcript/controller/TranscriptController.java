package com.university.transcript.controller;

import com.university.transcript.models.Transcript;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/transcripts")
public class TranscriptController {

    @Autowired
    private com.university.transcript.repository.TranscriptRepository transcriptRepository;

    @GetMapping
    public List<Transcript> listAll() {
        return transcriptRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Transcript> getById(@PathVariable Long id) {
        Optional<Transcript> t = transcriptRepository.findById(id);
        return t.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public Transcript create(@RequestBody Transcript transcript) {
        // basic save; validation omitted for brevity
        return transcriptRepository.save(transcript);
    }
}
