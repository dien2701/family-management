package vn.giapha.prayer.dto;

import java.time.Instant;

public record PrayerResponse(Long id, String title, String content, String notes, Instant createdAt, Instant updatedAt) {
}
