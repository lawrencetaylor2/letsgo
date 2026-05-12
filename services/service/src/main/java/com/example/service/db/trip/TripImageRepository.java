package com.example.service.db.trip;

import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.UUID;

public interface TripImageRepository extends CrudRepository<TripImage, UUID> {
    List<TripImage> findByTripIdOrderByDisplayOrder(UUID tripId);
    void deleteByTripId(UUID tripId);
}
