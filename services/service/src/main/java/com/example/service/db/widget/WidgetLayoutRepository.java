package com.example.service.db.widget;

import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface WidgetLayoutRepository extends CrudRepository<WidgetLayout, UUID> {
    List<WidgetLayout> findByTripIdAndUserId(UUID tripId, UUID userId);
    List<WidgetLayout> findByUserId(UUID userId);
    Optional<WidgetLayout> findByTripIdAndUserIdAndWidgetType(UUID tripId, UUID userId, String widgetType);
    boolean existsByTripIdAndUserIdAndWidgetType(UUID tripId, UUID userId, String widgetType);
}
