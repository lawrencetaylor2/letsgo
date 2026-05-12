package com.example.service.db.flight;

import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.UUID;

public interface FlightRepository extends CrudRepository<Flight, UUID> {
    List<Flight> findByTripId(UUID tripId);
    void deleteByTripId(UUID tripId);
}
