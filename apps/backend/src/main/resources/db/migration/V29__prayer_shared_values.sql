-- Bài khấn (DECISIONS #110): thông tin đã điền dùng chung cho mọi bài, một bộ theo tài khoản. Ghi chú riêng vẫn
-- theo từng bài ở prayer_fill. Nội dung, Lưu ý, ghi chú đổi sang HTML nên nới cột (giới hạn 60k / 40k / 10k ký tự HTML).
CREATE TABLE prayer_value
(
    account_id  BIGINT      NOT NULL,
    values_json JSON        NOT NULL COMMENT 'Map tên ô -> giá trị, dùng chung mọi bài',
    updated_at  DATETIME(6) NOT NULL COMMENT 'UTC',
    PRIMARY KEY (account_id),
    CONSTRAINT fk_prayer_value_account FOREIGN KEY (account_id) REFERENCES user_account (id) ON DELETE CASCADE
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;

-- Gộp giá trị đã điền riêng từng bài thành bộ chung: trùng tên ô thì lấy bản lưu gần nhất (updated_at).
-- Tên ô so theo utf8mb4_bin để "Tín chủ" và "Tin chu" là hai ô khác nhau. Giá trị rỗng bỏ qua.
INSERT INTO prayer_value (account_id, values_json, updated_at)
SELECT account_id, JSON_OBJECTAGG(k, v), MAX(updated_at)
FROM (SELECT f.account_id,
             jt.k,
             JSON_UNQUOTE(JSON_EXTRACT(f.values_json, CONCAT('$.', JSON_QUOTE(jt.k)))) AS v,
             f.updated_at,
             ROW_NUMBER() OVER (PARTITION BY f.account_id, jt.k ORDER BY f.updated_at DESC, f.prayer_id DESC) AS rn
      FROM prayer_fill f,
           JSON_TABLE(JSON_KEYS(f.values_json), '$[*]' COLUMNS (k VARCHAR(100) COLLATE utf8mb4_bin PATH '$')) jt
      WHERE TRIM(JSON_UNQUOTE(JSON_EXTRACT(f.values_json, CONCAT('$.', JSON_QUOTE(jt.k))))) <> '') latest
WHERE rn = 1
GROUP BY account_id;

-- prayer_fill chỉ còn ghi chú riêng của từng bài; dòng không có ghi chú thì bỏ.
ALTER TABLE prayer_fill
    DROP COLUMN values_json,
    MODIFY note TEXT NULL;

DELETE
FROM prayer_fill
WHERE note IS NULL;

ALTER TABLE prayer
    MODIFY content MEDIUMTEXT NOT NULL,
    MODIFY notes MEDIUMTEXT NULL;
