package com.university.transcript.service;

import com.university.transcript.models.Transcript;
import com.university.transcript.repository.TranscriptRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TranscriptService {

    @Autowired
    private TranscriptRepository transcriptRepository;

    public List<Transcript> findAll() {
        return transcriptRepository.findAll();
    }

    public Optional<Transcript> findById(Long id) {
        return transcriptRepository.findById(id);
    }

    public Transcript save(Transcript transcript) {
        // simple passthrough for now; validation/business logic can be added here
        return transcriptRepository.save(transcript);
    }
}
