-- Bài khấn (DECISIONS #108): khối "Lưu ý" do Admin soạn, và ghi chú riêng của từng tài khoản.
ALTER TABLE prayer
    ADD COLUMN notes TEXT NULL AFTER content;

ALTER TABLE prayer_fill
    ADD COLUMN note VARCHAR(2000) NULL AFTER values_json;
