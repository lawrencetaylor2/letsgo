package com.example.service.db.budget;

import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.UUID;

public interface BudgetItemRepository extends CrudRepository<BudgetItem, UUID> {
    List<BudgetItem> findByTripIdOrderByDisplayOrder(UUID tripId);
    void deleteByTripId(UUID tripId);
}
