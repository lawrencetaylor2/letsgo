package com.example.service.db.poll;

import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.UUID;

public interface PollRepository extends CrudRepository<Poll, UUID> {
    List<Poll> findByTripId(UUID tripId);
    void deleteByTripId(UUID tripId);
}
