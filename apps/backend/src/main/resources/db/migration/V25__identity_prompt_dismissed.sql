-- Tài khoản tích "Không nhắc lại" ở hộp thoại "Tôi là ai" (DECISIONS #107).
ALTER TABLE user_account
    ADD COLUMN identity_prompt_dismissed BOOLEAN NOT NULL DEFAULT FALSE;
