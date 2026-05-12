package com.example.service.db.vote;

import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface VoteRepository extends CrudRepository<Vote, UUID> {
    List<Vote> findByPollId(UUID pollId);
    List<Vote> findByOptionId(UUID optionId);
    Optional<Vote> findByPollIdAndUserId(UUID pollId, UUID userId);
    boolean existsByPollIdAndUserId(UUID pollId, UUID userId);
    int countByOptionId(UUID optionId);
    void deleteByPollIdAndUserId(UUID pollId, UUID userId);
}
