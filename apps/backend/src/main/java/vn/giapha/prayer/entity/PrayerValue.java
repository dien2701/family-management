package vn.giapha.prayer.entity;

import java.time.Instant;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

/**
 * Giá trị các ô một tài khoản đã điền, dùng chung cho mọi bài khấn (DECISIONS #110). Chỉ chính chủ đọc/ghi;
 * {@code accountId} luôn lấy từ token. Không gửi lên AI.
 */
@Entity
@Table(name = "prayer_value")
public class PrayerValue {

    @Id
    @Column(name = "account_id")
    private Long accountId;

    /** JSON: map tên ô → giá trị. */
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "values_json", nullable = false)
    private String valuesJson;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected PrayerValue() {
    }

    public PrayerValue(Long accountId, String valuesJson, Instant now) {
        this.accountId = accountId;
        this.valuesJson = valuesJson;
        this.updatedAt = now;
    }

    public void apply(String valuesJson, Instant now) {
        this.valuesJson = valuesJson;
        this.updatedAt = now;
    }

    public String getValuesJson() {
        return valuesJson;
    }
}
