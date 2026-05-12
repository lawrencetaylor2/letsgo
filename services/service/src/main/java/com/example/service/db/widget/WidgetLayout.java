package com.example.service.db.widget;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.util.UUID;

@Table("widget_layouts")
public record WidgetLayout(
        @Id UUID layoutId,
        UUID tripId,
        UUID userId,
        String widgetType,
        String widgetTitle,
        int x,
        int y,
        int w,
        int h,
        int z
) {}
