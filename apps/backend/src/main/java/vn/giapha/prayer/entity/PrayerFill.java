package vn.giapha.prayer.entity;

import java.time.Instant;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

/**
 * Ghi chú riêng của một tài khoản cho một bài (DECISIONS #108, #110), HTML đã lọc. Giá trị các ô dùng chung mọi bài
 * nằm ở {@link PrayerValue}. Chỉ chính chủ đọc/ghi; {@code accountId} luôn lấy từ token. Không gửi lên AI.
 */
@Entity
@Table(name = "prayer_fill")
public class PrayerFill {

    @EmbeddedId
    private PrayerFillId id;

    @Column(nullable = false)
    private String note;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected PrayerFill() {
    }

    public PrayerFill(Long accountId, Long prayerId, String note, Instant now) {
        this.id = new PrayerFillId(accountId, prayerId);
        this.note = note;
        this.updatedAt = now;
    }

    public void apply(String note, Instant now) {
        this.note = note;
        this.updatedAt = now;
    }

    public String getNote() {
        return note;
    }
}
