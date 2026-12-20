package vn.giapha.prayer.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Nội dung bài khấn khi thêm hoặc sửa (PUT thay toàn bộ). {@code content}, {@code notes} là HTML, giới hạn tính theo
 * độ dài HTML; lọc thẻ và quy tắc ô {@code {Tên ô}} do PrayerService làm (DECISIONS #110).
 */
public record PrayerInput(
        @NotBlank(message = "Vui lòng nhập tiêu đề.") @Size(max = 200, message = "Tiêu đề tối đa 200 ký tự.") String title,
        @NotNull(message = "Vui lòng nhập nội dung.") @Size(max = 60000, message = "Nội dung quá dài (tối đa 60.000 ký tự HTML).") String content,
        @Size(max = 40000, message = "Lưu ý quá dài (tối đa 40.000 ký tự HTML).") String notes) {
}
