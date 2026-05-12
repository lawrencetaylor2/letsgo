package com.example.service.db.member;

import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TripMemberRepository extends CrudRepository<TripMember, UUID> {
    List<TripMember> findByTripId(UUID tripId);
    List<TripMember> findByUserId(UUID userId);
    Optional<TripMember> findByTripIdAndUserId(UUID tripId, UUID userId);
    Optional<TripMember> findByTripIdAndRole(UUID tripId, String role);
    boolean existsByTripIdAndUserId(UUID tripId, UUID userId);
    void deleteByTripIdAndUserId(UUID tripId, UUID userId);
    int countByTripIdAndRsvpStatus(UUID tripId, String rsvpStatus);
}
