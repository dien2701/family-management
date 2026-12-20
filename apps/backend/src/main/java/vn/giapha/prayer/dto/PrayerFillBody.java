package vn.giapha.prayer.dto;

import java.util.Map;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Thông tin đã điền, dùng cho cả request và response (DECISIONS #110): {@code values} là bộ giá trị chung mọi bài
 * (khi gửi: chỉ ô có trong bài được đặt, rỗng là xóa), {@code note} là HTML ghi chú riêng của bài (khi gửi: null là
 * giữ nguyên). Giới hạn của values do service kiểm tra.
 */
public record PrayerFillBody(
        @NotNull(message = "Thiếu thông tin đã điền.") Map<String, String> values,
        @Size(max = 10000, message = "Ghi chú quá dài (tối đa 10.000 ký tự HTML).") String note) {
}
