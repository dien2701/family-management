package vn.giapha.prayer.dto;

import java.util.Map;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Thông tin đã điền cho một bài, dùng cho cả request và response: tên ô → giá trị, kèm ghi chú riêng (null nếu không
 * có). Giới hạn của values do service kiểm tra.
 */
public record PrayerFillBody(
        @NotNull(message = "Thiếu thông tin đã điền.") Map<String, String> values,
        @Size(max = 2000, message = "Ghi chú tối đa 2.000 ký tự.") String note) {
}
