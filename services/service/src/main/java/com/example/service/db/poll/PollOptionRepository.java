package com.example.service.db.poll;

import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.UUID;

public interface PollOptionRepository extends CrudRepository<PollOption, UUID> {
    List<PollOption> findByPollIdOrderByDisplayOrder(UUID pollId);
    void deleteByPollId(UUID pollId);
}
