# ROADMAP — Tộc Phả

> Mỗi phiên **chỉ làm một đợt**. **Không đọc cả file này**: chỉ đọc mục Quy tắc, bảng Tiến độ và mục của đợt được giao (tìm theo tiêu đề `### Đợt N`).
> Đặc tả: `roadmap/IDEA.md` (bản chốt v2). Quyết định: `docs/DECISIONS.md` (thắng IDEA; mục M #84 về tiết kiệm token thắng mọi mục trước). Giao diện: `docs/DESIGN.md`.
> Đợt 0–10 đã xong, chi tiết ở `roadmap/DONE.md` (chỉ mở khi cần tra cứu).

## Quy tắc
- Thứ tự: **GĐ A** toàn bộ frontend (chế độ giả lập) → **GĐ B** toàn bộ backend → **GĐ C** nối và deploy. Làm lần lượt, không chạy song song hai công cụ.
- **Hợp đồng trước (#70):** API mới thì viết vào `shared/api/openapi.yaml` trước, AI chạy `npm run gen:api` (sinh kiểu, không phải bước kiểm tra), rồi mới làm UI/BE. Không tạo dữ liệu giả (#71).
- **Tiết kiệm token (DECISIONS #84):**
  - AI **không** viết test mới, **không** review (code-review, security-review), **không** chạy lint/build/test/verify, **không** mở app hay trình duyệt. Bạn tự chạy và báo lỗi lại.
  - Test cũ vẫn giữ và vẫn chạy trong CI. Đổi code làm test cũ hỏng thì **xóa test đó**, không sửa.
  - AI chỉ đọc đúng các file/mục ghi ở dòng thứ hai của đợt (IDEA §…, DECISIONS #…); `.claude/rules/*` tự nạp theo thư mục. FE đọc thêm `docs/DESIGN.md`.
  - Skill duy nhất: `ui-ux-pro-max` cho đợt FE.
- **Công cụ (#83):** Antigravity (chế độ Planning) cho đợt FE nhẹ 11, 18–19, 20–21, 22, 23; còn lại Claude Code. Model/effort theo bảng Tiến độ: Opus chỉ ở Đợt 14; effort `high` chỉ cho đợt cây, quyền/tài khoản, AI; còn lại `medium`.
- **Khi code xong một đợt** (tick ngay, không chờ bạn chạy kiểm tra):
  1. `- [ ]` → `- [x] … ✅ YYYY-MM-DD`; ⬜ ở tiêu đề và bảng Tiến độ → `✅ YYYY-MM-DD`.
  2. Điền **✅ Đã làm** (2–4 dòng + file chính, việc phát sinh ghi "Việc nên làm thêm"); sửa 🔧/🧪 nếu khác dự kiến.
  3. In ra chat **khối hướng dẫn thủ công** theo mẫu dưới, rồi DỪNG. Bạn chạy thấy lỗi thì báo ngay trong phiên đó.

  ````text
  🔧 Setup: <mục 🔧 của đợt, hoặc "Không có">
  ▶️ Lệnh kiểm tra (bạn tự chạy):
     FE (apps/frontend): npm run lint ; npm run build   [+ npm run lint:api nếu có sửa openapi.yaml]
     BE (apps/backend):  .\mvnw.cmd compile            [muốn chạy test cũ: .\mvnw.cmd verify, cần Docker]
     Chạy app: FE npm run dev:mock (GĐ A) | BE .\mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=dev
  🧪 Test tay: <các bước 🧪 của đợt; FE thêm: xem ở 375px và 1280px (DevTools > Toggle device)>
  💾 Git gợi ý: git checkout -b dot-NN-<ten> ; git add -A ; git commit -m "feat(<module>): ..." ; git push -u origin dot-NN-<ten>
  ➡️ Đợt tiếp: Đợt N — <Tên> · Công cụ <…> · Model <…> · Effort/Chế độ <…>
  ```text
  <prompt mẫu bên dưới, đã điền N và tên>
  ```
  ````

- **Prompt mẫu Claude Code:**
  ```text
  Làm Đợt N — <Tên> theo roadmap/ROADMAP.md. Chỉ đọc mục Quy tắc, bảng Tiến độ và mục Đợt N (không đọc cả file), cùng đúng các mục IDEA/DECISIONS ghi ở dòng thứ hai của đợt. [FE: đọc docs/DESIGN.md, dùng skill ui-ux-pro-max.] Chỉ làm checklist Đợt N. Không viết test, không review, không chạy lint/build/test, không mở app. Chưa rõ thì hỏi tôi trước. Xong: tick ✅, điền ✅ Đã làm, in khối hướng dẫn thủ công theo mẫu rồi DỪNG.
  ```
- **Prompt mẫu Antigravity:**
  ```text
  Làm Đợt N — <Tên> theo roadmap/ROADMAP.md. Đọc AGENTS.md (điều cấm), rồi chỉ đọc mục Quy tắc, bảng Tiến độ và mục Đợt N, cùng đúng các mục IDEA/DECISIONS ghi ở dòng thứ hai của đợt, .claude/rules/frontend.md và docs/DESIGN.md. Dùng skill ui-ux-pro-max (.agents/skills/ui-ux-pro-max) cho UI. Chỉ làm checklist Đợt N. Không viết test, không chạy lint/build/test, không mở trình duyệt. Chưa rõ thì hỏi tôi trước. Xong: tick ✅, điền ✅ Đã làm, in khối hướng dẫn thủ công theo mẫu rồi DỪNG.
  ```

## Tiến độ

| Đợt | Tên | Công cụ | Model · Effort | Trạng thái |
|---|---|---|---|---|
| 0–10 | Nền tảng, lịch âm, tài khoản, hợp đồng + giả lập (`roadmap/DONE.md`) | Claude Code | | ✅ 2026-09-25 |
| **GĐ A** | **Frontend (chế độ giả lập)** | | | |
| 11 | Thành viên FE: danh sách, chi tiết | **Antigravity** | Gemini 3.1 Pro · Planning | ✅ 2026-09-25 |
| 12 | Thành viên FE: form, xóa, ảnh đại diện | Claude Code | Sonnet · medium | ✅ 2026-09-25 |
| 13 | Người thân, "Tôi là ai" và tự sửa hồ sơ FE | Claude Code | Sonnet · high | ✅ 2026-09-25 |
| 14 | Cây FE: mô hình và thuật toán layout | Claude Code | **Opus** · high | ✅ 2026-09-25 |
| 15–16 | Cây FE: hiển thị, thêm người, chỉnh sửa và điều hướng | Claude Code | Sonnet · high | ✅ 2026-09-25 |
| 17 | Lịch và sự kiện FE | Claude Code | Sonnet · medium | ✅ 2026-09-25 |
| 18–19 | Dashboard FE và PWA | **Antigravity** | Gemini 3.8 Flash · Planning | ✅ 2026-09-25 |
| 20–21 | Đề xuất sự kiện và Thông báo FE | **Antigravity** | Gemini 3.1 Pro · Planning | ✅ 2026-09-26 |
| 22 | Đính kèm và trang Xuất dữ liệu FE | **Antigravity** | Gemini 3.8 Flash · Planning | ✅ 2026-09-25 |
| 23 | Quản trị FE: hàng đợi, đã xóa, cấu hình | **Antigravity** | Gemini 3.1 Pro · Planning | ✅ 2026-09-25 |
| 24 | Trợ lý AI FE | Claude Code | Sonnet · high | ✅ 2026-09-26 |
| 25 | In cây khổ lớn | Claude Code | Sonnet · medium | ✅ 2026-09-26 |
| 25b | Giao diện bổ sung: header gọn, dark mode, Hồ sơ cá nhân, Cài đặt, đổi tên Sự kiện | Claude Code | Sonnet · medium | ✅ 2026-09-26 |
| **GĐ B** | **Backend** | | | |
| 26–27 | Gỡ dòng họ BE, Thành viên BE + seed 28 người | Claude Code | Sonnet · high | ✅ 2026-09-27 |
| 28 | Người thân, "Tôi là ai" và tự sửa hồ sơ BE | Claude Code | Sonnet · high | ✅ 2026-09-27 |
| 29 | Cây BE | Claude Code | Sonnet · high | ✅ 2026-09-27 |
| 30 | Upload và đính kèm BE | Claude Code | Sonnet · medium | ✅ 2026-09-27 |
| 31 | Sự kiện chung và lịch nhắc BE | Claude Code | Sonnet · medium | ✅ 2026-09-27 |
| 32 | Dashboard và quản trị BE | Claude Code | Sonnet · medium | ✅ 2026-09-27 |
| 33–34 | Đề xuất sự kiện và Thông báo BE | Claude Code | Sonnet · medium | ✅ 2026-09-27 |
| 35 | Web Push BE | Claude Code | Sonnet · medium | ✅ 2026-09-27 |
| 36–37 | AI BE: provider, tool, SSE, quota, soạn đề xuất, phạm vi | Claude Code | Sonnet · high | ✅ 2026-09-27 |
| 38 | Export BE (Excel, PDF) | Claude Code | Sonnet · medium | ✅ 2026-10-09 |
| **GĐ C** | **Nối và phát hành** | | | |
| 39 | Nối FE với BE thật, gỡ lớp giả lập | Claude Code | Sonnet · medium | ✅ 2026-10-09 |
| ~~40~~ | ~~E2E Playwright~~ (bỏ theo #84) | | | ❌ |
| 41 | Deploy production | Claude Code | Sonnet · medium | ✅ 2026-10-09 |
| **GĐ D** | **Bổ sung sau phát hành** | | | |
| 42 | Xem công khai không cần đăng nhập, tìm kiếm sự kiện, deploy lại | Claude Code | Sonnet · high | ✅ 2026-10-10 |
| 43 | Khách nhận Web Push không cần đăng nhập | Claude Code | Sonnet · high | ✅ 2026-10-15 |
| 44 | Bài khấn: Admin soạn mẫu, người dùng điền thông tin cá nhân | Claude Code | Sonnet · high | ✅ 2026-10-15 |
| 45 | Trợ lý AI: nhiều đoạn chat | Claude Code | Sonnet · high | ✅ 2026-10-15 |
| **GĐ E** | **Làm lại giao diện ưu tiên điện thoại (DECISIONS #96)** | | | |
| 46 | Token, khung chung (header, thanh dưới, thẻ dùng chung) và Trang chủ | Claude Code | Sonnet · high | ✅ 2026-11-08 |
| 47 | Thêm, Hồ sơ cá nhân, Cài đặt, Thành viên, Sự kiện | Claude Code | Sonnet · medium | ✅ 2026-11-08 |
| 48 | Form, Cây, Bài khấn, Trợ lý, Thông báo và các trang trong Thêm | Claude Code | Sonnet · medium | ✅ 2026-11-08 |
| 49 | Quản trị và nhóm trang đăng nhập | Claude Code | Sonnet · medium | ✅ 2026-11-08 |
| **GĐ F** | **Cây gia phả theo mẫu `giapha.top/demo` (DECISIONS #100)** | | | |
| 50 | Cây: thẻ dọc kiểu mẫu, màu theo giới tính, MiniMap, hộp Cấu hình cây | Claude Code | Sonnet · high | ✅ 2026-11-16 |
| 51 | Cây: tính xưng hô giữa hai người | Claude Code | **Opus** · high | ✅ 2026-11-16 |
| 52 | Cây: ảnh trong Xem cây trước khi in, dòng năm không ✝, ẩn bảng tùy chọn | Claude Code | **Opus** · medium | ✅ 2026-11-16 |
| 53 | Cây: ô dọc hẹp hơn, tên đủ dòng, năm chưa rõ ghi ? | Claude Code | **Opus** · medium | ✅ 2026-11-16 |
| 54 | Hỏi "Tôi là ai" ngay sau khi đăng ký, ô không nhắc lại | Claude Code | **Opus** · high | ✅ 2026-11-30 |
| 55 | Bài khấn: định dạng, ngày âm tự điền, Lưu ý, ghi chú riêng, nhập 16 bài mẫu | Claude Code | **Opus** · high | ✅ 2026-12-15 |
| 56 | Bài khấn: ô dùng chung giữa các bài, trình soạn kiểu Word | Claude Code | **Opus** · high | ✅ 2026-12-20 |

## ▶️ Đợt tiếp theo: chưa có (chờ người dùng giao đợt mới)

---

# GIAI ĐOẠN A — FRONTEND (CHẾ ĐỘ GIẢ LẬP)

> Mọi đợt GĐ A chạy frontend bằng `npm run dev:mock` (`VITE_API_MODE=mock`). Đăng nhập, `/api/me` và tài khoản vẫn gọi backend thật (Đợt 2–3, 8), nên backend dev phải đang chạy.
> Mỗi đợt làm theo thứ tự: (1) viết hợp đồng của module trong `shared/api/openapi.yaml` → (2) `npm run gen:api` → (3) handler giả lập → (4) UI.
> Phần cần máy chủ (AI, push, upload, file Excel/PDF từ backend) hiện "Cần kết nối máy chủ" (#72).

### Đợt 11 — Thành viên FE: danh sách, chi tiết ✅ 2026-09-25
IDEA §6.1 · DECISIONS #58, #66, #71
- [x] `features/member`: `api.ts`, `hooks.ts` (TanStack Query, tham số lọc lưu trên URL), `strings.ts`. ✅ 2026-09-25
- [x] Danh sách: ✅ 2026-09-25
  - dạng bảng trên máy tính, dạng thẻ trên điện thoại;
  - sắp xếp theo tên, tuổi, thời gian thêm, đời;
  - tìm không dấu;
  - lọc theo khoảng tuổi, đời, sống/mất, có trên cây;
  - có trạng thái rỗng (khác nhau cho "không có kết quả" và "chưa có ai"), skeleton khi tải, và trạng thái lỗi.
- [x] Trang chi tiết: ✅ 2026-09-25
  - Thẻ hồ sơ navy: avatar hoặc chữ cái đầu, họ tên nguyên văn, badge "Đã mất", ngày mất âm kèm dương (hoặc chỉ ngày/tháng âm), nơi an táng.
  - Các ô liên hệ chỉ hiện khi API có trả.
  - Người chưa có giới tính thì hiện trung tính, không đoán.
- [x] Để chỗ sẵn các khối: Người thân (Đợt 13), Trên cây (Đợt 16), Tệp đính kèm (Đợt 22). ✅ 2026-09-25

**✅ Đã làm:**
- Khởi tạo thư mục tính năng `features/member` (api, hooks, strings).
- Xây dựng trang danh sách `MembersPage` với `MemberFilters` đồng bộ URL Search Params; danh sách hiển thị thẻ trên di động và bảng trên máy tính.
- Xây dựng trang hồ sơ `MemberDetailPage` màu xanh navy (profile card) chuẩn theo thiết kế, đặt khung chờ sẵn các Đợt 13, 16, 22.
- Xóa trang ảo cũ và cập nhật bộ định tuyến (`routes.tsx`).

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. `npm run dev:mock`, vào Thành viên: có 28 người, tất cả đều "Đã mất".
2. Gõ "kai": ra 3 người (Tham, Kai Nhất, Phí Thị Giản). Gõ "hang": ra "Nguyễn Thị Hằng".
3. Mở "Cụ Nguyễn Thị Thêm": ngày mất hiện "01/11 âm lịch", không có năm dương.
4. Mở "Nguyễn Văn Thành": ngày mất 02/05/2025 âm lịch kèm ngày dương tương ứng. Nơi an táng là Kim Hoàng.
5. F5 khi đang lọc: bộ lọc vẫn còn (nằm trên URL). Kiểm tra ở khổ 375px và 1280px.

---

### Đợt 12 — Thành viên FE: form, xóa, ảnh đại diện ✅ 2026-09-25
IDEA §6.1, §6.7 · DECISIONS #58, #62, #67, #72
- [x] Hợp đồng: `POST /api/members`, `PUT /api/members/{id}`, `DELETE /api/members/{id}` (409 `MEMBER_ON_TREE`), `POST /api/files/sign`, `POST /api/files/confirm` (kind AVATAR). ✅ 2026-09-25
- [x] Handler giả lập: ✅ 2026-09-25
  - Tạo và sửa: tính `search_name`. Ngày mất nhập âm mà có năm thì tự đổi sang dương, còn nhập dương thì tự đổi sang âm (bằng `utils/lunar`). Các trường về cái chết chỉ hợp lệ khi đã mất.
  - Xóa: chặn nếu có trên cây; xóa các dòng người thân liên quan (cả dòng trong hồ sơ người đó lẫn dòng người đó xuất hiện ở hồ sơ khác, sau khi Đợt 13 có store người thân) và ghi snapshot "đã xóa" vào store (dùng ở Đợt 23).
  - Upload: trả 503 "Cần kết nối máy chủ".
- [x] `MemberForm` (RHF + Zod): ✅ 2026-09-25
  - Chỉ họ tên bắt buộc. Giới tính có 3 lựa chọn Nam / Nữ / Chưa rõ.
  - Khối "Đã qua đời": ngày mất dùng `DualDateInput` (cho phép chỉ ngày/tháng âm), ngày giỗ ghi đè, nơi an táng.
  - Ngày sinh dùng `DualDateInput` (cho phép chỉ năm). Chọn sinh nhật Dương hoặc Âm.
  - Có tên húy, nhãn, tiểu sử, SĐT, email.
  - Tách nhóm "đã mất" (đã qua đời, ngày mất, ngày giỗ ghi đè, nơi an táng) thành một khối riêng trong form và trong schema, có prop `lockDeathFields` để Đợt 13 dùng cho User tự sửa hồ sơ (#76).
- [x] Nút Xóa (chỉ Admin) kèm xác nhận. Khi bị chặn thì giải thích "Hãy gỡ người này khỏi cây trước". ✅ 2026-09-25
- [x] `AvatarUpload` (`components/shared`): chọn ảnh, kiểm tra định dạng và giới hạn 10 MB ngay ở máy, có preview. Ở chế độ giả lập thì báo "Cần kết nối máy chủ". ✅ 2026-09-25
- [x] Ở đợt này chỉ Admin thấy các nút Thêm, Sửa, Xóa. Nút "Sửa hồ sơ của tôi" cho User làm ở Đợt 13 (cần liên kết "Tôi là ai"). ✅ 2026-09-25

**✅ Đã làm:**
- Hợp đồng: thêm `POST /api/members`, `PUT`/`DELETE /api/members/{id}` (409 `MEMBER_ON_TREE`), `POST /api/files/sign`, `POST /api/files/confirm` cùng `MemberInput`, `FileSign*`, `Attachment`; đã chạy `gen:api`. Handler giả lập `members.ts` (tạo/sửa/xóa, tự đổi ngày mất âm ⇄ dương, chặn xóa khi có trên cây, ghi snapshot vào `store.deleted`, User tự sửa bị chặn đổi nhóm "đã mất") và `files.ts` (503 "Cần kết nối máy chủ").
- FE: `MemberForm` (RHF + Zod, `schemas.ts` tách nhóm "đã mất", prop `lockDeathFields`), `MemberFormPage` (`/thanh-vien/them`, `/thanh-vien/:id/sua`, chỉ Admin), nút Thêm/Sửa/Xóa chỉ Admin + `ConfirmDialog` xóa, `components/shared/AvatarUpload` (kiểm định dạng, 10 MB, preview).
- File chính: `features/member/{schemas,api,hooks}.ts`, `components/MemberForm.tsx`, `pages/MemberFormPage.tsx`, `services/mock/handlers/{members,files}.ts`, `shared/api/openapi.yaml`.
- Việc phát sinh: sửa lỗi Đợt 11 lệch hợp đồng (`MembersPage` đọc `content/page.*` thay vì `items/totalPages/page`; `MemberProfileCard` đọc `birthDay/deathLunarDay...` thay vì `birth/deathLunar/deathSolar`); thẻ hồ sơ thêm tên húy, nhãn; trang chi tiết thêm khối Tiểu sử.
- Việc nên làm thêm: Đợt 13 xóa cả dòng người thân khi có store (đã để chỗ ở `deleteMember`, `relations: []`) và mở route sửa cho User tự sửa hồ sơ; Đợt 23 đọc `store.deleted`.

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Admin thêm một thành viên chỉ có họ tên: lưu được, và người đó hiện trong danh sách.
2. Sửa "Cụ Nguyễn Văn Tỵ": đặt giới tính Nam, lưu. F5 vẫn còn (dữ liệu nằm trong localStorage).
3. Nhập ngày mất âm 15/6 nhuận 2025: ngày dương được tự điền.
4. Xóa thành viên vừa thêm: xóa được. Đăng nhập bằng User: không thấy nút Thêm, Sửa, Xóa.
5. Chọn ảnh 12 MB: bị báo quá kích thước ngay.

---

### Đợt 13 — Người thân, "Tôi là ai" và tự sửa hồ sơ FE ✅ 2026-09-25
IDEA §2, §6.1, §6.2, §6.3, §6.7, §6.10 · DECISIONS #71, #75, #76, #78, #79–#82
- [x] Hợp đồng: ✅ 2026-09-25
  - Người thân: `GET /api/members/{id}/relatives` (mỗi dòng có `id`, người thân dạng `MemberSummary`, `label`), `POST /api/members/{id}/relatives` (`relativeMemberId`, `label`), `PUT /api/members/{id}/relatives/{relativeId}` (`label`), `DELETE /api/members/{id}/relatives/{relativeId}`. Lỗi: 409 `RELATIVE_EXISTS`, 400 khi tự thêm chính mình, 403 khi không phải chủ hồ sơ hay Admin.
  - Liên kết: `POST /api/link-requests`, `GET /api/link-requests/mine`, `DELETE /api/me/member-link`, và cho Admin `GET /api/link-requests?status=PENDING`, `POST /api/link-requests/{id}/approve`, `POST /api/link-requests/{id}/reject`.
  - Admin gán/hủy liên kết trực tiếp (#80): `PUT /api/admin/accounts/{id}/member-link` (`memberId`) và `DELETE /api/admin/accounts/{id}/member-link`. Lỗi: 409 `MEMBER_ALREADY_LINKED` (thành viên đã có tài khoản khác), 409 `ACCOUNT_ALREADY_LINKED` (tài khoản đã liên kết người khác), 409 `INVALID_ACCOUNT_STATE` (tài khoản chưa duyệt), 404 khi không có tài khoản hoặc thành viên.
  - `AccountAdminResponse` (của `GET /api/admin/accounts`) thêm thành viên đang liên kết (id và họ tên, `null` nếu chưa có).
  - `PUT /api/members/{id}`: bổ sung quyền của chủ hồ sơ (#76) và lỗi 403 `DEATH_FIELDS_ADMIN_ONLY`. `POST /api/files/sign` và `/confirm` với `kind=AVATAR`: chủ hồ sơ được gọi cho hồ sơ của mình (#78).
- [x] Handler giả lập: ✅ 2026-09-25
  - Người thân: một chiều; một người chỉ xuất hiện một lần trong danh sách của một hồ sơ; không tự thêm chính mình; nhãn bắt buộc, cắt khoảng trắng, dài ≤ 50 ký tự; người thân phải là thành viên đã có. Chỉ chủ hồ sơ (theo `memberId` của `/api/me` đã bọc) hoặc Admin được ghi.
  - Sửa hồ sơ: User chỉ sửa được hồ sơ của mình. Đổi giá trị ở nhóm "đã mất" thì trả 403 `DEATH_FIELDS_ADMIN_ONLY`, giá trị giữ nguyên thì bỏ qua.
  - Liên kết 1–1 (#80): không liên kết được thành viên đã có tài khoản khác, tài khoản đã liên kết thì phải hủy trước. User tự hủy liên kết của mình, Admin hủy được của bất kỳ ai.
  - Admin gán trực tiếp: chỉ tài khoản đã duyệt; yêu cầu "Đây là tôi" đang chờ của tài khoản đó tự hủy.
  - **Chép email (#81):** khi liên kết có hiệu lực (Admin duyệt yêu cầu hoặc Admin gán), nếu hồ sơ chưa có email thì chép email của tài khoản sang. Hồ sơ đã có email thì giữ nguyên. Không chép họ tên, ảnh, SĐT. Hủy liên kết không xóa email đã chép.
  - Khóa hoặc từ chối tài khoản không gỡ liên kết (#82).
  - **Bọc** `GET /api/me` để gắn `memberId` từ store. **Bọc** `GET /api/admin/accounts` (backend thật) để gắn thành viên đang liên kết từ store.
  - Handler xóa thành viên (Đợt 12): dọn các dòng người thân ở cả hai phía, gỡ liên kết của tài khoản (tài khoản vẫn còn).
- [x] Khối **Người thân** trên hồ sơ: ✅ 2026-09-25
  - danh sách "Tên — nhãn", mỗi tên là một link;
  - chủ hồ sơ và Admin có "Thêm người thân": chọn thành viên (tìm không dấu, loại chủ hồ sơ và những người đã có trong danh sách), nhập nhãn; sửa nhãn và xóa được;
  - người khác chỉ xem.
- [x] **Tự sửa hồ sơ:** trên hồ sơ của chính mình, User thấy nút "Sửa hồ sơ của tôi". Nút mở `MemberForm` với `lockDeathFields`: nhóm "đã mất" chỉ để xem, kèm ghi chú "Chỉ Admin sửa được phần này". `AvatarUpload` cũng mở cho chủ hồ sơ (ở chế độ giả lập vẫn báo "Cần kết nối máy chủ"). ✅ 2026-09-25
- [x] Trang **"Tôi là ai"** (menu Thêm): tìm thành viên, bấm "Đây là tôi", có trạng thái đang chờ, và hủy liên kết. Hồ sơ của chính mình có dấu "Đây là bạn". ✅ 2026-09-25
- [x] Quản trị > **Yêu cầu liên kết**: danh sách chờ, Duyệt, Từ chối, badge số đang chờ. ✅ 2026-09-25
- [x] Quản trị > **Tài khoản** (trang của Đợt 10): mỗi dòng hiện thành viên đang liên kết (link tới hồ sơ). Tài khoản đã duyệt mà chưa liên kết có "Gán thành viên" (hộp chọn thành viên chưa có tài khoản, tìm không dấu, bottom sheet trên điện thoại). Tài khoản đã liên kết có "Hủy liên kết" (qua `ConfirmDialog`). Lỗi 409 hiện đúng thông báo. ✅ 2026-09-25

**✅ Đã làm:**
- Hợp đồng: thêm tag `relatives`, `member-links`; `GET/POST /api/members/{id}/relatives`, `PUT/DELETE .../{relativeId}`; `POST/GET /api/link-requests`, `GET .../mine`, `POST .../{id}/approve|reject`; `DELETE /api/me/member-link`; `PUT/DELETE /api/admin/accounts/{id}/member-link`; schema `Relative`, `LinkRequest`, `LinkedMember`...; `AccountAdminResponse.member`. Đã chạy `gen:api`.
- Handler giả lập: `handlers/relatives.ts` (một chiều, không trùng, không tự thêm mình, nhãn ≤ 50, chỉ chủ hồ sơ hoặc Admin ghi), `handlers/links.ts` (liên kết 1–1, yêu cầu, Admin gán/hủy, chép email một lần, bọc `GET /me` và `GET /admin/accounts`), `handlers/common.ts` (tách phần dùng chung khỏi `members.ts`), `mock/links.ts`; xóa thành viên dọn người thân hai phía, gỡ liên kết, hủy yêu cầu chờ. Store thêm `relatives`, `links`, `linkRequests` (kho cũ tự khởi tạo).
- FE: khối **Người thân** (`RelativesSection`, `AddRelativeDialog`, `EditRelativeDialog`), nút "Sửa hồ sơ của tôi" + dấu "Đây là bạn", `MemberFormPage` mở cho chủ hồ sơ với `lockDeathFields`, trang **Tôi là ai** (`/them/toi-la-ai`), Quản trị > **Yêu cầu liên kết** (`/quan-tri/yeu-cau-lien-ket`, badge số đang chờ ở `AdminLayout`), Quản trị > **Tài khoản** có cột Thành viên, "Gán thành viên", "Hủy liên kết". Thành phần dùng chung mới: `ModalDialog`, `MemberPickerDialog`, `MemberIdentity`; hook `useMe`, `useMemberSearch`, `useDebouncedValue`.
- File chính: `shared/api/openapi.yaml`, `services/mock/{links.ts,handlers/{links,relatives,common,members}.ts,store.ts}`, `features/member/components/{RelativesSection,AddRelativeDialog,EditRelativeDialog}.tsx`, `features/link/*`, `features/admin/{components/{AdminLayout,LinkRequestList,AssignMemberDialog,AccountList,AccountActions}.tsx,pages/LinkRequestsPage.tsx}`, `pages/routes.tsx`.
- Quyết định đã hỏi và chốt với bạn: hộp "Gán thành viên" liệt kê mọi thành viên, người đã có tài khoản khác thì máy chủ báo 409 `MEMBER_ALREADY_LINKED`; không thêm endpoint hủy yêu cầu đang chờ (gửi thêm khi đang chờ thì 409 `LINK_REQUEST_EXISTS`).
- Việc phát sinh: hộp thêm người thân vẫn hiện chủ hồ sơ và người đã có nhưng khóa, kèm lý do ("Chủ hồ sơ", "Đã có trong danh sách"), để bước 2 thấy được thông báo "đã có"; dòng tài khoản của chính Admin không có nút Gán/Hủy liên kết (Admin tự liên kết qua "Tôi là ai" rồi tự duyệt); lỗi 409 `NOT_LINKED`, `LINK_REQUEST_NOT_PENDING`, `LINK_REQUEST_EXISTS`, `RELATIVE_NOT_FOUND` là mã lỗi mới do đợt này đặt trong hợp đồng (Đợt 28 làm khớp).
- Việc nên làm thêm: cho User tự hủy yêu cầu đang chờ (cần thêm endpoint, Đợt 28 làm theo); Đợt 28 cần tự tính `AccountAdminResponse.member` và `MeResponse.memberId`; Đợt 34 gửi thông báo "kết quả liên kết"; Đợt 23 đọc `store.deleted[].relations` (đã có dữ liệu).

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Admin mở hồ sơ "Nguyễn Văn Kỷ", thêm người thân "Cụ Nguyễn Văn Uyên" với nhãn "cha". Hồ sơ Kỷ hiện "Cụ Nguyễn Văn Uyên — cha". Hồ sơ Uyên không có dòng nào về Kỷ.
2. Thêm Uyên vào hồ sơ Kỷ lần nữa: bị báo đã có. Mở hồ sơ Uyên, thêm Kỷ với nhãn "con": thêm được.
3. Admin thêm một thành viên thử còn sống. User chọn "Đây là tôi" cho người đó, Admin duyệt ở Quản trị > Yêu cầu liên kết. Hồ sơ đó hiện "Đây là bạn".
4. User đó bấm "Sửa hồ sơ của tôi", sửa tiểu sử và lưu: có hiệu lực ngay. Nhóm "đã mất" bị khóa.
5. User đó thêm người thân vào hồ sơ của mình: thêm được. Mở hồ sơ người khác: không có nút sửa và không có nút thêm người thân.
6. Admin mở hồ sơ ở bước 3 (bằng tài khoản Admin): ô email là email đăng nhập của User đó. Admin hủy liên kết ở Quản trị > Tài khoản: hồ sơ mất dấu "Đây là bạn", email vẫn còn.
7. Admin sửa email hồ sơ thành địa chỉ khác, rồi dùng "Gán thành viên" để gán lại hồ sơ đó cho User: gán được, email hồ sơ giữ địa chỉ Admin đã sửa. Gán hồ sơ đó cho một tài khoản thứ hai: bị báo đã có liên kết.
8. *(Dữ liệu thử ở các bước trên chỉ để kiểm tra, xong thì "Khôi phục dữ liệu gốc".)*

---

### Đợt 14 — Cây FE: mô hình và thuật toán layout ✅ 2026-09-25
IDEA §8 · DECISIONS #34, #60, #61
- [x] Hợp đồng `GET /api/tree`: trả `nodes` (`id`, `memberId|null`, `parentNodeId`, `coParentNodeId`, `sortOrder`, cùng tóm tắt thành viên gồm họ tên, giới tính, đã mất, năm sinh–mất, nhãn, avatar) và `spouses` (`nodeId`, `spouseNodeId`, `order`). Đời **không** nằm trong response, frontend tự tính. ✅ 2026-09-25
- [x] `src/utils/tree/` (hàm thuần, lớp giả lập và UI dùng chung): ✅ 2026-09-25
  - tính đời theo từng cây rời; lấy tổ tiên, con cháu, nhánh;
  - danh sách thành viên chưa có trên cây;
  - kiểm tra hợp lệ cho mọi thao tác theo #60 và #61: "+ Cha/Mẹ" chỉ ở Đời 01, bắt buộc chọn cặp khi có ≥ 2 vợ/chồng, ô vợ/chồng không có "+ Vợ/Chồng", xóa ô trống, di chuyển chặn vòng, mỗi thành viên chỉ có một ô.
- [x] `features/tree/layout/layoutTree.ts`: hàm thuần, kết quả xác định. ✅ 2026-09-25
  - Đầu vào: đồ thị cùng options (`collapsedIds`, `rootNodeId`, `maxDepth`, `focusNodeId`).
  - Đầu ra: toạ độ các ô, đường nối (hôn nhân, cặp đến con, một mình cha/mẹ đến con), và `y` của từng hàng đời.
  - Quy tắc: mỗi đời một hàng. Đơn vị xếp là ô thuộc dòng cùng các vợ/chồng xếp hai bên theo `order`. Con đi xuống từ trung điểm của đúng cặp. Anh em xếp theo `sortOrder`. Ô trống có cùng kích thước. Nén cây con để không chồng lấn. Các cây rời đặt cạnh nhau.
- [x] Trang `/dev/cay` (chỉ có ở chế độ dev): vẽ SVG thô từ vài đồ thị mẫu viết ngay trong trang (nhiều vợ + ô trống, 2 gốc không nối, ô trống có con cháu; tên "Ô 1, Ô 2…", không dùng người thật) để tự kiểm bằng mắt. ✅ 2026-09-25

**✅ Đã làm:**
- Hợp đồng `GET /api/tree` (`TreeResponse`, `TreeNode`, `TreeSpouse`, `TreeMember`) trong `shared/api/openapi.yaml`, đã `gen:api`; thêm token `--color-tree-line` (DESIGN §1, §6, §8.1 và `index.css`).
- `utils/tree/` (`types`, `graph`, `rules`): chỉ mục đồ thị, đời theo cây rời, tổ tiên/con cháu/nhánh, đồ thị con và "tổ tiên của tôi", thành viên chưa lên cây; các hàm `check*` cho mọi thao tác #60/#61 trả mã lỗi + `TREE_ERROR_STATUS`, và `getAddOptions` cho ba nút "+".
- `features/tree/layout/layoutTree.ts` (+ `types.ts`): hàm thuần, contour-packing từng đời, vợ/chồng xen kẽ hai bên, con từ trung điểm cặp, làn riêng cho từng cặp, cây rời đặt cạnh nhau; options `collapsedIds`, `rootNodeId`, `maxDepth`, `focusNodeId` (tự mở nhánh tới ô đó).
- Trang `/dev/cay` (`features/tree/pages/TreeLayoutDevPage.tsx`, `dev/LayoutSvg.tsx`, `dev/samples.ts`; route nạp động chỉ khi `import.meta.env.DEV`) với 5 ca mẫu, chọn đời, thu gọn, xem từ ô đã chọn.
- **Quy ước tự chốt (sửa ở một chỗ nếu bạn muốn khác):**
  - `parentNodeId` của con luôn là ô thuộc dòng, `coParentNodeId` là ô vợ/chồng (ghi trong mô tả `GET /api/tree`).
  - Vợ/chồng xếp xen kẽ theo thứ tự: 1 bên trái, 2 bên phải, 3 bên trái (xa hơn)... đúng hình minh họa IDEA §8. Cặp không kề nhau (từ vợ/chồng thứ 3) thì đường hôn nhân đi vòng dưới các ô.
  - Anh em xếp đúng `sortOrder` kể cả khi khác cặp (không gom theo cặp), nên có thể có đường nối cắt nhau.
  - Mã lỗi mới ngoài danh sách roadmap: `TREE_NODE_NOT_FOUND` (404), `TREE_INVALID_CO_PARENT`, `TREE_SPOUSE_NOT_ALLOWED`, `TREE_SLOT_EMPTY`, `TREE_MOVE_LINEAGE_ONLY`, `TREE_NOT_A_CHILD` (409). `TREE_SLOT_NOT_EMPTY` dùng cả khi xóa ô có người lẫn khi điền vào ô đã có người.
- **Việc nên làm thêm (Đợt 15–16):** mở rộng `StoredTreeNode` của mock (thêm `coParentNodeId`, `sortOrder`, `spouses`) và thay `generationIndex` trong `mock/handlers/common.ts` bằng `computeGenerations` của `utils/tree`; ghi mã lỗi cây mới vào `Conflict` của openapi khi thêm API thao tác; `shared/fixtures/tree/` (STRUCTURE) chưa tạo vì không viết test (#84).

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Mở `/dev/cay`, chọn ca "nhiều vợ + ô trống": con nối đúng từ trung điểm của cặp, ô trống có viền đứt, không có ô nào chồng lên nhau.
2. Chọn ca "2 gốc không nối": hai cây đứng cạnh nhau, cùng ở Đời 01.
3. Ca "Ô trống có con cháu": con cháu của ô trống vẫn nối vào ô đó. Ca "Ba vợ/chồng": đường hôn nhân của người thứ 3 đi vòng dưới ô 2. Ca "Cây rộng": các cây con sát nhau, không chồng lấn.
4. Chọn một ô có con rồi bấm "Thu gọn nhánh": con cháu ẩn, dưới ô hiện "+N con". Chọn "Số đời hiện" 2: chỉ còn 2 hàng. "Xem từ ô này" chỉ vẽ nhánh của ô đã chọn, cột Đời vẫn ghi đời thật.

---

### Đợt 15–16 — Cây FE: hiển thị, thêm người, chỉnh sửa và điều hướng ✅ 2026-09-25
IDEA §6.1, §8 · DECISIONS #60–62, #71
**Phần 15 — Cây FE: hiển thị và thêm người**
- [x] Hợp đồng: `POST /api/tree/roots`, `POST /api/tree/nodes/{id}/children` (có `coParentNodeId`), `POST /api/tree/nodes/{id}/spouses`, `POST /api/tree/nodes/{id}/parent`. Body chứa `memberId`. Lỗi trả ProblemDetail với mã như `TREE_NEEDS_CO_PARENT`, `TREE_PARENT_ONLY_AT_TOP`, `MEMBER_ALREADY_ON_TREE`. ✅ 2026-09-25
- [x] Handler giả lập cho `GET /api/tree` và các thao tác thêm. Store cây nằm trong localStorage và **lúc đầu trống**. Kiểm tra hợp lệ bằng `utils/tree`. ✅ 2026-09-25
- [x] Trang Cây: ✅ 2026-09-25
  - React Flow chỉ hiển thị kết quả của `layoutTree`.
  - `MemberNode` theo DESIGN §5: họ tên nguyên văn, ảnh hoặc chữ cái đầu, người đã mất có viền xám và ✝ kèm năm mất, có nhãn.
  - Ô trống viền đứt. Ô của người chưa rõ giới tính vẽ trung tính.
  - Đường nối hôn nhân (kèm thứ tự) và đường cha mẹ–con.
- [x] Cột trái cố định "Đời 01…N", đồng bộ trục y với viewport. Zoom, kéo, pinch. Bật `onlyRenderVisibleElements`. ✅ 2026-09-25
- [x] Cây trống: ✅ 2026-09-25
  - User thấy trạng thái rỗng "Cây chưa được dựng".
  - Admin thấy nút **"+ Thêm người gốc"**, và thêm được nhiều gốc.
- [x] Admin thấy ba nút "+" trên ô (dưới: Con, cạnh: Vợ/Chồng, trên: Cha/Mẹ), chỉ hiện ở chỗ được phép theo `utils/tree`. ✅ 2026-09-25
  - Mỗi nút mở hộp chọn **thành viên chưa có trên cây**, có tìm không dấu. Hộp này là bottom sheet trên điện thoại.
  - "+ Con" trên người có ≥ 2 vợ/chồng thì hỏi thêm "Con với ai".

**Phần 16 — Cây FE: chỉnh sửa và điều hướng**
- [x] Hợp đồng: ✅ 2026-09-25
  - `DELETE /api/tree/nodes/{id}/member` (gỡ khỏi cây, ô thành ô trống);
  - `PUT /api/tree/nodes/{id}/member` (điền ô trống);
  - `DELETE /api/tree/nodes/{id}` (xóa ô trống, giữ nhánh — #85; lỗi `TREE_SLOT_NOT_EMPTY`);
  - `POST /api/tree/nodes/{id}/move` (`newParentNodeId|null`, `coParentNodeId`; lỗi `TREE_CYCLE`);
  - `PUT /api/tree/nodes/{id}/order`;
  - `PUT /api/tree/nodes/{id}/co-parent`.

  Kèm handler giả lập.
- [x] Menu khi bấm vào ô: ✅ 2026-09-25
  - Mọi người thấy "Xem hồ sơ" và "Xem cây từ người này".
  - Admin thấy thêm "Gỡ khỏi cây", "Di chuyển nhánh", "Đổi thứ tự", "Đổi cặp cha–mẹ", và "Xóa ô" (với ô trống).
  - Bấm vào ô trống thì mở hộp chọn người để điền.
- [x] Di chuyển nhánh: ✅ 2026-09-25
  - Máy tính (≥ 1024px): kéo thả, hiện vùng thả hợp lệ, thả sai chỗ thì báo lý do.
  - Điện thoại: dùng menu "Di chuyển nhánh" rồi chọn ô đích hoặc "Thành gốc mới".
  - Luôn có hộp xác nhận ghi số người trong nhánh.
- [x] Điều hướng: ✅ 2026-09-25
  - thu gọn hoặc mở rộng từng nhánh;
  - ô tìm kiếm nhảy tới người cần tìm và làm nổi bật;
  - "Xem cây từ người này";
  - **"Xem tổ tiên của tôi"** (cần đã liên kết và có trên cây, nếu không thì giải thích lý do);
  - trên điện thoại mặc định hiện 3 đời quanh người được chọn (hoặc chính mình), chạm để mở rộng.
- [x] Hồ sơ thành viên: khối **"Trên cây"** gồm đời, cha/mẹ, vợ/chồng, con theo cây, và nút "Xem trên cây". Người chưa có trên cây thì ghi rõ. Handler danh sách thành viên lọc được theo đời và theo có trên cây. ✅ 2026-09-25
- [x] Xóa thành viên đang có trên cây (Đợt 12) nay bị chặn thật. ✅ 2026-09-25

**✅ Đã làm:**
- Hợp đồng: 9 endpoint thao tác cây trong `shared/api/openapi.yaml` (`POST /api/tree/roots`, `.../nodes/{id}/children|spouses|parent|move`, `PUT|DELETE .../nodes/{id}/member`, `DELETE .../nodes/{id}`, `PUT .../nodes/{id}/order|co-parent`), đã `gen:api`. Handler giả lập `services/mock/handlers/tree.ts` (+ `treeGraph.ts`) áp `utils/tree`, store cây trong localStorage lúc đầu trống; đời của danh sách thành viên nay tính bằng `computeGenerations`.
- Trang Cây `features/tree/pages/TreePage.tsx`: React Flow hiển thị đúng kết quả `layoutTree` (`components/TreeCanvas.tsx`, `MemberNode.tsx`, `TreeEdge.tsx`, cột "Đời" `GenerationGutter.tsx`), `onlyRenderVisibleElements`, zoom/kéo/pinch, nút zoom 44px. Cây trống, nút "+ Thêm người gốc", ba nút "+" nhanh trên ô (máy tính), hộp chọn thành viên chưa lên cây (`AddMemberDialog`, bottom sheet trên điện thoại, hỏi "Con với ai" khi ≥ 2 vợ/chồng).
- Chỉnh sửa và điều hướng: menu khi bấm ô (`NodeMenuDialog`), gỡ khỏi cây, điền ô trống, xóa ô, di chuyển nhánh (kéo thả ≥ 1024px có vùng thả hợp lệ và báo lý do; điện thoại qua menu, `MoveDialog` luôn xác nhận kèm số người), đổi thứ tự, đổi cặp cha–mẹ; thu gọn/mở nhánh, tìm và nhảy tới người, "Xem cây từ người này", "Xem tổ tiên của tôi", điện thoại mặc định 3 đời quanh người được chọn. Khối "Trên cây" ở hồ sơ (`features/member/components/TreeSection.tsx`) kèm nút "Xem trên cây" (`/cay?o=<id ô>`).
- **Cần `npm install`:** đã thêm `@xyflow/react` 12.12.0 vào `package.json` (chưa cài, chưa có trong `package-lock.json`).
- **Quy ước tự chốt (sửa ở một chỗ nếu bạn muốn khác):**
  - Mọi API thao tác trả `TreeNode` của ô vừa đổi (xóa ô trả 204), frontend tải lại `GET /api/tree` và `/api/members` sau mỗi thao tác.
  - `PUT .../order` nhận `{direction: LEFT|RIGHT}` (đổi chỗ với anh em kề bên); mã lỗi mới `TREE_ORDER_EDGE` (409) khi đã ở đầu/cuối hàng. `PUT .../co-parent` với `null` chỉ hợp lệ khi cha/mẹ có đúng 1 vợ/chồng (tự nhận) hoặc không có.
  - Nút "+" nhanh chỉ có ở máy tính (≥ 1024px); điện thoại thêm qua menu của ô vì sơ đồ thu nhỏ làm nút quá bé. Bấm ô trống (Admin) mở thẳng hộp chọn người, các thao tác khác của ô trống ở nút "⋯" trong ô.
  - Nút "+ Vợ/Chồng" nằm ở mép ngoài cùng của cả đơn vị về phía người vợ/chồng tiếp theo sẽ đứng (1 bên trái, 2 bên phải...). Đang xem "Tổ tiên của tôi" thì không chỉnh sửa. Chữ năm sinh–mất dùng `text-muted` thay vì `--color-deceased` (không đủ tương phản), ghi thêm vào DESIGN §6.
  - Bỏ test cũ "đời và onTree lấy từ store cây" ở `members.test.ts` vì mô hình ô cây đổi (#84).
- **Việc nên làm thêm:** cập nhật `LayoutSvg` (dev) nếu muốn bỏ hẳn; `shared/fixtures/tree/` vẫn chưa tạo (#84); GĐ B (Đợt 29) phải trả đúng `TreeNode` cho các API thao tác như đã ghi trong hợp đồng.

**🔧 Setup thủ công cần làm:** Chạy `npm install` trong `apps/frontend` (thêm `@xyflow/react`).

**🧪 Test thủ công (từng bước):**
_Phần 15:_
1. User vào Cây: thấy "Cây chưa được dựng".
2. Admin bấm "+ Thêm người gốc", chọn một người: người đó hiện ở Đời 01.
3. Bấm "+" cạnh để thêm 2 vợ/chồng, rồi bấm "+" dưới: phải hỏi "Con với ai". Con hiện đúng dưới cặp đã chọn.
4. Bấm "+" trên của người gốc: người mới thành Đời 01, cả cây dịch xuống. Ô ở Đời 02 không còn nút "+" trên.
5. Hộp chọn không còn những người đã có trên cây. Ở khổ 375px thì pinch và kéo đều mượt.
6. *(Xong thì "Khôi phục dữ liệu gốc" nếu chỉ thử nghiệm.)*

_Phần 16:_
1. Dựng một cây thử có 3 đời. Gỡ người ở giữa: ô của họ thành ô trống, con cháu vẫn nối vào ô trống, và người đó vẫn còn trong danh sách thành viên.
2. Bấm ô trống, điền một người khác: cây vẽ lại đúng.
3. Kéo một nhánh vào trong chính con cháu của nó: bị chặn. Kéo sang một ô khác: cả nhánh đi theo.
4. Xóa ô trống còn con: bị chặn. Xóa ô trống không còn liên kết: xóa được.
5. Liên kết tài khoản với một người trên cây rồi bấm "Xem tổ tiên của tôi": chỉ hiện đường đi lên các đời trên.
6. Ở khổ 375px chỉ thấy 3 đời, chạm để mở rộng.

---

### Đợt 17 — Lịch và sự kiện FE ✅ 2026-09-25
IDEA §6.5, §7 · DESIGN §1 (màu sự kiện) · DECISIONS #31, #65, #72
- [x] Hợp đồng: ✅ 2026-09-25
  - CRUD `/api/events` (Admin ghi, mọi người đọc; `year = null` nghĩa là lặp hằng năm);
  - `GET /api/calendar/upcoming?days=7|15|30|90|365&type=&sort=asc|desc`;
  - `GET /api/calendar/month?year=&month=&mode=solar|lunar`;
  - `GET /api/calendar/recent?limit=10`.
- [x] `src/utils/occurrences/` (hàm thuần): sinh các lần xảy ra trong một khoảng ngày. ✅ 2026-09-25
  - **Giỗ:** người đã mất có ngày mất âm hoặc ngày ghi đè, theo `AnniversaryRules`. Ghi "giỗ lần thứ N" nếu biết năm mất.
  - **Sinh nhật:** người còn sống có ngày/tháng sinh. Ghi "tròn N tuổi" nếu biết năm sinh.
  - **Sự kiện chung.**
  - Mỗi lần xảy ra có một `eventKey` ổn định.
- [x] Handler giả lập cho sự kiện và lịch, dùng `utils/occurrences` trên store. ✅ 2026-09-25
- [x] Tab **"Sắp tới"**: ✅ 2026-09-25
  - chọn khoảng thời gian, lọc theo loại, sắp xếp;
  - mỗi dòng có icon và màu theo loại, kèm "còn N ngày", "giỗ lần thứ N", "tròn N tuổi".
- [x] Tab **"Lịch tháng"**: ✅ 2026-09-25
  - mỗi ô có ngày dương lớn, ngày âm nhỏ và chấm màu;
  - nút gạt "Xem theo âm";
  - bấm vào ngày thì mở sheet danh sách sự kiện;
  - dưới 768px hiện danh sách theo tuần.
- [x] Form sự kiện chung (chỉ Admin): dùng `DualDateInput`, chọn lặp hằng năm hoặc một lần, có sửa và xóa. Chú giải màu có kèm chữ. ✅ 2026-09-25

**✅ Đã làm:**
- Hợp đồng (`openapi.yaml`, đã `gen:api`): CRUD `/api/events`, `GET /api/calendar/{upcoming,month,recent}`, kiểu `CustomEvent`, `CalendarOccurrence`, `CalendarMonth`; thẻ `events`, mã lỗi `EVENT_NOT_FOUND`.
- `utils/occurrences/` (`generate.ts`: `generateOccurrences`, `monthDates`, `daysBetween`): giỗ (ngày ghi đè, tháng nhuận, ngày 30, "giỗ lần thứ N"), sinh nhật (dương/âm, "tròn N tuổi"), sự kiện chung (lặp hằng năm hoặc một lần), `eventKey` dạng `TYPE:id:yyyy-MM-dd`. Handler giả lập `services/mock/handlers/calendar.ts` (store thêm `events`).
- `features/calendar/`: trang Lịch có hai tab **Sắp tới** (khoảng, loại, sắp xếp) và **Lịch tháng** (lưới từ 768px, danh sách theo tuần dưới 768px, nút "Xem theo âm", điều hướng tháng, sheet chi tiết ngày), form sự kiện chung của Admin (thêm, sửa, xóa), chú giải màu kèm icon và chữ.
- `DualDateInput` thêm tùy chọn `allowNoYearSolar` (ngày/tháng dương không năm, cho sự kiện dương lặp hằng năm).
- **Việc nên làm thêm:** Dashboard (Đợt 18) dùng lại `/api/calendar/upcoming` và `/recent`; gộp `/api/calendar/*` vào test hợp đồng BE (Đợt 31); `todayInVietnam` ở FE chỉ dùng để tô "hôm nay", ngày "hôm nay" của danh sách do handler quyết định.

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Vào Lịch > Sắp tới, chọn "Cả năm": thấy giỗ của các cụ có ngày mất (ví dụ "Giỗ Cụ Nguyễn Văn Sửu — 11/7 âm — giỗ lần thứ N").
2. Lịch tháng 12 âm (bật "Xem theo âm"): có giỗ Bà Trần Thị Nhung (29/12) và Nguyễn Văn Thông (29/12).
3. Admin tạo sự kiện "Giỗ tổ" lặp hằng năm theo âm: sự kiện hiện ở cả hai tab.
4. Ở khổ 375px, lịch tháng chuyển thành danh sách theo tuần.

---

### Đợt 18–19 — Dashboard FE và PWA ✅ 2026-09-25
IDEA §1, §6.8, §9 · DECISIONS #38, #71
**Phần 18 — Dashboard FE**
- [x] Hợp đồng `GET /api/dashboard`:
  - `totalMembers`, `living`, `deceased`, `onTree`, `maxGeneration`;
  - `nextEvent`, `recentEvents[10]`, `upcoming30[]`;
  - riêng Admin có thêm `pendingAccounts`, `pendingProposals`, `pendingLinkRequests`.
- [x] Handler giả lập tính từ store. Riêng `pendingAccounts` lấy từ backend thật (`/api/admin/accounts?approval=WAITING`). `pendingProposals` bằng 0 cho tới Đợt 20.
- [x] Trang Tổng quan:
  - hàng stat tile (theo mục "Thẻ số liệu" của `docs/DESIGN.md`, số dạng tabular);
  - thẻ navy "Sắp tới" có đếm ngược;
  - danh sách 30 ngày tới và danh sách 10 sự kiện vừa qua.
  - Admin có thẻ "Chờ duyệt" gồm 3 số, bấm vào dẫn tới trang tương ứng.
  - Có trạng thái rỗng khi cây còn trống.

**Phần 19 — PWA**
- [x] `vite-plugin-pwa` theo kiểu **injectManifest**, có sẵn chỗ cho handler `push` ở Đợt 21. Manifest gồm tên "Tộc Phả", `theme_color` là màu primary, `display: standalone`, và bộ icon 192/512/maskable.
- [x] Service worker precache app shell. Dùng NetworkFirst cho `GET /api/**`, trừ `/api/auth/**` và `/api/me`. Không cache request ghi. Ở chế độ giả lập không đăng ký service worker.
- [x] Toast "Có bản mới" kèm nút tải lại. Banner "Đang offline — dữ liệu có thể cũ".
- [x] Hướng dẫn cài: Android và máy tính dùng `beforeinstallprompt`, iOS hiện hướng dẫn "Chia sẻ → Thêm vào MH chính".
- [x] Chạy Lighthouse trên bản build: đạt tiêu chí cài đặt PWA, Performance trên mobile ≥ 80.

**✅ Đã làm:**
- **Phần 18 - Dashboard**: Tạo endpoint `GET /api/dashboard` và DTO liên quan. Viết hàm giả lập `dashboard.ts` lấy số liệu từ `store.members` và tính số đời qua `store.tree.nodes`, kết hợp `utils/occurrences` để tạo danh sách sự kiện sắp tới và vừa diễn ra. Tạo giao diện thẻ số lượng, thẻ nhắc sự kiện sắp tới, cảnh báo mục đang chờ và hai danh sách sự kiện.
- **Phần 19 - PWA**: Cấu hình `vite-plugin-pwa` trong `vite.config.ts` để `injectManifest`. Viết `sw.ts` tích hợp strategy `NetworkFirst` (bỏ qua mutate request và auth routes). Cài đặt `PWABadge.tsx` cho phép refresh PWA, báo offline. Thêm tính năng hướng dẫn cài PWA (`InstallAppItem.tsx`) trong `MorePage.tsx` phục vụ nhiều nền tảng (có riêng pop-up hướng dẫn cho iOS). Tắt đăng ký service worker ở môi trường `mock`.

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
_Phần 18:_
1. Tổng quan với dữ liệu gốc: Tổng 28, Còn sống 0, Đã mất 28, Trên cây 0.
2. Admin thêm một người vào cây, quay lại Tổng quan: Trên cây 1, Số đời 1.
3. Có tài khoản chờ duyệt: thẻ Chờ duyệt của Admin hiện đúng số, bấm vào mở Quản trị > Tài khoản.
4. Kiểm tra ở khổ 375px và 1280px, số không bị nhảy độ rộng.

_Phần 19:_
1. `npm run build && npm run preview`, mở Chrome: có biểu tượng cài đặt, cài được.
2. Tắt mạng (DevTools Offline): hiện banner offline, các trang đã xem vẫn mở được.
3. Build lại có thay đổi: toast "Có bản mới" hiện ra.

---

### Đợt 20–21 — Đề xuất sự kiện và Thông báo FE ✅ 2026-09-25
IDEA §6.6, §9 · DECISIONS #65, #71, #72, #77
**Phần 20 — Đề xuất sự kiện FE**
- [x] Hợp đồng:
  - `POST /api/proposals` (`targetType` chỉ có `EVENT`, `action` CREATE|UPDATE|DELETE, `targetId`, `payload`);
  - `GET /api/proposals/mine`;
  - cho Admin: `GET /api/proposals?status=PENDING`, `GET /api/proposals/count`, `POST /api/proposals/{id}/approve` (có thể gửi kèm payload đã chỉnh), `POST /api/proposals/{id}/reject` (kèm `note`).
- [x] Handler giả lập:
  - tính diff, lưu `baseUpdatedAt`;
  - khi duyệt thì áp dụng vào store sự kiện;
  - báo `conflict` nếu sự kiện đã bị sửa sau `baseUpdatedAt`.
- [x] Thêm `mode: 'direct' | 'proposal'` cho form sự kiện. User thấy "Đề xuất sự kiện" (thêm mới) và "Đề xuất sửa/xóa" trên từng sự kiện. Không cần liên kết "Tôi là ai".
- [x] Trang **"Đề xuất của tôi"**: hiện trạng thái và lý do bị từ chối.
- [x] Quản trị > **Đề xuất**:
  - hàng đợi, và badge trên menu;
  - trang chi tiết có diff 2 cột, sửa payload, Duyệt, Từ chối kèm lý do;
  - banner cảnh báo khi `conflict`.
  - Tổng quan lấy `pendingProposals` là số thật.

**Phần 21 — Thông báo FE**
- [x] Hợp đồng:
  - `GET /api/notifications` (phân trang), `GET /api/notifications/unread-count`, `POST /api/notifications/{id}/read`, `POST /api/notifications/read-all`;
  - `GET/PUT /api/notifications/preferences`;
  - `GET /api/push/public-key`, `POST/DELETE /api/push/subscribe`, `POST /api/push/test`.
- [x] Handler giả lập: hộp thư rỗng (không tạo thông báo giả), tùy chọn lưu vào store, các endpoint push trả 503 "Cần kết nối máy chủ".
- [x] Chuông trên Header và BottomNav, có badge số chưa đọc (refetch khi cửa sổ được focus lại). Trang hộp thư có "Đánh dấu đã đọc hết", bấm vào thông báo thì đi tới `link`.
- [x] Trang Cài đặt thông báo:
  - công tắc cho 3 loại, các mốc nhắc, giờ nhận;
  - trạng thái "Thiết bị này: đã/chưa nhận thông báo";
  - nút "Bật thông báo" (xin quyền rồi subscribe) và nút "Gửi thử".
- [x] Service worker: sự kiện `push` thì hiện notification, `notificationclick` thì mở hoặc focus app tại `link`.
- [x] Hướng dẫn ở lần đăng nhập đầu, tùy thiết bị:
  - Android và máy tính: bấm "Cho phép".
  - iOS dưới 16.4: báo không hỗ trợ.
  - iOS từ 16.4 mà chưa cài app: hướng dẫn "Thêm vào MH chính" trước.

**✅ Đã làm:** _(Đã hoàn thành theo checklist)_
- Cập nhật OpenAPI, thêm routes & schemas cho proposals và notifications. Đã gen API.
- Tạo mock handlers cho proposals và notifications, lưu vào local storage store. Push notification trả về 503.
- Bổ sung chức năng Đề xuất vào Lịch: cập nhật components EventFormDialog, CalendarPage, UpcomingTab, MonthTab, DaySheet.
- Xây dựng MyProposalsPage, AdminProposalsPage.
- Xây dựng NotificationDropdown, InboxPage, SettingsPage và push logic. Cập nhật routes.tsx, Header.tsx, MorePage.tsx, AdminLayout.tsx.

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
_Phần 20:_
1. User (chưa liên kết cũng được) đề xuất sự kiện "Họp họ đầu năm" ngày 10/1 âm. Admin duyệt: sự kiện hiện trên lịch, User thấy trạng thái "Đã duyệt".
2. User đề xuất đổi địa điểm của sự kiện đó. Admin từ chối kèm lý do: User thấy lý do.
3. Admin sửa sự kiện trong lúc một đề xuất sửa đang chờ: mở đề xuất đó thấy banner xung đột.

_Phần 21:_
1. Chuông hiện 0. Hộp thư có trạng thái rỗng.
2. Tắt "Sinh nhật", đổi giờ nhận thành 20h, F5: vẫn giữ nguyên.
3. Bấm "Bật thông báo" ở chế độ giả lập: xin quyền được, nhưng subscribe báo "Cần kết nối máy chủ".
4. Mô phỏng thiết bị iPhone iOS 16.4 chưa cài app: hướng dẫn đúng.

---

### Đợt 22 — Đính kèm và trang Xuất dữ liệu FE ⬜
IDEA §6.7, §6.9 · DECISIONS #67, #72, #83
- [ ] Hợp đồng:
  - mở rộng sign/confirm cho `kind=DOCUMENT` (có `title`, `memberId|null`);
  - `GET /api/members/{id}/attachments`, `GET /api/attachments/common`, `DELETE /api/attachments/{id}`;
  - `GET /api/attachments/{id}/download` (trả URL có chữ ký, hết hạn sau thời gian ngắn);
  - `GET /api/files/quota`;
  - báo cáo (chuyển từ Đợt 25): `GET /api/reports/members.xlsx`, `GET /api/reports/events.xlsx?year=`, `GET /api/reports/members.pdf`, `GET /api/reports/memorials.pdf?lunarYear=`.
- [ ] Handler giả lập: danh sách rỗng, quota 0 / 1 GB, upload, tải về và 4 báo cáo đều trả 503 "Cần kết nối máy chủ".
- [ ] Tab **"Tệp đính kèm"** trên hồ sơ: lưới ảnh thu nhỏ và danh sách tài liệu.
  - Admin upload bằng kéo thả hoặc chọn file, có thanh tiến độ.
  - Báo lỗi ngay khi sai định dạng hoặc quá 10 MB.
- [ ] Xem trước: ảnh mở bằng lightbox, PDF mở ở tab mới, docx/xlsx thì tải về. Admin có nút xóa kèm xác nhận.
- [ ] Trang **"Tài liệu chung"** (menu Thêm).
- [ ] Thanh quota "x MB / 1 GB" dạng meter (`role="meter"` hoặc `<meter>`, không chỉ dựa vào màu), có kèm chữ (hiện cho Admin).
- [ ] Trang **"Xuất dữ liệu"** (menu Thêm, chuyển từ Đợt 25): 4 nút tải (chọn năm hoặc năm âm), có trạng thái đang tải. Ở chế độ giả lập thì báo cần máy chủ.

**✅ Đã làm:**
- **Phần 26:** xóa module `family` (code và `FamilyApiTest`), `FamilyRole`, claim `familyId`/`familyRole`, `ROLE_MANAGER`, `app.family.*` và `FRONTEND_BASE_URL`. `CurrentUser`, `UserAccount`, `UserConsent`, `AuditLog`, `AuditLogWriter.write(...)` (bỏ tham số `familyId`), `MeResponse`, `AuthFacade` (chỉ còn `find`, `accessOf`, `revokeSessions`) không còn dấu vết dòng họ. `V5__drop_family.sql`. `openapi.yaml`: bỏ 3 trường deprecated của `MeResponse`, đã chạy `gen:api`. Springdoc: thêm `@Tag`, `@Operation`, `@ApiResponse` cho auth, me, calendar, admin/accounts; `OpenApiConfig` khai báo `ProblemDetail` và 6 response lỗi dùng chung, `common/web/ApiRefs`.
- **Phần 27:** `V6__member.sql` (bảng `member`, index `search_name`, FK + UNIQUE cho `user_account.member_id`, `ON DELETE SET NULL`), `V7__seed_members.sql` sinh bằng `shared/fixtures/seed/to-sql.mjs` (28 người, cách chạy trong README). Module `member`: `MemberController` (5 endpoint theo hợp đồng), `MemberService`, `MemberInputParser` (kiểm tra, chuẩn hóa, đổi ngày mất âm/dương qua `CalendarFacade`), `MemberMapper`, entity `Member`, `MemberFacade`, `MemberDeletionGuard`, `MemberDeletedEvent`. Ghi audit log khi tạo, sửa, xóa.
- Test cũ sửa cho khớp (không viết test mới): `/api/family` thành `/api/members`, bỏ điều kiện `family_id`, `ModularityTests` bỏ module `family`, `AuditLogWriterTest` bỏ tham số `familyId`.

**Việc nên làm thêm / ghi cho đợt sau:**
- ⚠️ `POST /api/auth/change-password` (ghi ở Đợt 25b) **chưa làm**: nằm ngoài checklist Đợt 26–27, chưa có handler BE nên form đổi mật khẩu chỉ chạy được sau khi làm.
- Thêm cột `death_lunar_year` vào `member` (IDEA §4 thiếu, hợp đồng và dữ liệu ban đầu cần); đã bổ sung vào IDEA §4. `biography` dùng `VARCHAR(5000)` thay `TEXT` để Hibernate `validate` khớp.
- Snapshot "đã xóa" ở audit log có dạng `{member, relations, attachments}` (khớp `DeletedMemberSnapshot`). Hai mảng sau đang rỗng: **Đợt 28** hiện thực `MemberSnapshotContributor` với `section() = "relations"` và **Đợt 30** với `"attachments"`. Cả hai cũng lắng nghe `MemberDeletedEvent` (phát đồng bộ, ngay trước khi xóa dòng `member`, để dọn bảng có FK trước).
- Đợt 29: hiện thực `MemberDeletionGuard` (409 `MEMBER_ON_TREE`) và điền `generation`, `onTree` trong `MemberMapper`. Hiện `GET /api/members` coi cây là rỗng: `onTree=true` hoặc `generation=N` trả danh sách trống, `sort=generation` xếp theo tên.
- Audit log của tạo/sửa **không** chứa `phone`, `email` (dữ liệu cá nhân, audit không bao giờ xóa); chỉ snapshot khi xóa có đầy đủ theo IDEA §6.1.
- `MemberMapper` viết tay thay MapStruct vì phần lớn trường được gom nhóm (ngày sinh, ngày mất dương/âm) và SĐT/email chỉ đưa ra theo quyền.
- Tài liệu springdoc của `logout`, `verify-reset-otp`, `reset-password` ghi 200 cho khớp hợp đồng hiện có dù thực tế trả 204. Test hợp đồng (so `/v3/api-docs` với `openapi.yaml`, DECISIONS #70) chưa viết theo #84.
- Chưa chạy compile/test (theo #84): bạn chạy `.\mvnw.cmd compile` để bắt lỗi biên dịch.

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Hồ sơ bất kỳ > Tệp đính kèm: có trạng thái rỗng. User không thấy nút tải lên.
2. Admin kéo thả file `.exe`: bị báo sai định dạng ngay. Kéo file PDF 11 MB: bị báo quá kích thước.
3. Kéo file PDF hợp lệ: báo "Cần kết nối máy chủ".
4. Thanh quota hiện "0 MB / 1 GB" và đọc được bằng trình đọc màn hình.
5. Thêm > Xuất dữ liệu: bấm từng nút tải, đều báo "Cần kết nối máy chủ", giao diện không treo.

---

### Đợt 23 — Quản trị FE: hàng đợi, đã xóa, cấu hình ⬜
IDEA §6.10 · DECISIONS #55, #62
- [ ] Hợp đồng:
  - `GET/PUT /api/admin/settings` (`policyVersion`, `aiQuotaUser`, `aiQuotaAdmin`, `uploadMaxMb`, `totalQuotaMb`);
  - `GET /api/admin/deleted-members` và `GET /api/admin/deleted-members/{auditId}`.
- [ ] Handler giả lập: cấu hình lưu vào store; danh sách đã xóa lấy từ các snapshot mà thao tác xóa ở Đợt 12 đã ghi.
- [ ] Trang **Quản trị** tổng: các thẻ dẫn tới Tài khoản, Yêu cầu liên kết, Đề xuất, Thành viên đã xóa, Cấu hình. Mỗi thẻ có badge số đang chờ.
- [ ] **Thành viên đã xóa:** danh sách (ai xóa, lúc nào), bấm vào xem snapshot gồm thông tin, các dòng người thân liên quan và danh sách tệp.
- [ ] **Cấu hình:** form RHF + Zod. Khi đổi phiên bản chính sách thì cảnh báo rằng mọi người sẽ phải đồng ý lại.
- [ ] Rà cả khu Quản trị: guard route, ẩn menu với User, không có đường nào tới trang Admin từ giao diện của User.

**✅ Đã làm:** _(điền khi xong)_

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Admin xóa một thành viên thử (không có trên cây), rồi mở Quản trị > Thành viên đã xóa: thấy snapshot.
2. Đổi lượt AI của User thành 20: lưu được.
3. User gõ thẳng URL của từng trang quản trị: đều bị chặn.

---

### Đợt 24 — Trợ lý AI FE ⬜
IDEA §10 · DECISIONS #72, #73, #77
- [ ] Hợp đồng:
  - `POST /api/ai/chat` trả `text/event-stream`, gồm các event `token`, `draft`, `done`, `error`;
  - `GET /api/ai/quota`, `GET /api/ai/messages`;
  - `POST /api/ai/drafts/{id}/submit` (User) và `POST /api/ai/drafts/{id}/apply` (Admin).
- [ ] Handler giả lập: chat trả 503 "Cần kết nối máy chủ", quota trả 15 hoặc 30 theo vai trò, lịch sử rỗng.
- [ ] Trang **"Trợ lý"** (menu Thêm và sidebar):
  - luồng chat, các chip gợi ý câu hỏi;
  - ô nhập dính ở đáy, trên điện thoại không bị bàn phím che;
  - ở chế độ giả lập hiện banner "Cần kết nối máy chủ".
- [ ] Đọc SSE bằng `fetch` + `ReadableStream`: gắn Bearer, gặp 401 thì refresh rồi thử lại, chữ hiện dần, có nút Dừng. Render markdown **an toàn** (không có HTML thô, link chỉ nhận http/https).
- [ ] Thẻ xem trước draft: có diff, nút "Gửi đề xuất" (User) hoặc "Áp dụng" (Admin). Sau khi bấm thì thẻ chuyển sang trạng thái đã xử lý.
- [ ] Hiện "Còn N câu hôm nay". Hết lượt thì khóa ô nhập và ghi giờ reset (0h giờ Việt Nam).

**✅ Đã làm:** _(điền khi xong)_

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Mở Trợ lý ở khổ 375px: ô nhập nằm ở đáy, có chip gợi ý, có banner cần máy chủ.
2. User thấy "Còn 15 câu hôm nay", Admin thấy 30.
3. Gửi câu hỏi: báo lỗi thân thiện, không treo giao diện.

---

### Đợt 25 — In cây khổ lớn ✅ 2026-09-26
IDEA §8 · DECISIONS #34, #72, #83
> Hợp đồng 4 báo cáo và trang "Xuất dữ liệu" đã chuyển sang Đợt 22 (DECISIONS #83). Đợt này chỉ còn In cây.
- [x] **"In cây"** (từ trang Cây), chạy được đầy đủ ở chế độ giả lập vì tính hoàn toàn ở máy:
  - chọn gốc, khổ A3 hoặc A2, dọc hoặc ngang, có hoặc không có ảnh;
  - dùng lại `layoutTree` và render sang SVG vector (nhúng font Be Vietnam Pro);
  - xuất PDF (cây quá lớn thì chia trang theo khổ, có dấu cắt ghép) và PNG khoảng 300 dpi;
  - có cột "Đời" và tiêu đề. ✅ 2026-09-26
- [x] Chạy trong Web Worker hoặc chia nhỏ công việc để không treo giao diện với 500 ô. ✅ 2026-09-26

**✅ Đã làm:** Nút "In cây" ở thanh công cụ trang Cây mở hộp thoại chọn gốc, khổ A3/A2, dọc/ngang, có/không ảnh, PDF/PNG; tính hoàn toàn ở máy nên chạy được ở chế độ giả lập, không đổi hợp đồng API. Dựng lại bằng `layoutTree` (mọi đời, không thu gọn) thành SVG vector có tiêu đề, cột "Đời", ô/đường nối theo token màu. PDF: jsPDF + svg2pdf.js, nhúng font Be Vietnam Pro TTF, cây lớn chia trang theo khổ (tỉ lệ tối thiểu 0,14 mm/unit) kèm dấu cắt ở bốn góc và "Trang k/n · hàng · cột". PNG: cả tờ ở 300 dpi, quá ~16 triệu điểm ảnh thì tự hạ dpi (hộp thoại báo dpi thực, cảnh báo nếu < 150). Không dùng Worker (canvas/SVG cần DOM): chia lô 60 mục và nhường luồng chính, có nút Dừng và tiến độ.
File chính: `features/tree/print/{geometry,fonts,photos,scene,exportPdf,exportPng,runPrint,async}.ts`, `features/tree/components/PrintTreeDialog.tsx`, sửa `TreeToolbar.tsx`, `TreePage.tsx`, `strings.ts`; thêm phụ thuộc `jspdf`, `svg2pdf.js`, `@expo-google-fonts/be-vietnam-pro` (chỉ lấy file TTF, tải khi bấm "Tạo file").
Việc nên làm thêm: (1) dấu ✝ và số thứ tự hôn nhân vẽ bằng nét/số vì Be Vietnam Pro không có glyph ✝ ⚭; (2) ở Đợt 19 nên loại các chunk jspdf/html2canvas khỏi precache của service worker (`globIgnores`) để cài offline không nặng.

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Dựng một cây thử vài đời, bấm In cây, chọn A3 ngang: file PDF mở ra với chữ có dấu đúng và nét vector (phóng to không vỡ).
2. Chọn PNG: ảnh rõ khi in.

---

# GIAI ĐOẠN B — BACKEND

> Mỗi đợt BE làm đúng những endpoint mà `shared/api/openapi.yaml` đã có, khớp tên trường, mã lỗi và phân quyền.
> Hành vi phải giống handler giả lập. Chỗ nào giả lập sai so với IDEA/DECISIONS thì sửa theo IDEA/DECISIONS và ghi vào ✅ Đã làm.

### Đợt 25b — Giao diện bổ sung (ngoài kế hoạch, theo yêu cầu 2026-09-26) ✅ 2026-09-26
**✅ Đã làm:**
- Header gọn: quay lại + tiêu đề; phải: nút sáng/tối, chuông, avatar mở menu (Hồ sơ cá nhân, Cài đặt, Đăng xuất). Bỏ breadcrumb và ô tìm kiếm chưa hoạt động. Sửa chuông trên điện thoại trỏ nhầm `/notifications` thành `/thong-bao`.
- Dark mode (sáng/tối/theo máy) và cỡ chữ (vừa/lớn/rất lớn): `hooks/useTheme.ts`, token `:root.dark` trong `index.css`, script chống nháy trong `index.html`. DECISIONS #36 và DESIGN.md đã đổi.
- Trang mới `/ho-so` (thông tin tài khoản, liên kết "Tôi là ai", đổi mật khẩu, đăng xuất) và `/cai-dat` (giao diện, cỡ chữ, lối tắt thông báo và chính sách), ở `features/account/`.
- Menu "Lịch" đổi nhãn thành "Sự kiện" (giữ đường dẫn `/lich`). Dashboard ghi rõ dương · âm, "4 ngày trước" không còn dấu trừ (cả trang Sự kiện).
- Quản trị → Tài khoản đổi tên hiển thị thành "Quản lý người dùng".
**⚠️ Ghi cho BE:** thêm `POST /api/auth/change-password` (đã có trong `openapi.yaml`, chưa có handler: đăng nhập/`/me` chạy BE thật nên form đổi mật khẩu chỉ chạy được sau khi BE làm). Làm cùng Đợt 26–27 hoặc đợt riêng.

### Đợt 26–27 — Gỡ dòng họ BE, Thành viên BE + seed 28 người ✅ 2026-09-27
IDEA §4, §6.1, Phụ lục A · DECISIONS #54, #57, #58, #62, #63, #66, #68, #70
**Phần 26 — Gỡ dòng họ BE**
- [x] Xóa module `family`: code, test, `FamilyFacade` và mọi chỗ gọi tới nó. Bỏ claim `familyId` và `familyRole`, bỏ `ROLE_MANAGER` trong `SecurityConfig`, bỏ `app.family.*`. `CurrentUser` không còn `familyId`. ✅ 2026-09-27
- [x] `V5__drop_family.sql`: ✅ 2026-09-27
  - bỏ FK rồi xóa bảng `family_invitation` và `family`;
  - bỏ các cột `user_account.family_id`, `family_role`, `hide_maternal_line`;
  - bỏ `user_consent.family_id`;
  - bỏ `audit_log.family_id` cùng index của nó.
  - Entity phải khớp (`ddl-auto: validate`).
- [x] Sửa annotation springdoc của auth, me, calendar, admin/accounts cho khớp hợp đồng. ✅ 2026-09-27

**Phần 27 — Thành viên BE + seed 28 người**
- [x] `V6__member.sql`: bảng `member` theo IDEA §4, có index `search_name`. Thêm FK và UNIQUE cho `user_account.member_id`. ✅ 2026-09-27
- [x] `V7__seed_members.sql` **sinh bằng script** `shared/fixtures/seed/to-sql.mjs` từ `members.json` (cách chạy ghi trong README), không sửa tay. ✅ 2026-09-27
- [x] CRUD theo hợp đồng (ở đợt này chỉ Admin ghi, quyền chủ hồ sơ tự sửa làm ở Đợt 28): ✅ 2026-09-27
  - `search_name` do Service chuẩn hóa;
  - ngày mất nhập theo một lịch thì tự điền lịch còn lại qua `CalendarFacade`, trừ khi không có năm;
  - các trường về cái chết chỉ hợp lệ khi đã mất.
- [x] `GET /api/members` và `GET /api/members/{id}`: tìm không dấu, lọc, sắp xếp, phân trang. Riêng lọc `generation` và `onTree` để lại cho Đợt 29. SĐT và email chỉ trả cho Admin và chính chủ. ✅ 2026-09-27
- [x] Xóa: ✅ 2026-09-27
  - hỏi các bean `MemberDeletionGuard` (Đợt 29 thêm guard của cây);
  - ghi snapshot vào audit log;
  - phát `MemberDeletedEvent` trong transaction để các đợt sau tự dọn người thân, liên kết, tệp.
- [x] Viết `MemberFacade`. Ghi audit log khi tạo, sửa, xóa. ✅ 2026-09-27

**✅ Đã làm:** _(điền khi xong)_

**🔧 Setup thủ công cần làm:**
- Phần 26: Không có (DB dev chạy thêm V5 khi khởi động).
- Phần 27: Không có.

**🧪 Test thủ công (từng bước):**
_Phần 26:_
1. Chạy backend: Flyway áp dụng V5, app khởi động được.
2. Đăng nhập, giải mã access token: không còn `familyId` và `familyRole`.
3. Chạy frontend ở chế độ **thật** (không mock): đăng nhập, trang chờ duyệt và Quản trị > Tài khoản vẫn chạy.

_Phần 27:_
1. Chạy backend: bảng `member` có đúng 28 dòng.
2. Chạy frontend ở chế độ thật, vào Thành viên: có 28 người như ở chế độ giả lập.
3. Admin thêm, sửa, xóa một người: làm được. User không thấy các nút này, và gọi thẳng API thì nhận 403.

---

### Đợt 28 — Người thân, "Tôi là ai" và tự sửa hồ sơ BE ✅ 2026-09-27
IDEA §6.1, §6.2, §6.3 · DECISIONS #62, #75, #76, #79–#82
- [x] `V8__relative_link.sql`: `member_relative` (`UNIQUE(member_id, relative_member_id)`, CHECK không tự thêm, FK tới `member`) và `member_link_request`. ✅ 2026-09-27
- [x] API người thân theo hợp đồng. Chủ hồ sơ (`user.member_id` đọc từ DB) và Admin được ghi, mọi tài khoản đã duyệt được đọc. Ghi audit log. ✅ 2026-09-27
- [x] Quyền chủ hồ sơ cho `PUT /api/members/{id}` (#76): ✅ 2026-09-27
  - User chỉ sửa được hồ sơ của mình, sửa hồ sơ người khác thì 403;
  - nhóm "đã mất" đổi giá trị thì 403 `DEATH_FIELDS_ADMIN_ONLY`, giữ nguyên thì bỏ qua;
  - Admin sửa được mọi trường của mọi hồ sơ.
- [x] API yêu cầu liên kết theo hợp đồng: ✅ 2026-09-27
  - không liên kết được thành viên đã có tài khoản;
  - Admin duyệt thì gán `user.member_id` (UNIQUE chống đua);
  - User tự hủy liên kết của mình (`DELETE /api/me/member-link`).
  - `/api/me` trả `memberId`.
- [x] Admin gán/hủy liên kết trực tiếp (#80): `PUT` và `DELETE /api/admin/accounts/{id}/member-link` theo hợp đồng. ✅ 2026-09-27
  - chỉ gán cho tài khoản ACTIVE + APPROVED (`INVALID_ACCOUNT_STATE`);
  - 409 `MEMBER_ALREADY_LINKED` / `ACCOUNT_ALREADY_LINKED` khi một bên đã có liên kết;
  - yêu cầu "Đây là tôi" đang chờ của tài khoản đó chuyển sang hủy;
  - `GET /api/admin/accounts` trả thêm thành viên đang liên kết;
  - phát event để Đợt 34 gửi thông báo cho người được gán; ghi audit log.
- [x] Chép email (#81): khi liên kết có hiệu lực (duyệt yêu cầu hoặc Admin gán), `member.email` đang trống thì lấy email của tài khoản, trong cùng transaction. Không đụng họ tên, ảnh, SĐT. Không có đường nào đổi `user_account.email` theo hồ sơ. ✅ 2026-09-27
- [x] Khóa, từ chối tài khoản không gỡ `member_id` (#82). ✅ 2026-09-27
- [x] Listener `MemberDeletedEvent`: xóa các dòng người thân ở cả hai phía, hủy các yêu cầu đang chờ, gỡ `user.member_id`. ✅ 2026-09-27

**✅ Đã làm:**
- `V8__relative_link.sql` (`member_relative`, `member_link_request`); API người thân (`RelativeService`, `MemberRelativeController`) và yêu cầu liên kết + tự hủy (`MemberLinkService`, `LinkRequestController`) trong module member; `MemberService.update` cho chủ hồ sơ (403 `FORBIDDEN` / `DEATH_FIELDS_ADMIN_ONLY`).
- Module auth: `PUT`/`DELETE /api/admin/accounts/{id}/member-link` (`AdminAccountService`, `AdminAccountController`), `AccountAdminResponse.member`, luật liên kết dùng chung `AccountLinking`, thêm hàm liên kết vào `AuthFacade`. Auth gọi ngược sang member qua cổng `auth/MemberDirectory` (member hiện thực bằng `MemberDirectoryAdapter`) để không phụ thuộc vòng.
- Chép email (`Member.fillEmailIfBlank`), `LinkDecidedEvent` (APPROVED/REJECTED/ASSIGNED) cho Đợt 34, `MemberDeletionCleanup` + `RelativesSnapshotContributor` cho xóa thành viên.
- Việc phát sinh / lưu ý:
  - `member_relative` dùng FK mặc định (RESTRICT) vì MySQL cấm CHECK trên cột có FK CASCADE; dọn khi xóa do listener. `member_link_request.member_id` cố ý không có FK để yêu cầu `CANCELLED` còn lại làm lịch sử (thành viên đã xóa hiện họ tên rỗng, giống giả lập).
  - Duyệt yêu cầu cũng đòi tài khoản ACTIVE + APPROVED (như Admin gán); Admin gán trực tiếp không ghi audit riêng cho việc chép email, chỉ ghi `memberId` vào audit của tài khoản.
  - Không đổi `openapi.yaml` (hợp đồng đã đủ từ Đợt 13), không cần `gen:api`. Chưa sửa test cũ nào (không có test nào dùng các lớp đã đổi).

**🔧 Setup thủ công cần làm:** Không có (DB dev tự chạy V8 khi khởi động).

**🧪 Test thủ công (từng bước):**
1. Frontend ở chế độ thật: lặp lại các bước 🧪 của Đợt 13, kết quả phải giống ở chế độ giả lập.
2. Xóa một thành viên đang có trong danh sách người thân của người khác: hồ sơ của người kia không còn dòng đó.
3. Admin gán một thành viên chưa có email cho một tài khoản đã duyệt: hồ sơ có email của tài khoản. Khóa tài khoản đó rồi mở khóa: liên kết vẫn còn. Sửa email trên hồ sơ: email đăng nhập của tài khoản không đổi.

---

### Đợt 29 — Cây BE ✅ 2026-09-27
IDEA §8 · DECISIONS #60–62
- [x] `V9__tree.sql`: `tree_node` (`member_id` NULL UNIQUE, FK tự tham chiếu), `tree_spouse` (`spouse_node_id` UNIQUE). ✅ 2026-09-27
- [x] `GET /api/tree`: tải toàn bộ bằng một truy vấn, dựng đồ thị trong bộ nhớ. Mục tiêu: 500 ô dưới 300 ms. ✅ 2026-09-27
- [x] Các thao tác ghi theo hợp đồng (thêm gốc, con, vợ/chồng, cha/mẹ, gỡ, điền, xóa ô trống, di chuyển, đổi thứ tự, đổi cặp): ✅ 2026-09-27
  - chỉ Admin được làm;
  - quy tắc giống hệt `utils/tree` (bản FE ở Đợt 14);
  - khóa các dòng liên quan (`SELECT … FOR UPDATE`) để hai Admin thao tác cùng lúc không làm hỏng cây;
  - ghi audit log.
- [x] `TreeDeletionGuard` (hiện thực `MemberDeletionGuard`): chặn xóa người đang có trên cây, trả 409 `MEMBER_ON_TREE`. ✅ 2026-09-27
- [x] Danh sách thành viên: lọc theo `generation` và `onTree` (đời tính theo cùng thuật toán). ✅ 2026-09-27

**✅ Đã làm:**
- `V9__tree.sql` (`tree_node`, `tree_spouse` với `spouse_node_id` là khóa chính) và entity/repository; `GET /api/tree` đọc hai bảng rồi dựng đồ thị trong bộ nhớ (thẻ thành viên lấy bằng một truy vấn `MemberFacade.findCards`).
- Mười một thao tác ghi theo hợp đồng ở `TreeController`/`TreeService`, chỉ Admin (đọc lại từ DB). Quy tắc là bản Java của `utils/tree`: `TreeIndex` (graph.ts), `TreeRules` + `TreeError` (rules.ts, cùng mã lỗi và thông báo), `detach` (delete.ts). Mỗi thao tác khóa **cả cây** bằng `SELECT … FOR UPDATE` theo thứ tự id rồi kiểm tra trên đồ thị vừa đọc dưới khóa; audit log (`TREE_NODE`) chỉ giữ những dòng đã đổi, trước và sau.
- `TreeDeletionGuard` (409 `MEMBER_ON_TREE`). Đảo phụ thuộc để `member` không phải gọi `tree`: `MemberTreePlacement` (ở `member`) do `TreePlacementService` hiện thực; `MemberService` dùng để lọc `generation`/`onTree`, sắp xếp theo đời và trả `generation`/`onTree` ở danh sách và hồ sơ.
- `MemberFacade` thêm `MemberCard`/`findCards` (giữ nguyên `OccurrenceMember`/`findAllForOccurrences` của Đợt 31 đã làm trước đó trong nhánh này).
- File chính: `apps/backend/src/main/java/vn/giapha/tree/**`, `member/MemberTreePlacement.java`, `member/MemberFacade.java`, `member/service/MemberService.java`, `db/migration/V9__tree.sql`.
- Khác handler giả lập: thiếu khóa `newParentNodeId` (move) hoặc `coParentNodeId` (co-parent) trong JSON trả 400 `MALFORMED_REQUEST` thay vì `VALIDATION_ERROR` theo trường (record Jackson không phân biệt thiếu với null nên dùng `@JsonProperty(required = true)`).
- Việc nên làm thêm: khóa cả cây thay vì chỉ các dòng liên quan là chủ ý (cây vài trăm ô, chỉ Admin ghi); nếu sau này cây lớn hoặc nhiều Admin ghi song song thì thu hẹp phạm vi khóa. Đợt 30 (Upload BE) chưa làm trong nhánh này nên `V10` còn trống; kiểm tra thứ tự Flyway khi làm tiếp (V9 cây đã có, V11 sự kiện của Đợt 31 đã có).

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Frontend ở chế độ thật: lặp lại các bước 🧪 của Đợt 15–16, kết quả phải giống ở chế độ giả lập.
2. Hai cửa sổ Admin cùng di chuyển hai nhánh chồng lên nhau: một cái thành công, cái kia báo lỗi rõ ràng, và cây không bị hỏng.

---

### Đợt 30 — Upload và đính kèm BE ✅ 2026-09-27
IDEA §6.7 · DECISIONS #62, #67
- [x] `V10__attachment.sql`: bảng `attachment` (`kind` AVATAR|DOCUMENT, `member_id` NULL nghĩa là tài liệu chung).
- [x] `POST /api/files/sign`: cấp chữ ký Cloudinary, folder `giapha/`, kiểm tra quota trước khi cấp.
- [x] `POST /api/files/confirm`: xác minh `public_id` bằng Cloudinary Admin API (định dạng, ≤ 10 MB, đúng folder) rồi lưu. AVATAR thì cập nhật `member.avatar_url` và xóa ảnh cũ.
- [x] Các API còn lại theo hợp đồng: danh sách tệp của thành viên, tài liệu chung, xóa (chỉ Admin, xóa luôn trên Cloudinary), link tải có chữ ký và hết hạn ngắn, quota.
- [x] Cloudinary đặt sau interface `FileStorage`, test dùng bản giả. Listener `MemberDeletedEvent` xóa tệp **sau khi commit**.
- [x] Quyền upload (#78): User đã liên kết chỉ được `sign`/`confirm` `kind=AVATAR` cho hồ sơ của mình (kiểm `memberId = user.member_id` ở cả hai bước, chỉ jpg/png/webp). `DOCUMENT`, tài liệu chung và xóa tệp chỉ Admin.

**✅ Đã làm:** Module `file` mới: `V10__attachment.sql`, entity `Attachment`/`FileFormat`, `AttachmentService` (sign, confirm, danh sách, tải, xóa, quota), `FileController` + `AttachmentController` khớp hợp đồng. Cloudinary gọi thẳng bằng HTTP (`CloudinaryFileStorage` sau interface `FileStorage`, không thêm SDK): ký SHA-1, đọc tệp bằng Admin API, `destroy`, link tải `authenticated` hết hạn 5 phút. Quyền upload kiểm từ DB qua `AuthFacade` ở cả sign và confirm. `MemberFileCleanup` vừa đóng góp `"attachments"` vào snapshot vừa xóa dòng khi `MemberDeletedEvent`, tệp trên Cloudinary xóa sau commit (`StorageCleaner`). Thêm `MemberFacade.changeAvatar`/`Member.changeAvatar`, cấu hình `app.file.*`.
- Quy ước: `public_id` do máy chủ sinh (`giapha/avatar/<memberId>-<uuid>`, `giapha/document/<uuid>[.ext]`). Ảnh (jpg/png/webp) công khai, dùng thẳng `url`; pdf/docx/xlsx là `raw` + `authenticated`, `url` trỏ về `/api/attachments/{id}/download`.
- Danh sách tệp của thành viên chỉ trả `DOCUMENT` (ảnh đại diện đã ở `avatarUrl`). Hết dung lượng: 400 `QUOTA_EXCEEDED`; chưa có khóa: 503 `STORAGE_NOT_CONFIGURED`. Chỉ bổ sung mô tả trong `openapi.yaml`, không đổi schema.
- Bản giả `FileStorage` cho test chưa viết (DECISIONS #84). File chính: `apps/backend/src/main/java/vn/giapha/file/`.
- Việc nên làm thêm: PDF đặt `raw` nên nếu Cloudinary chặn giao hàng tệp raw thì phải đổi sang `image`.

**🔧 Setup thủ công cần làm:** Tạo tài khoản Cloudinary, điền `CLOUDINARY_*` vào `apps/backend/.env`.

**🧪 Test thủ công (từng bước):**
1. Frontend ở chế độ thật: Admin tải ảnh đại diện cho một cụ, ảnh hiện ở hồ sơ và trên cây.
2. Tải một PDF vào Tài liệu chung: User mở xem được. Thanh quota tăng lên.
3. Xóa tệp: tệp biến mất cả trên Cloudinary.

---

### Đợt 31 — Sự kiện chung và lịch nhắc BE ✅ 2026-09-27
IDEA §6.5, §7 · DECISIONS #31, #65, #72
- [x] `V11__custom_event.sql`. CRUD `/api/events`: Admin ghi, mọi tài khoản đã duyệt đọc. Kiểm tra lịch, cờ nhuận, ngày/tháng hợp lệ. Ghi audit log. Viết `EventFacade`. ✅ 2026-09-27
- [x] `OccurrenceService.between(from, to, types)`: giỗ, sinh nhật và sự kiện chung theo IDEA §6.5 và §7. `eventKey` phải giống bản FE (dùng lại ở Đợt 35). ✅ 2026-09-27
- [x] `GET /api/calendar/upcoming`, `/month`, `/recent` theo hợp đồng. ✅ 2026-09-27

**✅ Đã làm:**
- Module `event` mới: entity/repository/dto/mapper/service/controller cho `CustomEvent` (`/api/events` CRUD, Admin ghi qua `EventService.requireAdmin`, audit log `TARGET_TYPE=EVENT`) và `EventFacade` (đọc, dùng cho Đợt 32-34).
- `OccurrenceRules` (thuần, cổng ở `OccurrenceService.between`) sinh giỗ/sinh nhật/sự kiện chung, cổng đúng `generate.ts`: quy tắc ghi đè/tháng nhuận/tháng thiếu qua `CalendarFacade`, `eventKey` cùng dạng `TYPE:id:yyyy-MM-dd`, cùng thứ tự sắp xếp (ngày → loại → tên tiếng Việt → eventKey).
- `GET /api/calendar/upcoming|month|recent` ở `CalendarOccurrenceController`, validate giống hợp đồng và handler giả lập (days ∈ {7,15,30,90,365}, type, sort, mode, leap, limit 1-50).
- Mở rộng `MemberFacade.findAllForOccurrences()` (dữ liệu sinh/mất/giỗ ghi đè, không SĐT/email) và `CalendarFacade.daysInMonth`/`firstDayOfMonth` (phục vụ lịch tháng âm) để module `event` dùng qua facade, không đụng entity/internal của module khác.
- File chính: `apps/backend/src/main/java/vn/giapha/event/**`, `apps/backend/src/main/java/vn/giapha/member/MemberFacade.java`, `apps/backend/src/main/java/vn/giapha/calendar/{CalendarFacade,service/CalendarService}.java`, `apps/backend/src/main/resources/db/migration/V11__custom_event.sql`.
- Việc nên làm thêm: Đợt 29 (Cây BE) và Đợt 30 (Upload BE) vẫn đang ⬜ trong bảng Tiến độ — nếu các migration đó cũng cần V9/V10, kiểm tra thứ tự merge để tránh trùng số Flyway với `V11` ở đây.

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Frontend ở chế độ thật: tab Sắp tới "Cả năm" ra đúng danh sách như ở chế độ giả lập (so vài dòng: Cụ Sửu 11/7, Bà Nhung 29/12).
2. Admin tạo, sửa, xóa sự kiện chung. User không làm được.

---

### Đợt 32 — Dashboard và quản trị BE ✅ 2026-09-27
IDEA §6.8, §6.10 · DECISIONS #55, #62
- [x] `GET /api/dashboard` theo hợp đồng. Số người trên cây và số đời lấy qua `TreeFacade`. Admin có thêm 3 số chờ duyệt (`pendingProposals` bằng 0 cho tới Đợt 33). ✅ 2026-09-27
- [x] `V12__system_setting.sql` (key-value), có cache Caffeine. `GET/PUT /api/admin/settings`. Các chỗ đang dùng giá trị cấu hình (phiên bản chính sách, giới hạn upload) chuyển sang đọc từ đây. ✅ 2026-09-27
- [x] `GET /api/admin/deleted-members` và `GET /api/admin/deleted-members/{auditId}` đọc snapshot từ `audit_log`. ✅ 2026-09-27
- [x] Ghi audit log cho mọi thao tác quản trị. ✅ 2026-09-27

**✅ Đã làm:**
- Hợp đồng: thêm `GET /api/dashboard` (`DashboardResponse`, tag `dashboard` mới), đã chạy `npm run gen:api`. `SystemSettings`/`DeletedMemberSnapshot*` đã có sẵn hợp đồng từ trước, giờ mới có backend.
- Module `admin` mới: `SystemSettingsService` (key-value + cache Caffeine, cũng là `DynamicSettings` cho module khác đọc), `DashboardService` (gộp số liệu qua `MemberFacade`, `TreeFacade` (mới), `EventFacade`, `AuthFacade`), `DeletedMemberQueryService` (đọc lại snapshot từ `audit_log` qua `AuditLogReader` mới ở module `common`).
- Đổi hướng phụ thuộc: thêm cổng `common.config.DynamicSettings` để `ConsentService` (phiên bản chính sách) và `AttachmentService` (giới hạn tệp) đọc cấu hình động từ module `admin` mà không phụ thuộc ngược; bỏ `AppProperties.Policy` và `AppProperties.File.maxFileSize/totalLimit` (tĩnh, cũ).
- Thêm `TreeFacade` (module tree, mới), `EventFacade.upcoming30/recent10`, `MemberFacade.stats/pendingLinkRequestCount`, `AuthFacade.pendingAccountCount` để `admin` gọi qua facade đúng quy tắc Modulith.
- Sửa 2 chỗ test cũ (`AuthApiTest`, `AccountApprovalApiTest`) đọc `props.policy().version()` đã bỏ — chỉ còn kiểm tra có ghi consent, không kiểm phiên bản cụ thể (DECISIONS #84).
- File chính: `apps/backend/src/main/java/vn/giapha/admin/**`, `common/config/DynamicSettings.java`, `common/audit/AuditLogReader.java`, `tree/TreeFacade.java`, `V12__system_setting.sql`, `shared/api/openapi.yaml`.
- Việc nên làm thêm: Đợt 33 đổi `pendingProposals` từ 0 sang số thật qua `ProposalFacade`; AI quota (`aiQuotaUser`/`aiQuotaAdmin`) đã lưu trong `system_setting` nhưng chưa có module AI để đọc (Đợt 36–37 nối vào `DynamicSettings`).

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Frontend ở chế độ thật: Tổng quan hiện Tổng 28 (cộng với số người đã thêm).
2. Admin đổi phiên bản chính sách: đăng nhập lại bằng User thì phải đồng ý lại.
3. Xóa một thành viên thử: Quản trị > Thành viên đã xóa có snapshot.

---

### Đợt 33–34 — Đề xuất sự kiện và Thông báo BE ✅ 2026-09-27
IDEA §6.6, §9 · DECISIONS #65, #77
**Phần 33 — Đề xuất sự kiện BE**
- [x] `V13__proposal.sql` (`target_type` chỉ có `EVENT`). ✅ 2026-09-27
- [x] `POST /api/proposals`: ✅ 2026-09-27
  - chỉ nhận `targetType=EVENT`, không cần liên kết;
  - server tự tính lưu `base_updated_at`;
  - validate payload bằng **cùng validator** với API sự kiện ghi trực tiếp.
- [x] Các API còn lại theo hợp đồng: `mine`, danh sách chờ, `count`, `approve` (nhận payload đã chỉnh), `reject`. ✅ 2026-09-27
  - Khi duyệt thì áp dụng qua `EventFacade` trong một transaction và ghi audit log.
  - Báo `conflict: true` khi `updated_at > base_updated_at`.
- [x] Phát `ProposalReviewed` (để Đợt 34 dùng). Dashboard lấy `pendingProposals` là số thật. ✅ 2026-09-27

**Phần 34 — Thông báo BE: hộp thư, tùy chọn**
- [x] `V14__notification.sql`: `notification` và `notification_pref` (giá trị mặc định tạo lười ở lần đọc đầu tiên). ✅ 2026-09-27
- [x] API hộp thư và tùy chọn theo hợp đồng. Mỗi người chỉ đọc được thông báo của chính mình. ✅ 2026-09-27
- [x] Listener tạo thông báo: ✅ 2026-09-27
  - tài khoản mới chờ duyệt → mọi Admin;
  - được duyệt → người đó;
  - kết quả liên kết → người yêu cầu;
  - Admin gán liên kết trực tiếp → người được gán (cùng loại với "kết quả liên kết", DECISIONS #80);
  - đề xuất mới → mọi Admin;
  - `ProposalReviewed` → người đề xuất.

  Đợt 8 cần phát event cho tài khoản chờ duyệt: nếu chưa có thì thêm ở đợt này. ✅ đã thêm (`AccountPendingEvent`, phát ở `AuthService`).

**✅ Đã làm:**
- Module `proposal` mới (entity/repository/service/controller/mapper/facade): `POST/GET /api/proposals`, `/mine`, `/count`, `/{id}/approve`, `/{id}/reject`. Duyệt áp dụng qua `EventFacade.create/update/delete` (cùng transaction, cùng audit log với API sự kiện trực tiếp); `conflict` tính lại mỗi lần đọc từ `custom_event.updated_at` hiện tại so với `base_updated_at`, không lưu. Validate payload bằng đúng Bean Validation của `CustomEventInput` **và** `EventInputParser` (thêm `EventFacade.validate/get/find/create/update/delete`, `EventService.validate/findOptional`).
- Module `notification` mới: hộp thư (`/api/notifications`, `/unread-count`, `/{id}/read`, `/read-all`) và tùy chọn (`/preferences`, tạo lười với mặc định `notifyEvents/Memorials/Proposals=true`, `remindDaysBefore=[30,7,3,1,0]`, `remindHour="07:00"` theo IDEA §9 mục 4). 3 listener (`AccountNotificationListener`, `LinkNotificationListener`, `ProposalNotificationListener`) nghe `AccountPendingEvent`/`AccountApprovedEvent` (mới, auth), `LinkDecidedEvent` (member, đã có từ Đợt 28) và `ProposalCreatedEvent`/`ProposalReviewedEvent` (mới, proposal); `notifyProposals=false` thì bỏ qua 2 loại thông báo về đề xuất.
- `AuthService`: phát `AccountPendingEvent` đúng lúc tài khoản chuyển `ACTIVE` lần đầu (xác thực OTP, Google tài khoản mới, hoặc Google liên kết tài khoản `PENDING` cũ) và vẫn `WAITING` sau khi kiểm tra Admin gốc; `AdminAccountService.approve()` phát `AccountApprovedEvent`. `AuthFacade` thêm `usableAdminIds()`.
- `DashboardService`: `pendingProposals` đổi từ 0 sang `ProposalFacade.pendingCount()` thật.
- Việc nên làm thêm:
  - IDEA §9 mục 5 còn nói "yêu cầu liên kết mới → mọi Admin", nhưng checklist Đợt 34 không liệt kê listener này nên **chưa làm** (không tự mở rộng phạm vi); thêm ở đợt sau nếu cần.
  - Roadmap ghi "server tự tính `diff`" nhưng `shared/api/openapi.yaml` (`Proposal`) không có trường `diff` — chỉ lưu `payload` và `baseUpdatedAt` đúng hợp đồng; FE tự so `payload` với sự kiện hiện tại để hiển thị khác biệt nếu cần.
  - Mặc định `remindHour` lớp giả lập FE đang là `"08:00"` (BE dùng `"07:00"` theo IDEA §9 mục 4) — lệch nhau, để Đợt 35 hoặc lúc nối BE thật (Đợt 39) đồng bộ lại.
  - Chưa có API `/api/push/*` (Đợt 35 làm riêng).

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
_Phần 33:_ Frontend ở chế độ thật, lặp lại các bước 🧪 (Phần 20) của Đợt 20–21, kết quả phải giống ở chế độ giả lập.

_Phần 34:_
1. Đăng ký user mới: Admin thấy chuông tăng thêm 1, bấm vào thì tới Quản trị > Tài khoản.
2. Admin duyệt user đó: user thấy thông báo "Tài khoản đã được duyệt".

---

### Đợt 35 — Web Push BE ✅ 2026-09-27
IDEA §9 · DECISIONS #46
- [x] `V15__push.sql`: `push_subscription` và `notification_dispatch` (UNIQUE trên 4 cột). ✅ 2026-09-27
- [x] `PushSender` (interface) và bản cài bằng `nl.martijndwars:web-push` + khóa VAPID. API push theo hợp đồng. ✅ 2026-09-27
- [x] `DigestJob` (`@Scheduled` mỗi giờ, zone +7): ✅ 2026-09-27
  - với tài khoản **đã duyệt** có `send_hour` bằng giờ hiện tại, lấy các lần xảy ra tại những mốc và loại đã bật, gộp thành một bản tin;
  - bản tin rỗng thì không gửi;
  - ghi `notification`, gửi push, và ghi `notification_dispatch` để chống gửi trùng.
- [x] Gặp 404/410 thì xóa subscription. Gửi thành công thì cập nhật `last_ok_at`. ✅ 2026-09-27

**✅ Đã làm:**
- `V15__push.sql`: bảng `push_subscription` (UNIQUE `endpoint`) và `notification_dispatch` (UNIQUE 4 cột `account_id, event_key, occurrence_date, days_before`).
- Module `notification`: entity/repository `PushSubscription`, `NotificationDispatch`; `PushSender` (interface) + `WebPushSender` (`nl.martijndwars:web-push`, đọc VAPID từ `AppProperties.Push`); `PushSubscriptionService` (subscribe/unsubscribe/gửi thử/gửi cho `DigestJob`, 503 `PUSH_NOT_CONFIGURED` khi chưa có khóa); `PushController` khớp `/api/push/*` trong hợp đồng có sẵn.
- `DigestJob` (`@Scheduled` mỗi giờ, zone `Asia/Ho_Chi_Minh`): so khớp `remindHour` từng tài khoản, gộp occurrence từ `EventFacade.upcoming30()` theo mốc `remindDaysBefore` và loại đã bật (`notifyMemorials`/`notifyEvents`), chống trùng bằng `notification_dispatch`, ghi `notification` (loại mới `REMINDER_DIGEST`) và gửi push. Thêm `NotificationType.REMINDER_DIGEST`.
- `AuthFacade.usableAccountIds()` (tài khoản ACTIVE + APPROVED) để `DigestJob` duyệt qua.
- File chính: `db/migration/V15__push.sql`, `notification/entity/{PushSubscription,NotificationDispatch}.java`, `notification/repository/{PushSubscriptionRepository,NotificationDispatchRepository}.java`, `notification/service/{PushSender,WebPushSender,PushSubscriptionService,DigestJob}.java`, `notification/controller/PushController.java`, `notification/dto/{PushSubscribeRequest,PushUnsubscribeRequest}.java`, `config/AppProperties.java`, `pom.xml`, `application.yml`.
- Việc nên làm thêm: chưa có endpoint/dev-hook để kích job bằng tay ngay lập tức — test thủ công phải chờ tới đầu giờ tiếp theo (xem 🧪 bên dưới); không đụng vào vì không nằm trong checklist đợt này.

**🔧 Setup thủ công cần làm:** Sinh khóa VAPID (`npx web-push generate-vapid-keys`), điền `VAPID_PUBLIC_KEY`/`VAPID_PRIVATE_KEY`/`VAPID_SUBJECT` vào `apps/backend/.env`.

**🧪 Test thủ công (từng bước):**
1. Frontend ở chế độ thật trên Chrome: bấm "Bật thông báo" rồi "Gửi thử", thông báo hiện ra trên máy.
2. Vào Cài đặt thông báo, đặt giờ nhận bằng giờ hiện tại (hoặc giờ kế tiếp), đợi tới phút 0 của giờ đó (job chạy đúng đầu mỗi giờ): nhận được một bản tin gộp trong hộp thư và trên thiết bị (nếu đã bật push). Muốn thấy ngay không cần chờ thì tạm sửa cron của `DigestJob` (`notification/service/DigestJob.java`) hoặc gọi trực tiếp bean trong debugger.

---

### Đợt 36–37 — AI BE: provider, tool, SSE, quota, soạn đề xuất, phạm vi ✅ 2026-09-27
IDEA §6.6, §10 · DECISIONS #47, #73, #77
**Phần 36 — AI BE: provider, tool, SSE, quota**
- [x] `V16__ai.sql`: `ai_usage` và `ai_message`. Mỗi user có một luồng chat, job dọn tin nhắn cũ hơn 30 ngày. ✅ 2026-09-27
- [x] `AiProvider` và `GeminiProvider` (`com.google.genai`, function calling). `FakeAiProvider` dùng cho profile dev và test. ✅ 2026-09-27
- [x] Các tool chỉ đọc (#73), gọi qua facade. DTO riêng cho AI **không có trường SĐT/email**. ✅ 2026-09-27
- [x] `POST /api/ai/chat` trả SSE (`token`/`done`/`error`), và ghi lại `ai_message`. ✅ 2026-09-27
  - Kiểm tra rồi tăng `ai_usage` (15 hoặc 30, đọc từ `system_setting`, reset lúc 0h giờ +7). ✅ 2026-09-27
  - Có rate limit bằng bucket4j. ✅ 2026-09-27
  - `GET /api/ai/quota` và `GET /api/ai/messages`. ✅ 2026-09-27
- [x] System prompt nêu vai trò và phạm vi (phần từ chối và gợi ý câu hỏi làm ở Đợt 37). ✅ 2026-09-27

**Phần 37 — AI BE: soạn đề xuất sự kiện, phạm vi**
- [x] Tool `draftProposal`: tạo `AiDraft` (lưu tạm, có TTL), **chỉ cho sự kiện chung**, gồm payload và diff tính theo cùng logic của module proposal. SSE gửi event `draft` kèm id. **Không ghi vào dữ liệu gia phả.** ✅ 2026-09-27
- [x] `POST /api/ai/drafts/{id}/submit`: User tạo proposal. `POST /api/ai/drafts/{id}/apply`: Admin tạo và duyệt proposal ngay, có ghi audit log. ✅ 2026-09-27
- [x] Người dùng nhờ sửa hồ sơ hoặc người thân: AI không soạn draft, chỉ hướng dẫn tự sửa trên trang hồ sơ (có trong system prompt và `FakeAiProvider`). ✅ 2026-09-27
- [x] Câu hỏi ngoài phạm vi: từ chối lịch sự và gợi ý 3 câu hỏi mẫu (có trong system prompt và `FakeAiProvider`). ✅ 2026-09-27

**✅ Đã làm:**
- BE: module `ai` mới (`entity/repository/dto/service/controller`) — `AiProvider`/`GeminiProvider` (`com.google.genai`, thêm dependency pom.xml)/`FakeAiProvider` (`@Profile`, quy tắc từ khóa tiếng Việt gọi cùng tool thật), `AiToolExecutor` (7 tool), `AiChatService` (SSE qua `SseEmitter`, chạy trên luồng ảo), `AiQuotaService` (`ai_usage`, reset theo ngày giờ VN, không cần job riêng), `AiDraftService` (submit/apply, TTL 24h).
- Thêm facade đọc cho AI: `MemberFacade.searchMembers/getInfo/getRelativeList`, `TreeFacade.getFamilyOf/getTreePath` (+ `TreeIndex`/`TreeService` mới), `ProposalFacade.create/approve`.
- **Việc nên làm thêm:** Gemini gọi `generateContent` không streaming rồi BE tự chia đoạn để phát SSE (Gemini Developer API dùng key không đảm bảo stream cùng lúc với function calling ở mọi phiên bản mô hình) — nếu sau này muốn stream thật từ Gemini thì cần xem lại khi SDK ổn định hơn. Đề xuất từ AI hiện không đánh dấu nguồn gốc `AI` trong hàng đợi Admin (giống hệt đề xuất gửi tay) — muốn phân biệt thì cần thêm cột và đổi FE Đợt 23 (ngoài phạm vi đợt này).

**🔧 Setup thủ công cần làm:**
- Phần 36: Điền `GEMINI_API_KEY` vào `apps/backend/.env` (dev/test dùng `FakeAiProvider`, không cần key; key chỉ cần khi chạy profile khác `dev`/`test`).
- Phần 37: Không có.

**🧪 Test thủ công (từng bước):**
_Phần 36:_
1. Frontend ở chế độ thật, hỏi "Giỗ Cụ Nguyễn Văn Sửu ngày nào?": chữ hiện dần, trả lời đúng 11/7 âm.
2. Hỏi SĐT của một người: AI không có dữ liệu này.
3. Hỏi đến khi hết lượt: ô nhập bị khóa.

_Phần 37:_
1. User nói "Thêm sự kiện họp họ ngày 10 tháng Giêng âm": có thẻ draft, bấm "Gửi đề xuất" thì Admin thấy đề xuất trong hàng đợi.
2. User nói "Sửa tiểu sử của tôi": AI hướng dẫn vào trang hồ sơ để tự sửa, không có thẻ draft.
3. Hỏi chuyện không liên quan: AI từ chối và gợi ý 3 câu.

---

### Đợt 38 — Export BE (Excel, PDF) ✅ 2026-10-09
IDEA §6.9 · DECISIONS #48, #66
- [x] `GET /api/reports/members.xlsx`: có header, cột ngày dạng date, dòng tiêu đề đông cứng, tự căn độ rộng cột. `GET /api/reports/events.xlsx?year=`. ✅ 2026-10-09
- [x] `GET /api/reports/members.pdf` và `GET /api/reports/memorials.pdf?lunarYear=` (nhóm theo tháng âm, kèm ngày dương tương ứng). Nhúng font Be Vietnam Pro, khổ A4, có số trang. ✅ 2026-10-09
- [x] Cột SĐT/email chỉ có khi người xuất là Admin. Tên file có ngày xuất. ✅ 2026-10-09

**✅ Đã làm:** Module `report` mới (controller, `ReportService`, `ReportExcel` bằng Apache POI, `ReportPdf` bằng OpenPDF); khớp 4 endpoint đã có trong `openapi.yaml`, không đổi hợp đồng. Thêm `poi-ooxml` 5.3.0, `openpdf` 2.0.3 vào `pom.xml` và font `fonts/BeVietnamPro-{Regular,Bold}.ttf` vào `src/main/resources`. Thêm `MemberFacade.findAllForReport(withContact)` (SĐT/email chỉ khi Admin, vai trò đọc từ DB), `EventFacade.occurrencesBetween` + `OccurrenceService.inRange`. Lịch giỗ lấy các lần giỗ trong năm âm, nhóm theo tháng âm (tháng nhuận đứng sau tháng thường cùng số), mỗi dòng kèm ngày dương. Excel tự đo độ rộng cột theo số ký tự (không dùng `autoSizeColumn` vì cần font AWT trên server). Tên file: `thanh-vien_YYYY-MM-DD.xlsx`, `su-kien-<năm>_...xlsx`, `thanh-vien_....pdf`, `lich-gio-am-<năm>_....pdf`.
- Việc nên làm thêm (Đợt 39): `ExportPage.tsx` đang đặt tên file từ URL (`link.download`), chưa lấy tên có ngày xuất từ header `Content-Disposition`; sửa khi nối BE thật.

**🔧 Setup thủ công cần làm:** Không có.

**🧪 Test thủ công (từng bước):**
1. Frontend ở chế độ thật, trang Xuất dữ liệu: tải đủ 4 file và mở được. Chữ tiếng Việt đúng.
2. Lịch giỗ PDF: tháng 12 âm có Bà Trần Thị Nhung và Nguyễn Văn Thông.

---

# GIAI ĐOẠN C — NỐI VÀ PHÁT HÀNH

### Đợt 39 — Nối FE với BE thật, gỡ lớp giả lập ✅ 2026-10-09
DECISIONS #70–72
- [x] Chuyển `services/client.ts` sang gọi backend thật cho mọi endpoint. Bạn chạy thử mọi màn hình (Admin, User đã liên kết, User chưa liên kết, tài khoản chờ duyệt) rồi báo chỗ lệch; AI sửa và ghi danh sách vào ✅ Đã làm. ✅ 2026-10-09
- [x] Công cụ **chuyển dữ liệu tạm**: script dev `apps/frontend/scripts/import-mock-data.ts`. ✅ 2026-10-09
  - Đọc file JSON đã tải ở mục "Dữ liệu tạm", rồi gọi API thật bằng token Admin để tạo lại: thành viên thêm mới hoặc đã sửa, người thân, cây, sự kiện.
  - Có chế độ chạy thử (dry-run) và báo cáo.
  - Không tạo trùng 28 người đã có sẵn trong seed (khớp theo id seed).
- [x] Gỡ `src/services/mock/`, script `dev:mock`, `VITE_API_MODE`, mục "Dữ liệu tạm" và các banner "Cần kết nối máy chủ". Giữ lại `shared/fixtures/seed/members.json` (nguồn của seed). ✅ 2026-10-09
- [x] Cập nhật `CLAUDE.md`, `.claude/rules/frontend.md`, `docs/STRUCTURE.md` và DECISIONS #71 (ghi "đã gỡ ở Đợt 39"). ✅ 2026-10-09

**✅ Đã làm:** `services/client.ts` chỉ còn gọi backend thật (bỏ nhánh giả lập, `skipMock`, `realRequest`). Gỡ `src/services/mock/` (kèm test của nó), `features/mockdata/`, `scripts/dev-mock.mjs`, `VITE_API_MODE`/`VITE_MOCK_AUTH` (env.d.ts, `.env.example`, `vite.config.ts`), mục "Dữ liệu tạm" ở `MorePage`, banner "Cần kết nối máy chủ" (Trợ lý, ảnh đại diện) và nhánh giả lập ở `sse.ts`. Giữ `shared/fixtures/seed/members.json`. Script chuyển dữ liệu: `apps/frontend/scripts/import-mock-data.ts` (chạy `npm run import:mock -- <file.json> [--dry-run]`, cần `ADMIN_TOKEN` hoặc `ADMIN_EMAIL` + `ADMIN_PASSWORD`, `API_BASE` mặc định `http://localhost:8080`): tạo thành viên mới, cập nhật người seed đã sửa (khớp theo id), người thân, sự kiện chung, rồi dựng lại cây (ô trống qua thành viên tạm, trả đúng thứ tự anh em, con đơn thân tạo trước vợ/chồng); chạy lại không tạo trùng; cuối in bảng báo cáo. Cập nhật `CLAUDE.md`, `AGENTS.md`, `.claude/rules/*`, skill `fe-feature`, `docs/STRUCTURE.md`, `shared/fixtures/seed/README.md`, `openapi.yaml` (bỏ chú thích giả lập, đã `gen:api`) và `DECISIONS.md` #71 (đã gỡ), #72 (hết hiệu lực).
- Nối nốt các màn hình chỉ là bản chờ của Đợt 22 để chạy được với BE thật: `FileUploadDropzone` (ký → tải lên Cloudinary → xác nhận), `AttachmentList` (mở URL tải có chữ ký), `ExportPage` (tải tệp và lấy tên có ngày xuất từ `Content-Disposition`, qua `api.download` mới ở `services/api.ts`).
- Gỡ luôn bản xem thử một file `npm run build:share` (`vite.config.share.ts`, thư mục `share/`) vì nó chạy hoàn toàn bằng lớp giả lập.
- Việc nên làm thêm: bạn chạy thử mọi màn hình với 4 loại tài khoản và báo chỗ lệch để sửa tiếp trong phiên này. Script chưa chạy thử trên dữ liệu thật; nếu cây có nhiều vợ/chồng hoặc ô trống, kiểm tra kỹ kết quả sau khi chạy thật.

**🔧 Setup thủ công cần làm:** Nếu đã nhập dữ liệu thật ở chế độ giả lập: vào Thêm > Dữ liệu tạm > "Tải dữ liệu tạm (JSON)" **trước khi** cập nhật lên bản của đợt này.

**🧪 Test thủ công (từng bước):**
1. Chạy script chuyển dữ liệu ở chế độ dry-run, rồi chạy thật: cây và danh sách người thân đã dựng ở chế độ giả lập hiện ra y hệt ở chế độ thật.
2. `npm run build`: không còn mã mock nào.
3. Đi hết các màn hình bằng 4 loại tài khoản: không có lỗi console.

---

### Đợt 41 — Deploy production ✅ 2026-10-09
IDEA §11 · DECISIONS #41–42, #87

> **Chốt 2026-10-09 (thay Oracle ARM/DuckDNS/Object Storage):** VPS Việt Nam Ubuntu **x86_64 (amd64), 4 GB RAM**, IP `103.77.243.142`; tên miền **`giapha.click`** + `www` (www chuyển về gốc). Build image ở GitHub Actions → GHCR, server chỉ `pull`. HTTPS bằng certbot trong compose. Backup lưu trên ổ VPS (`/opt/giapha/backup`, giữ 30 ngày), người dùng tự tải về. Có SMTP, Cloudinary, Gemini; **chưa có Google OAuth** (để trống, nút Google ẩn). Giữ `docker-compose.yml` gốc của Cuong cho chạy local; bản prod nằm ở `infra/`.
> **Lỗi đã thấy ở bộ file hiện có (phải sửa):** compose mặc định profile `dev` (OTP không gửi mail, Swagger mở, không forward-headers); không có HTTPS mà cookie refresh `Secure`; `DEPLOYMENT.md` lộ `MAIL_PASSWORD` thật (xóa, người dùng đổi mật khẩu); Dockerfile FE không truyền `VITE_GOOGLE_CLIENT_ID` (build arg); compose có mặc định yếu cho `JWT_SECRET`/mật khẩu DB (prod phải bắt buộc `${VAR:?}`); nginx thiếu header bảo mật và chưa tắt buffering cho SSE `/api/ai/chat`.

- [x] `apps/backend/Dockerfile` (multi-stage, JRE 21, `linux/amd64`, không chạy bằng root — đã có, rà lại). `infra/nginx/Dockerfile` build frontend (nhận build arg `VITE_GOOGLE_CLIENT_ID`) rồi copy `dist` vào nginx. ✅ 2026-10-09
- [x] `infra/docker-compose.prod.yml`: nginx (80/443), app (`SPRING_PROFILES_ACTIVE=prod`), mysql (có volume, không mở cổng ra ngoài), certbot (tự gia hạn). Image lấy từ GHCR. Mỗi service có healthcheck (app dùng `/actuator/health`). Bí mật bắt buộc `${VAR:?}`. ✅ 2026-10-09
- [x] Cấu hình nginx `infra/nginx/`: ✅ 2026-10-09
  - chuyển HTTP sang HTTPS, `www` → gốc, `/api` proxy tới app, SPA fallback, `/.well-known/acme-challenge/` cho certbot;
  - gzip, cache dài cho asset có hash, `sw.js` không cache; `proxy_buffering off` cho `/api/ai/chat` (SSE);
  - header HSTS, CSP (cho phép Cloudinary, Google GIS), `X-Content-Type-Options`, `Referrer-Policy`.
  - Backend đặt `forward-headers-strategy` để IP của consent và rate limit là IP thật (đã có ở `application-prod.yml`).
- [x] `infra/backup/backup.sh`: `mysqldump` qua `docker exec`, gzip, lưu `/opt/giapha/backup`, xóa bản cũ hơn 30 ngày. Có mẫu dòng cron và lệnh `scp` tải về. ✅ 2026-10-09
- [x] `.github/workflows/deploy.yml`: chạy bằng `workflow_dispatch` hoặc tag `v*`. Build buildx amd64, đẩy GHCR, SSH vào server chạy `docker compose pull && up -d`. ✅ 2026-10-09
- [x] `infra/README.md` (runbook): lần deploy đầu (DNS 2 bản ghi A, cài Docker, `.env` prod, lấy chứng chỉ lần đầu, đặt `ROOT_ADMIN_EMAIL`, seed 28 người tự chạy qua Flyway), gia hạn chứng chỉ, khôi phục từ backup. `DEPLOYMENT.md` gốc: xóa mật khẩu lộ, trỏ sang `infra/README.md`. ✅ 2026-10-09

**✅ Đã làm:** Bộ deploy prod ở `infra/`: `docker-compose.prod.yml` (nginx 80/443, app profile `prod`, mysql không mở cổng, certbot gia hạn mỗi 12 giờ; healthcheck mọi service, bí mật bắt buộc `${VAR:?}`, giới hạn RAM), `nginx/` (Dockerfile build FE nhận build arg `VITE_GOOGLE_CLIENT_ID`, `default.conf` HTTP→HTTPS, www→gốc, ACME, SSE không buffer, cache, gzip; `security-headers.conf` HSTS + CSP cho Cloudinary/Google; `40-certs.sh` tạo chứng chỉ tạm để lần đầu nginx lên được), `backup/backup.sh`, `.env.example`, `README.md` (runbook). `.github/workflows/deploy.yml` build amd64 → GHCR → SSH `pull && up -d`.
Sửa bộ file cũ: `DEPLOYMENT.md` xóa mật khẩu SMTP lộ và trỏ sang `infra/README.md`; `apps/frontend/Dockerfile` + `docker-compose.yml` truyền `VITE_GOOGLE_CLIENT_ID`; `apps/frontend/nginx.conf` tắt buffering `/api/ai/chat`; `apps/backend/Dockerfile` dùng `exec java` (tắt êm); `application-prod.yml` tắt health check mail (SMTP chập chờn không làm app "unhealthy").
**Việc nên làm thêm:** CSP chưa thử với trình duyệt thật, nếu console báo chặn thì thêm nguồn vào `security-headers.conf`. Chưa có Google OAuth và khóa VAPID (để trống, nút Google ẩn, Web Push không gửi) — có thì điền `.env` + biến GitHub `VITE_GOOGLE_CLIENT_ID` rồi deploy lại.

**🔧 Setup thủ công cần làm:** Commit/push phần Đợt 38–39 trước. DNS A `@` và `www` → `103.77.243.142`. Đổi mật khẩu SMTP đã lộ. Cài Docker trên VPS, mở cổng 22/80/443. Secrets GitHub (SSH host/user/key, GHCR). File `.env` prod trên server.

**🧪 Test thủ công (từng bước):**
1. Mở `https://giapha.click` (và `www`): có HTTPS, cài được PWA.
2. Đăng ký bằng `ROOT_ADMIN_EMAIL`: nhận OTP qua email, thành Admin ngay. Danh sách có 28 thành viên. Để quá 15 phút vẫn còn đăng nhập (cookie refresh hoạt động).
3. Trợ lý AI trả lời chữ chạy dần (SSE không bị buffer); tải ảnh đại diện lên Cloudinary được.
4. Chạy `backup.sh` bằng tay: có file `.sql.gz` trong `/opt/giapha/backup`.

---

# GIAI ĐOẠN D — BỔ SUNG SAU PHÁT HÀNH

### Đợt 42 — Xem công khai không cần đăng nhập, tìm kiếm sự kiện, deploy lại ✅ 2026-10-10
IDEA §2 (vai trò, duyệt tài khoản) · DECISIONS #56, #87 · `.claude/rules/security.md` · FE đọc `docs/DESIGN.md`

> **Chốt 2026-10-10 (theo yêu cầu người dùng, ghi thành DECISIONS #88, thắng #56 ở phần đọc):**
> - **Khách** (chưa đăng nhập) và **tài khoản chưa duyệt** được **xem chỉ-đọc**: Trang chủ, Thành viên (danh sách, chi tiết, người thân), Cây gia phả, Sự kiện (lịch giỗ/sinh nhật/sự kiện chung) và **Đổi lịch âm – dương** (`them/doi-lich`, thêm 2026-10-10 theo yêu cầu). Thấy **giống User đã duyệt**: SĐT/email thành viên vẫn ẩn (chỉ Admin/chính chủ).
> - Vẫn bắt đăng nhập **và** đã duyệt: Trợ lý AI, Xuất dữ liệu, tệp đính kèm (tài liệu chung, đính kèm hồ sơ), Thông báo/Web Push, Đề xuất, "Tôi là ai", Hồ sơ cá nhân, Quản trị và **mọi thao tác ghi**.
> - **Chặn công cụ tìm kiếm** lập chỉ mục (robots.txt + `X-Robots-Tag: noindex`): ai có link mới xem được.
> - **Tìm kiếm ở trang Sự kiện** (chỉ FE, không đổi API): ô tìm theo tên trên tab "Sắp tới", lọc cả 3 loại; có từ khóa thì tự lấy `days=365`. Lọc theo **ngày/tháng âm** của giỗ (bỏ trống ngày = cả tháng).

**Backend**
- [x] `config/SecurityConfig.java`: `permitAll` cho **GET** `/api/members`, `/api/members/{id}`, `/api/members/{id}/relatives`, `/api/tree/**`, `/api/events/**`, `/api/calendar/**` (gồm `convert`, `lunar-month-info`), `/api/dashboard`. Không mở `/api/members/{id}/attachments`, `/api/attachments/**`, `/api/reports/**`, `/api/ai/**`, `/api/files/**`. Dùng danh sách đường dẫn tường minh, đường dẫn mới mặc định vẫn bắt đăng nhập. ✅ 2026-10-10
- [x] `common/security/ApprovalGateFilter.java`: tài khoản chưa duyệt gọi đúng các GET công khai trên thì cho qua (xem như khách); còn lại giữ 403 `ACCOUNT_NOT_APPROVED`. Dùng chung một hằng danh sách đường dẫn công khai với `SecurityConfig` (không chép hai nơi). ✅ 2026-10-10
- [x] Rà các service đọc `CurrentUser` ở các endpoint trên (member, relatives, tree, calendar, dashboard): không đăng nhập (principal `null`) hoặc chưa duyệt thì coi như **không phải Admin, không phải chính chủ** → ẩn SĐT/email, không lỗi NPE. Dashboard: phần riêng của tài khoản (số thông báo, đề xuất chờ, "Tôi là ai"…) trả rỗng/`null` cho khách. ✅ 2026-10-10
- [x] Ảnh đại diện: nếu URL Cloudinary cần chữ ký/đăng nhập thì khách vẫn xem được (cùng cách User đang xem). ✅ 2026-10-10
- [x] `openapi.yaml`: các endpoint công khai ghi rõ "Không cần đăng nhập" (bỏ `401`, đặt `security: []` hoặc thêm `{}`), mô tả dashboard cho khách; chạy `npm run gen:api`. ✅ 2026-10-10

**Frontend**
- [x] `pages/routes.tsx`: đưa `/` (Trang chủ), `cay`, `thanh-vien`, `thanh-vien/:id`, `lich` ra ngoài `RequireAuth`/`ApprovalGuard`, vẫn trong layout chính. Các trang khác giữ nguyên guard. Tài khoản chưa duyệt không còn bị ép về `cho-duyet` khi vào trang công khai (vào trang cần duyệt thì vẫn về `cho-duyet`). ✅ 2026-10-10
- [x] Layout khi là khách: header có nút **"Đăng nhập"** thay cho chuông/menu tài khoản; ẩn mục điều hướng tới trang cần đăng nhập (Trợ lý, Thêm > Xuất dữ liệu/Tài liệu chung/Tôi là ai…) hoặc bấm vào thì chuyển `dang-nhap?next=…`. Tài khoản chưa duyệt: banner nhỏ "Tài khoản đang chờ Admin duyệt". ✅ 2026-10-10
- [x] Ẩn mọi nút sửa/thêm/xóa, "Đề xuất sự kiện", đính kèm khi không có quyền (đã có `isAdmin`/chính chủ thì khách tự rơi vào nhánh ẩn — rà lại). ✅ 2026-10-10
- [x] `services/api.ts`/`client.ts` + context auth: lần nạp đầu gọi refresh thất bại thì ở trạng thái khách, **không** chuyển về trang đăng nhập; 401 ở trang công khai không làm văng trang. ✅ 2026-10-10
- [x] Trang Sự kiện, tab "Sắp tới" (`features/calendar/components/UpcomingTab.tsx`): ✅ 2026-10-10
  - Ô **tìm theo tên**: không phân biệt hoa/thường và dấu (`normalize('NFD')` bỏ dấu, `đ`→`d`), lọc theo `title`. Có từ khóa thì gọi `days=365` (bỏ qua bộ chọn khoảng ngày); xóa từ khóa thì về khoảng đang chọn.
  - Bộ lọc **ngày mất (âm lịch)**: chọn tháng âm (1–12) và ngày âm (1–30, tùy chọn); khi đặt thì chỉ giữ giỗ (`type = MEMORIAL`) có `lunar.month`/`lunar.day` khớp, trong 365 ngày tới. Kết hợp được với ô tên. Có nút "Xóa lọc".
  - Không có kết quả: "Không tìm thấy sự kiện phù hợp". Giữ từ khóa trên URL (`?q=`, `?thangAm=`, `?ngayAm=`) để chia sẻ link được.
  - Chuỗi UI để ở `features/calendar/strings.ts`.

**Không cho lập chỉ mục + deploy**
- [x] `apps/frontend/public/robots.txt`: `User-agent: *` / `Disallow: /`. `infra/nginx/security-headers.conf` (và `apps/frontend/nginx.conf` bản local): `add_header X-Robots-Tag "noindex, nofollow" always;`. ✅ 2026-10-10
- [x] Tài liệu: thêm DECISIONS **#88** (xem công khai, chặn index); sửa `.claude/rules/security.md` mục "Duyệt tài khoản", `CLAUDE.md` + `AGENTS.md` dòng "phải được Admin duyệt mới xem được dữ liệu", `IDEA.md` §2 thêm ghi chú trỏ #88. Chính sách bảo mật (`PolicyPage`) thêm 1 câu: thông tin gia phả (trừ SĐT/email) hiển thị công khai cho người có đường dẫn. ✅ 2026-10-10
- [x] `infra/README.md`: mục "Cập nhật phiên bản" — merge PR → `git tag v1.1.0 && git push origin v1.1.0` (hoặc chạy `deploy.yml` bằng tay) → kiểm tra sau deploy (mở tab ẩn danh xem được thành viên/cây/sự kiện; `/api/ai/quota`, `/api/reports/members.xlsx` trả 401; `curl -I https://giapha.click` có `X-Robots-Tag`). ✅ 2026-10-10

**✅ Đã làm:**
- **BE:** `common/security/PublicReadPaths.java` (mới) giữ danh sách 12 GET công khai tường minh (members, members/*, members/*/relatives, tree, events, events/*, calendar/convert|lunar-month-info|upcoming|month|recent, dashboard), dùng chung cho `SecurityConfig` (permitAll) và `ApprovalGateFilter` (bỏ cổng duyệt). `CurrentUser.idOrNull()`; `MemberService.get` và `DashboardService.get` nhận người gọi `null`/chưa duyệt/bị khóa thì không có SĐT, email, không có số chờ duyệt. Sửa chú thích springdoc của các controller liên quan. Ảnh đại diện là `upload` công khai của Cloudinary nên không cần đổi.
- **Hợp đồng:** `openapi.yaml` đánh dấu 12 operation `security: [{}, {bearerAuth: []}]`, bỏ 401/403, sửa mô tả; đã `npm run gen:api`.
- **FE:** `pages/routes.tsx` đưa `/`, `cay`, `thanh-vien`, `thanh-vien/:id`, `lich`, `them/doi-lich` vào khung chính ngoài `RequireAuth`; `SessionReady` (guards.tsx) chờ khôi phục phiên trước khi vẽ. Layout theo người xem: `navItemsFor` (mục cuối "Đăng nhập" hoặc "Tài khoản"), `Header` (nút Đăng nhập nhớ trang, chuông và menu chỉ khi đã duyệt), `AccessBanner` (chờ duyệt / không được duyệt), `PushPrompt` chỉ khi đã duyệt. `useMe` tắt khi là khách. Ẩn đính kèm ở hồ sơ, nút thêm/đề xuất sự kiện và nút thêm theo ngày khi chưa duyệt.
- **Tìm kiếm sự kiện:** `UpcomingTab` có ô tìm tên không dấu (`upcomingFilter.ts`, `?q=`), lọc tháng/ngày âm (`?thangAm=`, `?ngayAm=`), nút Xóa lọc, thông báo "Không tìm thấy sự kiện phù hợp"; chuỗi UI ở `calendar/strings.ts`.
- **Không lập chỉ mục:** `public/robots.txt`, `X-Robots-Tag` ở `infra/nginx/security-headers.conf` và `apps/frontend/nginx.conf`.
- **Tài liệu:** DECISIONS #88; `.claude/rules/{security,backend,frontend}.md`, `CLAUDE.md`, `AGENTS.md`, `IDEA.md` §2, `PolicyPage` (`policyContent.ts`), `infra/README.md` mục 3.
- **Test cũ đã xóa (theo #84, vì đổi hành vi):** BE `AccountApprovalApiTest` (5: waitingAccountCanOnlyUseAuthMeAndConsent, anonymousStillGets401NotForbidden, rejectedAccountIsBlockedAndSeesRejectedStatus, approvedAccountUsesApiAfterRefreshingItsToken, tokenWithoutApprovalClaimIsTreatedAsNotApproved), `AdminAccountApiTest` (2: approveLetsTheAccountIntoTheAppAfterRefresh, rejectRevokesSessionsAndAccountCanBeApprovedAgain), `CalendarApiTest` (1: requiresAuthentication); FE `guards.test.tsx` (3). Luồng duyệt/từ chối tài khoản hiện không còn test tự động, các test này dùng `/api/calendar/convert` làm endpoint thử nên cần viết lại với một GET không công khai.
- Chốt khi hỏi đáp 2026-10-10: tài khoản bị từ chối cũng xem được trang công khai (như khách); `them/doi-lich` mở công khai; khách thấy "Đăng nhập" thay cho "Thêm".

**Việc nên làm thêm (không làm trong đợt):** rate limit theo IP cho các GET công khai nếu thấy bị cào dữ liệu; tìm kiếm phía BE nếu số sự kiện vượt vài nghìn; lọc ngày âm chỉ nhìn 365 ngày tới nên năm âm nhuận có thể thiếu giỗ vừa qua ngày (cần BE nhận `days` lớn hơn nếu muốn đủ); viết lại test luồng duyệt tài khoản với endpoint không công khai; thêm lối vào "Đổi lịch âm – dương" cho khách (hiện chỉ vào bằng link).

**🔧 Setup thủ công cần làm:** Không có (không đổi `.env`, không có migration).

**🧪 Test thủ công (từng bước):**
1. Tab ẩn danh mở `https://giapha.click` (sau deploy) hoặc `http://localhost:5173`: thấy Trang chủ, Thành viên, chi tiết thành viên (không có SĐT/email), Cây, Sự kiện; không có nút sửa/thêm; header có nút "Đăng nhập".
2. Khách vào `/tro-ly`, `/them/xuat-du-lieu`, `/thong-bao`: chuyển sang đăng nhập, đăng nhập xong quay lại đúng trang.
3. `curl` không token: `GET /api/members` 200, `GET /api/ai/quota` 401, `GET /api/reports/members.xlsx` 401, `POST /api/events` 401.
4. Đăng ký tài khoản mới (chưa duyệt): xem được 4 trang công khai kèm banner chờ duyệt; vào Trợ lý thì về trang chờ duyệt.
5. Đăng nhập Admin: mọi thứ như cũ, vẫn thấy SĐT/email, sửa được.
6. Sự kiện > Sắp tới: gõ "suu" ra "Giỗ Cụ Nguyễn Văn Sửu"; chọn tháng âm + ngày âm của một người đã mất → chỉ ra giỗ người đó; xóa lọc về như cũ. Xem ở 375px và 1280px.
7. `curl -I https://giapha.click/` có `X-Robots-Tag: noindex, nofollow`; `/robots.txt` trả `Disallow: /`.

### Đợt 43 — Khách nhận Web Push không cần đăng nhập ✅ 2026-10-15
IDEA §9 · DECISIONS #46, #88, **#89** · `.claude/rules/security.md` · FE đọc `docs/DESIGN.md`

> **Chốt 2026-10-15 (DECISIONS #89):** khách và tài khoản chưa duyệt bật push trên thiết bị, nhận bản tin sự kiện, giỗ, sinh nhật (dữ liệu công khai). Tự chỉnh loại, số ngày nhắc trước, giờ nhận; mặc định `[30,15,7,3,1,0]`, 07:00. Nhận diện bằng `endpoint`. Đăng nhập thì subscription chuyển sang tài khoản; đăng xuất thì chuyển lại thành khách (không hủy push).

**✅ Đã làm:**
- **Hợp đồng:** `openapi.yaml` thêm `PUT/DELETE /api/push/guest`, `POST /api/push/guest/lookup`, `POST /api/push/release` (đăng xuất, cần token), schema `GuestPushPref`, `GuestPushRequest`; `GET /api/push/public-key` thành công khai; đã `npm run gen:api`.
- **BE:** Flyway `V17__push_guest.sql`; `PushSubscription` (account_id NULL + tùy chọn khách), `NotificationDispatch.subscription_id`; `PushSubscriptionService` (API khách, rate limit 30 lần/phút/IP, chỉ nhận endpoint https tới tên miền, `releaseToGuest`, xóa dispatch khi xóa subscription); `PushController`; `PublicPushPaths` dùng chung cho `SecurityConfig` và `ApprovalGateFilter`; `DigestJob` thêm lượt cho thiết bị khách (chỉ ghi dispatch khi thiết bị nhận được).
- **FE:** `features/notification/{push.ts,api.ts,hooks.ts,strings.ts}`, trang `pages/GuestPushPage.tsx` (route công khai `/thong-bao-thiet-bi`, đã duyệt thì chuyển sang `/thong-bao/cai-dat`), `PushPrompt` hiện cả cho khách (`mode`), `AuthProvider` đăng xuất gọi `releasePushToGuest`, `Header` có chuông dẫn tới trang cho người chưa duyệt.
- **Tài liệu:** `.claude/rules/{security,frontend}.md`, `CLAUDE.md`, `IDEA.md` §9 mục 7, `DECISIONS.md` #88, `policyContent.ts` (thêm 1 mục thiết bị nhận thông báo, không tăng `POLICY_VERSION`).
- **Việc nên làm thêm:** (1) `GET /api/push/public-key` phải mở công khai (checklist chỉ nêu 3 đường dẫn) vì khách cần khóa VAPID để đăng ký. (2) `syncPush` trước đây tự đăng ký lại push mỗi lần mở app dù người dùng vừa bấm Tắt; nay chỉ đồng bộ khi trình duyệt còn subscription. (3) Khách chưa có nút "Gửi thử". (4) `DigestJob` lưu lại subscription đã đọc nên nếu khách đổi tùy chọn đúng lúc đang gửi thì có thể bị ghi đè (hiếm). (5) Chưa tăng `POLICY_VERSION` vì tăng sẽ buộc mọi tài khoản đồng ý lại.

**Hợp đồng**
- [x] `openapi.yaml`: nhóm API khách `security: [{}]`, gửi kèm `endpoint`: `PUT /api/push/guest` (đăng ký hoặc cập nhật tùy chọn, body = subscription + tùy chọn), `POST /api/push/guest/lookup` (đọc tùy chọn theo `endpoint`, dùng POST để không đưa endpoint lên URL), `DELETE /api/push/guest` (hủy). Schema `GuestPushPref` (`notifyEvents`, `notifyMemorials`, `remindDaysBefore`, `remindHour`). Chạy `npm run gen:api`. ✅ 2026-10-15

**Backend**
- [x] Flyway V mới: `push_subscription.account_id` cho phép `NULL`; thêm `notify_events`, `notify_memorials`, `remind_days_before` (JSON), `remind_hour` (dùng cho khách, tài khoản bỏ qua). `notification_dispatch` thêm `subscription_id` (NULL cho tài khoản), sửa khóa chống trùng để khách tính theo subscription. Entity khớp SQL. ✅ 2026-10-15
- [x] `PushController`/`PushSubscriptionService`: 3 API khách ở trên. Kiểm tra `remindDaysBefore` (0–30, không trùng, tối đa 10 mốc), `remindHour` `HH:mm`. `endpoint` trùng với subscription đã gắn tài khoản thì không cho khách sửa (trả 404 như không có). ✅ 2026-10-15
- [x] Mở 3 đường dẫn trên trong `SecurityConfig` và cổng duyệt (`ApprovalGateFilter`), liệt kê tường minh; rate limit bucket4j theo IP. ✅ 2026-10-15
- [x] Đăng ký push khi đã đăng nhập (`subscribePush` hiện có): `endpoint` đang là khách thì gán sang tài khoản. Thêm API (cần đăng nhập) hoặc mở rộng `unsubscribePush`: lúc đăng xuất chuyển subscription của thiết bị về khách (`account_id = NULL`, tùy chọn khách về mặc định). ✅ 2026-10-15
- [x] `DigestJob`: thêm lượt cho subscription khách, nhóm theo `remind_hour`, lọc loại + mốc nhắc theo tùy chọn của subscription, nội dung qua `DigestFormatter` (không SĐT/email). Gửi 404/410 thì xóa subscription. ✅ 2026-10-15

**Frontend**
- [x] `features/notification/push.ts`: hàm bật/tắt push cho khách (đăng ký service worker, gọi API khách). `AuthProvider`: đăng xuất thì gọi chuyển về khách thay cho `disablePush`; đăng nhập thì đăng ký lại để gán sang tài khoản. ✅ 2026-10-15
- [x] Màn hình "Thông báo trên thiết bị này" cho khách (lối vào từ Trang chủ hoặc menu khách): nút Bật/Tắt, 2 công tắc (Ngày giỗ; Sự kiện và sinh nhật), chọn mốc nhắc (chip 30/15/7/3/1/0 ngày), chọn giờ. `PushPrompt` hiện cả cho khách. ✅ 2026-10-15
- [x] iPhone chưa cài PWA: hiện hướng dẫn "Thêm vào Màn hình chính". Trình duyệt chặn quyền: hướng dẫn mở lại trong cài đặt trình duyệt. Chuỗi UI ở `features/notification/strings.ts`. ✅ 2026-10-15

**Tài liệu**
- [x] `.claude/rules/security.md` (mục Duyệt tài khoản: thêm ngoại lệ push khách), `CLAUDE.md` + `AGENTS.md` nếu có dòng nói push bắt đăng nhập, `IDEA.md` §9 thêm ghi chú trỏ #89, `PolicyPage`: 1 câu về subscription của thiết bị (chỉ lưu endpoint, không gắn danh tính). ✅ 2026-10-15

**🔧 Setup thủ công cần làm:** Không đổi `.env` (dùng VAPID sẵn có). Có migration mới, chạy app là Flyway tự áp dụng.

**🧪 Test thủ công (từng bước):**
1. Tab ẩn danh (Chrome) mở trang, vào "Thông báo trên thiết bị này", bật push, cho phép quyền. Kiểm tra DB có dòng `push_subscription` với `account_id` NULL, mốc `[30,15,7,3,1,0]`.
2. Đổi giờ nhận sang vài phút tới, chọn mốc khớp một sự kiện sắp tới: đến giờ nhận được bản tin, không có SĐT/email.
3. Tắt loại "Ngày giỗ": lần gửi sau không còn giỗ. Tắt push: dòng subscription bị xóa.
4. Bật push khách rồi đăng nhập trên cùng trình duyệt: dòng subscription có `account_id` của tài khoản. Đăng xuất: về lại `NULL`, vẫn nhận bản tin khách.
5. `curl` không token gọi các API khách quá giới hạn: trả 429. `GET /api/notifications` không token vẫn 401.
6. Xem ở 375px và 1280px; iPhone Safari chưa cài PWA thấy hướng dẫn cài.

### Đợt 44 — Bài khấn: Admin soạn mẫu, người dùng điền thông tin cá nhân ✅ 2026-10-15
DECISIONS #88, **#90** · `.claude/rules/security.md` · FE đọc `docs/DESIGN.md`

> **Chốt 2026-10-15 (DECISIONS #90):** Admin thêm/sửa/xóa bài (văn bản thường, ô trống `{Tên ô}`). Ai cũng xem được. Mỗi bài điền thông tin riêng: tài khoản đã duyệt lưu server, khách và chưa duyệt lưu trên máy; đăng nhập thì hỏi chuyển lên. Tìm theo tên, sắp xếp A–Z/cũ nhất/mới nhất, chế độ đọc chữ to. Lối vào: menu "Thêm" và thẻ Trang chủ.

**Hợp đồng**
- [x] `openapi.yaml` nhóm `prayer`: `GET /api/prayers` (công khai; danh sách `id`, `title`, `createdAt`, `updatedAt`, không kèm nội dung), `GET /api/prayers/{id}` (công khai; kèm `content`), `POST /api/prayers`, `PUT`/`DELETE /api/prayers/{id}` (Admin). `GET`/`PUT /api/prayers/{id}/fill` (tài khoản đã duyệt; body/trả về `values`: map tên ô → giá trị). Schema `PrayerSummary`, `Prayer`, `PrayerRequest`, `PrayerFill`. Chạy `npm run gen:api`. ✅ 2026-10-15

**Backend** (module mới `vn.giapha.prayer`)
- [x] Flyway `V18__prayer.sql`: bảng `prayer` (`id`, `title` ≤ 200, `content` TEXT, `created_at`, `updated_at`); bảng `prayer_fill` (`account_id`, `prayer_id`, `values_json` JSON, `updated_at`, khóa chính `(account_id, prayer_id)`, FK `ON DELETE CASCADE` theo cả hai). Entity khớp SQL. ✅ 2026-10-15
- [x] CRUD bài khấn: chỉ Admin ghi (kiểm ở backend). Kiểm tra: tiêu đề bắt buộc, nội dung ≤ 20.000 ký tự, tối đa 30 ô `{…}`, tên ô 1–50 ký tự. Danh sách sắp theo tiêu đề. ✅ 2026-10-15
- [x] Fill: chỉ đọc/ghi của chính tài khoản đang gọi (`account_id` lấy từ token, không nhận từ body); Admin cũng không có API đọc fill của người khác. Mỗi giá trị ≤ 500 ký tự; bài không tồn tại trả 404. ✅ 2026-10-15
- [x] Thêm `GET /api/prayers`, `GET /api/prayers/{id}` vào `PublicReadPaths` (liệt kê tường minh). Fill vẫn bắt đăng nhập và duyệt. ✅ 2026-10-15

**Frontend** (`features/prayer/`)
- [x] Trang danh sách `/bai-khan` (công khai): ô tìm theo tên không dấu (dùng lại hàm bỏ dấu của trang Sự kiện), chọn sắp xếp A–Z (mặc định) / Cũ nhất / Mới nhất, giữ trên URL. Admin thấy nút "Thêm bài khấn". ✅ 2026-10-15
- [x] Trang chi tiết `/bai-khan/:id`: khối "Thông tin của bạn" gồm các ô lấy từ `{Tên ô}` trong bài (không trùng tên), bên dưới là bài khấn đã thay giá trị (ô trống hiện "........"). Nút Lưu. Nút "Đọc chữ to": toàn màn hình, chữ lớn, giữ màn hình sáng bằng Wake Lock nếu có. ✅ 2026-10-15
- [x] Lưu thông tin: tài khoản đã duyệt gọi API fill; khách và chưa duyệt lưu `localStorage` (một khóa, map `prayerId` → giá trị, đọc/ghi bọc try/catch). Bài đã bị xóa thì bỏ qua bản trên máy. ✅ 2026-10-15
- [x] Sau khi đăng nhập (tài khoản đã duyệt) mà máy còn thông tin đã điền: hộp thoại "Chuyển thông tin đã điền trên máy này vào tài khoản?". Đồng ý: `PUT` từng bài rồi xóa bản trên máy. Không: giữ nguyên, ghi nhớ để không hỏi lại tới khi bản trên máy đổi. ✅ 2026-10-15
- [x] Form Admin thêm/sửa (tiêu đề, nội dung dạng textarea, gợi ý cú pháp `{Tên ô}`, xem trước danh sách ô nhận được), xóa có xác nhận. ✅ 2026-10-15
- [x] Lối vào: mục "Bài khấn" trong menu "Thêm" và menu khách (`navItems.ts`), thẻ "Bài khấn" trên Trang chủ. Chuỗi UI ở `features/prayer/strings.ts`. ✅ 2026-10-15

**Tài liệu**
- [x] `.claude/rules/security.md` (thêm GET bài khấn vào danh sách công khai; fill chỉ chính chủ, không gửi AI), `CLAUDE.md` + `AGENTS.md` (một dòng ở Tổng quan, mục P trong bảng Tài liệu), `docs/STRUCTURE.md` (module `prayer`), `IDEA.md` thêm ghi chú trỏ #90, `PolicyPage`: 1 câu về thông tin bài khấn lưu theo tài khoản (không tăng `POLICY_VERSION`). ✅ 2026-10-15

**✅ Đã làm (2026-10-15):**
- Hợp đồng `prayers` (6 operation, 4 schema) + `npm run gen:api`. BE module `vn.giapha.prayer`: `V18__prayer.sql`, entity `Prayer`/`PrayerFill` (khóa ghép), `PrayerService` (Admin ghi, kiểm tối đa 30 ô, tên ô 1–50, giá trị ≤ 500; fill theo `account_id` của token), `PrayerController`, thêm 2 GET vào `PublicReadPaths`.
- FE `features/prayer/`: danh sách (tìm không dấu, sắp xếp A–Z/Cũ nhất/Mới nhất giữ trên URL), chi tiết (điền ô, lưu server hoặc `localStorage`, Đọc chữ to + Wake Lock), form Admin, hộp thoại chuyển thông tin sau đăng nhập (`FillTransferDialog` gắn ở `AppShell`), lối vào ở Thêm, Sidebar khách và thẻ Trang chủ.
- File chính: `shared/api/openapi.yaml`, `apps/backend/.../prayer/**`, `apps/frontend/src/features/prayer/**`, `pages/routes.tsx`, `layout/{navItems,Sidebar,AppShell}`. Tài liệu: security.md, CLAUDE.md, AGENTS.md, STRUCTURE.md, IDEA.md, `policyContent.ts` (không tăng `POLICY_VERSION`).
- Việc nên làm thêm: Sidebar và thanh dưới của tài khoản đã duyệt chưa có mục Bài khấn riêng (vào từ Thêm hoặc thẻ Trang chủ, đúng đặc tả). Ô của bài cũ bị Admin đổi tên vẫn giữ trong `values` (tối đa 30 khóa), chưa có dọn.
- Gặp hook chặn sửa `V18__prayer.sql` sau khi vừa tạo nên giữ cột `content` là `TEXT` đúng đặc tả (20.000 ký tự BMP ≤ 60 KB; chỉ vượt 64 KB nếu toàn emoji 4 byte).

**🔧 Setup thủ công cần làm:** Không đổi `.env`. Có migration mới, chạy app là Flyway tự áp dụng.

**🧪 Test thủ công (từng bước):**
1. Admin thêm bài "Văn khấn giao thừa ngoài trời" với `{Tín chủ}`, `{Ngụ tại}`: trang chi tiết hiện đúng 2 ô.
2. Tab ẩn danh (khách): xem được danh sách và bài, điền 2 ô, Lưu, tải lại trang vẫn còn. DevTools không có request ghi nào lên server.
3. Đăng nhập tài khoản đã duyệt trên cùng trình duyệt: hiện hộp thoại chuyển. Đồng ý: DB có dòng `prayer_fill`, `localStorage` hết dữ liệu. Mở máy khác đăng nhập vẫn thấy.
4. Tài khoản User khác mở cùng bài: ô trống, không thấy thông tin của người kia. `POST /api/prayers` bằng token User trả 403; gọi `/fill` không token trả 401.
5. Admin đổi tên ô `{Ngụ tại}` → `{Địa chỉ}`: ô "Tín chủ" vẫn giữ giá trị, ô "Địa chỉ" trống.
6. Tìm "giao thua" (không dấu) ra bài; đổi sắp xếp A–Z/Cũ nhất/Mới nhất. Bấm "Đọc chữ to" trên điện thoại: màn hình không tự tắt.
7. Xem ở 375px và 1280px.

### Đợt 45 — Trợ lý AI: nhiều đoạn chat ✅ 2026-10-15
DECISIONS #91, #92, **#94** · `.claude/rules/security.md` · FE đọc `docs/DESIGN.md`

> **Chốt 2026-10-15 (DECISIONS #94):** tài khoản đã duyệt có nhiều đoạn chat độc lập (ghim, đổi tên, xóa, tìm); tối đa 50, đủ thì tự xóa đoạn không ghim cũ nhất; bỏ hạn 30 ngày; khách giữ một phiên, nút "Đoạn chat mới" chỉ xóa phiên; thiết kế lại cả trang Trợ lý.

**Hợp đồng**
- [x] `openapi.yaml`: `GET /api/ai/conversations?q=`, `PATCH`/`DELETE /api/ai/conversations/{id}`; `GET /api/ai/messages` nhận `conversationId` (bắt buộc); `AiChatRequest.conversationId`; SSE event `conversation`; schema `AiConversation`, `AiConversationUpdate`. Chạy `npm run gen:api`. ✅ 2026-10-15

**Backend** (module `vn.giapha.ai`)
- [x] Flyway `V21__ai_conversation.sql`: bảng `ai_conversation`, cột `ai_message.conversation_id` (FK cascade), gom lịch sử cũ thành "Trò chuyện trước đây". Entity `AiConversation`, `AiMessage.conversationId`. ✅ 2026-10-15
- [x] `AiConversationService`: list/tìm, đổi tên/ghim, xóa, kiểm tra chủ đoạn, tạo đoạn (tiêu đề từ câu đầu, đủ 50 thì xóa đoạn không ghim cũ nhất, toàn ghim thì 409 `AI_CONVERSATION_LIMIT`). `AiChatService` nhận `conversationId`, ngữ cảnh chỉ lấy từ đoạn đó, phát SSE `conversation`. Gỡ `AiMessageCleanupJob`. ✅ 2026-10-15

**Frontend** (`features/ai/`)
- [x] `useAssistantChat` quản lý đoạn đang mở (`open(id|null)`, tải tin từ server); `sse.ts` gửi `conversationId`, nhận event `conversation`. ✅ 2026-10-15
- [x] `ConversationList` (nút "Đoạn chat mới", tìm có debounce, ghim, đổi tên, xóa có xác nhận): cột bên ≥1024px, ngăn kéo (bottom sheet) trên điện thoại; vào trang tự mở đoạn gần nhất. Khách chỉ có nút "Đoạn chat mới" xóa phiên. ✅ 2026-10-15
- [x] Làm lại trang Trợ lý: thanh tiêu đề đoạn, avatar Trợ lý ở tin nhắn, trạng thái đang tải. ✅ 2026-10-15

**✅ Đã làm (2026-10-15):**
- Hợp đồng + `gen:api`. BE: `V21__ai_conversation.sql`, `AiConversation`, `AiConversationRepository`, `AiConversationService`, `AiChatService`/`AiController` nhận đoạn chat; gỡ `AiMessageCleanupJob`.
- FE: `useAssistantChat`, `sse.ts`, `hooks.ts`, `api.ts`, `components/{ConversationList,RenameConversationDialog,ChatMessage}`, `pages/AssistantPage`, `strings.ts`.
- Việc nên làm thêm: đoạn trống do lỗi giữa chừng khi lưu tin (hiếm) có thể còn lại với tiêu đề câu đầu; chưa có phân trang danh sách (tối đa 50 nên không cần).

**🔧 Setup thủ công cần làm:** Không đổi `.env`. Có migration mới, chạy app là Flyway tự áp dụng (lịch sử cũ thành đoạn "Trò chuyện trước đây").

**🧪 Test thủ công (từng bước):**
1. Tài khoản đã duyệt có lịch sử cũ: mở Trợ lý thấy đoạn "Trò chuyện trước đây" tự mở, đủ tin cũ và bản nháp.
2. Bấm "Đoạn chat mới", hỏi "Sắp tới có ngày giỗ nào?": đoạn mới xuất hiện đầu danh sách, tiêu đề là câu hỏi. Hỏi tiếp trong đoạn mới: Trợ lý không nhắc nội dung đoạn cũ.
3. Ghim một đoạn: lên đầu danh sách, tải lại vẫn ghim. Đổi tên: tên mới hiện ở danh sách và thanh tiêu đề. Xóa: có hộp xác nhận, xóa đoạn đang mở thì về đoạn mới.
4. Ô tìm: gõ từ trong tiêu đề, và từ chỉ có trong nội dung tin (không dấu cũng ra).
5. Trong lúc Trợ lý đang trả lời: danh sách và nút "Đoạn chat mới" bị khóa; bấm Dừng thì mở lại.
6. Tạo đủ 50 đoạn rồi tạo thêm: đoạn không ghim cũ nhất bị xóa. Ghim cả 50 rồi tạo thêm: báo lỗi 409, không tính lượt.
7. Khách (ẩn danh): không thấy danh sách; "Đoạn chat mới" xóa cuộc trò chuyện hiện tại.
8. Xem ở 375px (ngăn kéo) và 1280px (cột bên).

---

# GIAI ĐOẠN E — LÀM LẠI GIAO DIỆN ƯU TIÊN ĐIỆN THOẠI

> **Chốt 2026-11-08 (DECISIONS #96).** Tham khảo bố cục 5 ảnh trong `image/` (không lấy nội dung bán hàng). Giữ navy và token cũ, thêm token mới; máy tính đổi theo token nhưng giữ bố cục.
> Mọi đợt: gọi skill `ui-ux-pro-max`, đọc `docs/DESIGN.md` (sau Đợt 46 đã có mục 9), không đổi API, không đổi logic hay quyền. Kiểm tay ở 375px, 1280px, sáng và tối, không cuộn ngang.

### Đợt 46 — Token, khung chung và Trang chủ ✅ 2026-11-08
DECISIONS #96 · `docs/DESIGN.md` · ảnh `image/`
- [x] **Token** (`src/index.css`, cả `:root.dark`): nền header xanh nhạt, nền thẻ chào chuyển màu nhạt, bóng thẻ mềm hơn. Cập nhật `docs/DESIGN.md` (bảng token, mục 3, 4, 6) và thêm **mục 9 "Mẫu điện thoại"** mô tả các thành phần dưới đây. ✅ 2026-11-08
- [x] **Header** (`layout/Header.tsx`): nền xanh nhạt. Ở `/` trên điện thoại là header thương hiệu (logo `favicon.svg` + "Tộc Phả", không khẩu hiệu); trang khác giữ quay lại + tên trang. Máy tính giữ bố cục. ✅ 2026-11-08
- [x] **Thanh dưới** (`layout/BottomNav.tsx`): bỏ tô kín; mục đang chọn icon + chữ màu primary, chữ 600, nền nhạt quanh icon. Giữ 5 mục, vùng chạm ≥ 44px, safe area. ✅ 2026-11-08
- [x] **Thành phần dùng chung** (`components/shared`), chỉ thêm khi ≥ 2 trang dùng: ✅ 2026-11-08
  - `SectionCard`: thẻ có tiêu đề mục (18px/700 primary) và link "Xem tất cả" tùy chọn bên phải.
  - `ListRow`: icon trái, nhãn + mô tả, chevron phải, cao ≥ 56px; nhóm nhiều dòng trong một thẻ, ngăn bằng đường kẻ.
  - `IconTile`: ô lối tắt (icon trong ô bo 12px nền secondary + nhãn 14px tối đa 2 dòng), dùng trong lưới 4 cột.
  - `StickyActions`: thanh nút dính ngay trên thanh dưới ở điện thoại (như nút "Đặt hàng" của mẫu), tĩnh ở máy tính.
- [x] **Trang chủ** (`DashboardPage`): thẻ chào không ảnh (lời chào theo tài khoản hoặc khách, sự kiện gần nhất, nút "Xem cây" và "Xem lịch") → thẻ "Lối tắt" lưới 4 cột `IconTile` (thay `QuickLinkTile`) → số liệu → Sắp tới / Mới diễn ra trong `SectionCard`. Giữ đúng dữ liệu và quyền hiện có. ✅ 2026-11-08

**✅ Đã làm:** Token mới `--color-header`, `--color-hero-from/-to`, `--shadow-card` mềm hơn (sáng + tối) trong `src/index.css`; `docs/DESIGN.md` cập nhật bảng token, mục 3, 4, 6, 8.1 và thêm mục 9. Header nền xanh nhạt, header thương hiệu ở `/` trên điện thoại (`h1` tên trang vẫn còn cho trình đọc màn hình); thanh dưới bỏ tô kín, viên thuốc nền secondary quanh icon.
Thêm `components/shared/{SectionCard,ListRow,IconTile,StickyActions}.tsx` (`ListRow.tsx` có kèm `ListGroup`). `DashboardPage`: thẻ chào chuyển màu (thay thẻ navy "Sự kiện sắp tới") → việc chờ Admin → Lối tắt 4 ô (Thành viên, Bài khấn, Trợ lý AI, Đổi lịch âm – dương; Cây và Sự kiện thành 2 nút ở thẻ chào) → số liệu → Sắp tới / Mới diễn ra trong `SectionCard` + `ListRow` có link "Xem tất cả" tới `/lich`. Bỏ `QuickLinkTile`, gọn `dashboard/strings.ts`.
Việc nên làm thêm: `StickyActions` chưa trang nào dùng (Đợt 47–48 dùng); `text-danger-fg` ở chấm đếm chuông và `ProposalsPage`/`MyProposalsPage` chưa có token tương ứng (đã có từ trước, không sửa ở đợt này).

---

### Đợt 47 — Thêm, Hồ sơ cá nhân, Cài đặt, Thành viên, Sự kiện ✅ 2026-11-08
DECISIONS #96 · `docs/DESIGN.md` mục 9
- [x] **Thêm** (`pages/MorePage.tsx`): thẻ tài khoản ở đầu trang (như tab Tài khoản của mẫu), các mục chia nhóm `ListRow` (Tiện ích · Gia đình · Quản trị (Admin) · Khác), giữ mục cài ứng dụng. ✅ 2026-11-08
- [x] **Hồ sơ cá nhân, Cài đặt** (`features/account`): nhóm thành thẻ `SectionCard`/`ListRow`. ✅ 2026-11-08
- [x] **Thành viên** (`MembersPage`): ô tìm + hàng chip lọc có icon, cuộn ngang trong thẻ (không làm trang cuộn ngang); điện thoại là lưới 2 cột thẻ thành viên (ảnh đại diện, tên tối đa 2 dòng, năm sinh – mất, badge); máy tính giữ bảng. ✅ 2026-11-08
- [x] **Hồ sơ thành viên** (`MemberDetailPage`): giữ thẻ navy, các khối dưới dùng `SectionCard`; nút Sửa/Xóa vào `StickyActions` ở điện thoại. ✅ 2026-11-08
- [x] **Sự kiện** (`CalendarPage`, `LunarConverterPage`): thanh lọc/chip giống Thành viên, danh sách và lịch tháng trong `SectionCard`. ✅ 2026-11-08

**✅ Đã làm:** **Thêm** (`pages/MorePage.tsx`, `auth/components/AccountCard.tsx`): thẻ tài khoản (ảnh, tên, email, badge vai trò, dòng "Hồ sơ cá nhân"), 4 nhóm `SectionCard` + `ListRow` (Tiện ích: Trợ lý, Bài khấn, Đổi lịch, Xuất dữ liệu · Gia đình: Tôi là ai, Đề xuất của tôi, Tài liệu chung · Quản trị (Admin) · Khác: cài ứng dụng, Cài đặt, Chính sách), Đăng xuất ở cuối; `InstallAppItem` thành `ListRow`. **Hồ sơ cá nhân, Cài đặt**: thẻ `SectionCard` có icon, lối tắt thành `ListRow`.
**Thành viên**: thêm `components/shared/FilterBar.tsx` (ô tìm + hàng chip cuộn ngang trong thẻ, một hàng từ md), chip có icon; điện thoại lưới 2 cột thẻ (`MemberList.tsx`), máy tính giữ bảng. **Hồ sơ thành viên**: Tiểu sử, Người thân, Trên cây, Tệp đính kèm dùng `SectionCard` (thêm prop `action`, `title` nhận ReactNode); Sửa/Xóa trong `StickyActions` ở điện thoại, đầu trang ở máy tính.
**Sự kiện**: tab Sắp tới dùng `FilterBar`, danh sách trong `SectionCard` (tiêu đề theo khoảng/kết quả tìm, dòng ngăn bằng đường kẻ); Lịch tháng trong `SectionCard` (tiêu đề tháng + nút trước/sau), `MonthGrid`/`WeekList` bỏ lớp thẻ ngoài; Đổi lịch trong `SectionCard`. `docs/DESIGN.md` mục 9 thêm `FilterBar`, `action`, mô tả Đợt 47.
Việc nên làm thêm: `EmptyState` vẫn là thẻ riêng nên trạng thái rỗng/lỗi của Sự kiện nằm ngoài `SectionCard`; hộp hướng dẫn cài iOS trong `InstallAppItem` là `div` nằm trong `ul` (có từ trước).

---

### Đợt 48 — Form, Cây, Bài khấn, Trợ lý, Thông báo và các trang trong Thêm ✅ 2026-11-08
DECISIONS #96 · `docs/DESIGN.md` mục 9
- [x] **Form** (`MemberFormPage`, form sự kiện, form hồ sơ, form bài khấn): chia nhóm trường thành `SectionCard`, nút Lưu/Hủy vào `StickyActions`. ✅ 2026-11-08
- [x] **Cây** (`TreePage`): thanh công cụ điện thoại gọn (nút tròn 44px nổi trên sơ đồ), không đổi thuật toán layout. ✅ 2026-11-08
- [x] **Bài khấn, Trợ lý AI, Thông báo** (`PrayersPage`, `PrayerDetailPage`, `AssistantPage`, `InboxPage`, cài đặt thông báo, `GuestPushPage`). ✅ 2026-11-08
- [x] **Trang trong Thêm:** Đề xuất của tôi, Tôi là ai, Tài liệu chung, Xuất dữ liệu. ✅ 2026-11-08

**✅ Đã làm:** **Form**: `MemberForm` (thêm/sửa hồ sơ) chia 5 `SectionCard` có icon, Lưu/Hủy trong `StickyActions`, bỏ lề thừa ở `MemberFormPage`. Form sự kiện và bài khấn (theo trả lời của người dùng) giữ bottom sheet, nút dính đáy sheet nhờ prop mới `StickyActions inSheet`, không bọc `SectionCard`.
**Cây**: thêm `tree/components/TreePhoneTools.tsx` (cột nút tròn 44px góc trên phải sơ đồ: Tổ tiên của tôi, Dọc/Ngang, Thêm người gốc (Admin), ⋯ "Tùy chọn hiển thị" mở sheet có Cỡ ô, Xem cây, Đặt lại các ô); `TreeToolbar` tách `SizeGroup`, ẩn hàng nút trên điện thoại. Không đổi layout.
**Bài khấn**: danh sách thành `SectionCard` + `ListRow`; chi tiết dùng `SectionCard` (nút Chế độ đọc ở `action`), Sửa/Xóa của Admin trong `StickyActions` ở điện thoại. **Trợ lý**: chỉ đổi tiêu đề đoạn chat sang 18px/700 primary (bố cục chat, ô soạn dính đáy đã đúng mẫu). **Thông báo**: hộp thư là `SectionCard` + `ListRow` (chưa đọc: chuông chấm, tiêu đề đậm); Cài đặt thông báo và `PushCard` dùng `SectionCard`, ô tick dùng `Checkbox` chung (vùng chạm 44px), Lưu trong `StickyActions`; `GuestPushPage` tương tự.
**Trang trong Thêm**: Đề xuất của tôi (`SectionCard` + `ListRow`, icon theo loại, `Badge` trạng thái), Tôi là ai (`Card` riêng → `SectionCard`, badge ở `action`), Tài liệu chung, Xuất dữ liệu (`SectionCard`, ô Năm thành `FormField` 44px, bỏ lề thừa). `docs/DESIGN.md` mục 9 thêm `inSheet` và mô tả Đợt 48.
Việc nên làm thêm: Composer của Trợ lý dính ở `4.75rem` (hơi cao hơn `StickyActions` 4.25rem + 1px); chuỗi UI của Thông báo, Đề xuất, Tài liệu chung, Xuất dữ liệu vẫn viết thẳng trong trang, chưa gom vào `strings.ts` (có từ trước).

---

### Đợt 49 — Quản trị và nhóm trang đăng nhập ✅ 2026-11-08
DECISIONS #96 · `docs/DESIGN.md` mục 9
- [x] **Quản trị** (`features/admin/pages`): trang vào Quản trị dạng lưới `IconTile`; Tài khoản, Yêu cầu liên kết, Đề xuất, Đã xóa là danh sách thẻ ở điện thoại (bảng ở máy tính), thao tác chính trong `StickyActions` hoặc menu của thẻ; Cấu hình dùng `SectionCard`. ✅ 2026-11-08
- [x] **Đăng nhập** (`PlainLayout`, Đăng nhập, Đăng ký, Xác thực OTP, Quên mật khẩu, Chờ duyệt, Không được duyệt, Chính sách bảo mật): header thương hiệu, form trong một thẻ, nút chính rộng toàn bộ. ✅ 2026-11-08
- [x] Rà lần cuối mọi trang ở 375px: không cuộn ngang, vùng chạm ≥ 44px, chữ nền ≥ 16px. ✅ 2026-11-08

**✅ Đã làm:** **Quản trị**: `/quan-tri` thành trang vào `AdminHomePage` (lưới `IconTile` 4 cột, chấm số việc chờ cho Tài khoản, Yêu cầu liên kết, Duyệt đề xuất; `IconTile` thêm prop `count`); `AdminLayout` ẩn hàng chip ở điện thoại và ở trang vào. Tài khoản, Yêu cầu liên kết: thao tác ở chân thẻ, nút chia đều bề ngang (điện thoại), bảng giữ nguyên ở máy tính. `ProposalsPage` viết lại: thẻ ở điện thoại, bảng ở máy tính (nội dung mở bằng `<details>` "Xem nội dung"), trạng thái dùng `Badge` (bỏ các lớp màu không có token như `text-danger-fg`), bỏ `h1` trùng header. `DeletedMembersPage`: `SectionCard` + `ListRow` ở điện thoại, bảng ở máy tính. `SettingsPage` (Cấu hình): 3 `SectionCard` có icon, Hủy/Lưu trong `StickyActions`, bỏ `h1` trùng.
**Đăng nhập**: thêm `components/shared/BrandHeader.tsx` (nền header, `favicon.svg` + "Tộc Phả"), dùng ở `PlainLayout`, `AuthLayout` (logo là link về Trang chủ, form trong một thẻ, tiêu đề 24px/700 primary) và `PolicyPage`; tiêu đề `ApprovalStatusCard` 20px/700 primary. Nút chính trong các form đã rộng toàn bộ (form là cột flex).
**Rà 375px** (đọc mã, chưa mở app): đổi `text-xs` → `text-sm` ở hộp chi tiết thành viên đã xóa, thả xuống thông báo, đính kèm, tải tệp, đồng hồ dung lượng. `docs/DESIGN.md` mục 9 thêm `BrandHeader`, `IconTile count` và mô tả Đợt 49.
Việc nên làm thêm: điện thoại vào thẳng `/quan-tri/...` từ link ngoài (không có lịch sử) thì không có nút quay lại về lưới, phải qua Thêm → Quản trị; `TreeToolbar` máy tính còn nút `min-h-9`; chuỗi UI của Đề xuất, Đã xóa, Cấu hình vẫn viết thẳng trong trang (có từ trước).

---

# GIAI ĐOẠN F — CÂY GIA PHẢ THEO MẪU (DECISIONS #100)

> Mẫu tham chiếu: `https://giapha.top/demo`. Thẻ dọc gọn (ảnh tròn trên cùng, tên 2 dòng, năm sinh-mất ở đáy),
> tô màu theo giới tính, đường hôn nhân đỏ nhạt (nét đứt khi vợ/chồng không kề nhau), nhãn "Đời N" dạng viên
> thuốc, MiniMap góc phải dưới, cụm nút zoom góc trái dưới, hộp "Cấu hình cây", nút "Xưng hô".
> **Giữ nguyên mọi tùy chọn sẵn có**: ngang/dọc, cỡ Nhỏ/Vừa/Lớn, kéo đổi cỡ từng ô, thu gọn nhánh, ô trống,
> in khổ lớn, kéo-thả chuyển nhánh.
>
> **Hai điểm đã chốt với người dùng:** (1) giới tính chưa điền thì ô dùng **màu trung tính**, không đoán theo
> tên đệm; (2) chữ trong ô cây là nhãn sơ đồ (15px tên, 13px năm) nên **không** áp mức tối thiểu 16px của chữ
> nền - ngoại lệ này ghi trong `docs/DESIGN.md` mục 6.

### Đợt 50 - Cây: thẻ dọc kiểu mẫu, màu theo giới tính, MiniMap, hộp Cấu hình cây ✅ 2026-11-16
IDEA §8 · DECISIONS #88, #96, #100 · `docs/DESIGN.md` mục 1, 6 · `shared/api/openapi.yaml`

- [x] **Token màu** (`docs/DESIGN.md` trước, rồi `apps/frontend/src/index.css`): `--color-tree-male/-bg`,
      `-female/-bg`, `-unknown/-bg`, `-gone/-bg`, `--color-tree-marriage`, đủ cả bản tối. 5 bảng màu
      (Cổ điển · Trung tính · Ấm áp · Rừng xanh · Hoàng gia) ghi đè 4 biến Nam/Nữ qua `[data-tree-palette]`.
      Cập nhật dòng "Nút thành viên trên cây" ở DESIGN mục 6. ✅ 2026-11-16
- [x] **Thẻ dọc kiểu mẫu** (`nodeSize.ts`, `components/MemberNode.tsx`, `cardStyle.ts`): ảnh tròn 44px trên
      cùng (chưa có ảnh thì chữ cái đầu, nền theo tông), tên 15px/600 căn giữa tối đa 2 dòng, năm sinh-mất
      13px sát đáy. Tông theo `cardTone`: Nam / Nữ / chưa rõ / **đã mất (xám, đè lên màu giới tính, ảnh
      `grayscale`)** / ô trống (viền đứt). Kiểu dọc thành **mặc định**; kiểu ngang giữ nguyên. ✅ 2026-11-16
- [x] **Đường nối** (`components/TreeEdge.tsx`): đường hôn nhân màu `--color-tree-marriage`, **nét đứt** khi
      cặp không kề nhau (`points.length > 2`); cha mẹ-con giữ `--color-tree-line`. Giữ nhãn thứ tự hôn nhân. ✅ 2026-11-16
- [x] **Nhãn "Đời N"** (`components/GenerationGutter.tsx`): viên thuốc nền `surface`, có viền và đổ bóng. ✅ 2026-11-16
- [x] **MiniMap và cụm điều khiển** (`components/TreeCanvas.tsx`): `MiniMap` của `@xyflow/react` ở góc phải
      dưới (**chỉ từ `md` trở lên**, màu ô theo tông), dời cụm phóng to / thu nhỏ / vừa khung nhìn sang góc
      trái dưới và thêm nút mở hộp Cấu hình cây. ✅ 2026-11-16
- [x] **Hộp "Cấu hình cây"** (`components/TreeConfigDialog.tsx` mới, `useTreeViewPrefs.ts`, `layout/`): 4 nhóm -
      *Hiển thị thành viên* (Tất cả · Chỉ Nam · Chỉ huyết thống, qua `LayoutOptions.filter`), *Hiển thị thông
      tin thẻ* (ảnh · danh hiệu · năm), *Màu sắc thẻ* (5 bảng), *Hình dạng thẻ* (Vuông · Vừa · Bo góc · Tròn).
      Lưu chung khóa `tocpha.tree.view`. "Chỉ Nam" **giữ** người chưa điền giới tính và ghi rõ điều đó trong
      hộp. Con bị lọc phải bỏ khỏi `allChildren` **trước khi đếm** để không hiện pill "+N con" sai. ✅ 2026-11-16
- [x] **Đặt giới tính nhanh trên cây**: `PATCH /api/members/{id}/gender` vào `shared/api/openapi.yaml` trước,
      `npm run gen:api`, rồi lát cắt BE nhỏ trong `vn/giapha/member/` (chỉ Admin, có audit; **không cần
      migration**, cột `gender` đã có ở `V6__member.sql`), và hàng **Nam · Nữ · Chưa rõ** trong khối Admin của
      `components/NodeMenuDialog.tsx`. ✅ 2026-11-16
- [x] **Bản in khổ lớn** (`print/scene.ts`): vẽ lại ô dọc theo bố cục mới, nền/viền theo tông, bo góc theo hình
      dạng, đường hôn nhân đúng màu và nét đứt - bản PDF/PNG phải giống hệt màn hình. ✅ 2026-11-16
- [x] **Màu không là tín hiệu duy nhất**: giới tính nằm trong nhãn đọc màn hình của ô; người đã mất vẫn có dấu ✝. ✅ 2026-11-16

🔧 Setup: không có (không thêm phụ thuộc; `MiniMap` đã có sẵn trong `@xyflow/react`).
🧪 Test tay: `/cay` ở **375px** và **1280px**, cả nền sáng và nền tối - (1) thẻ dọc đúng bố cục mẫu; (2) đặt
giới tính Nam/Nữ trong menu ô, ô đổi màu ngay, người đã mất vẫn xám; (3) vợ/chồng kề nhau có đoạn đỏ nhạt,
người có từ 3 vợ/chồng có đường **nét đứt**; (4) đổi đủ 5 bảng màu và 4 hình dạng, tắt ảnh/danh hiệu/năm thì ô
co lại, tải lại trang vẫn giữ lựa chọn; (5) "Chỉ huyết thống" ẩn hết vợ/chồng, "Chỉ Nam" giữ người chưa rõ giới
tính, không ô nào hiện "+N con" sai; (6) **việc cũ không hỏng**: xoay ngang/dọc, cỡ Nhỏ/Vừa/Lớn, kéo góc đổi cỡ
ô, "Đặt lại các ô", thu gọn/mở nhánh, tìm trên cây, "Xem tổ tiên của tôi", kéo-thả chuyển nhánh; (7) MiniMap có
ở 1280px, **không** có ở 375px; (8) "Xem cây" rồi xuất PDF và PNG, phải giống màn hình; (9) khách xem được
`/cay` và không thấy hàng đặt giới tính.

**✅ Đã làm:** Thẻ dọc kiểu mẫu là mặc định (ảnh tròn 44px, tên 15px 2 dòng, năm 13px sát đáy), tô màu theo
`cardTone` (Nam/Nữ/chưa rõ/đã mất xám + ảnh `grayscale`), bo góc theo hình dạng; nhãn đọc màn hình có giới tính và
"đã mất". Đường hôn nhân đỏ nhạt, nét đứt khi không kề; nhãn "Đời N" viên thuốc; MiniMap (md+), cụm zoom + nút Cấu hình
cây ở góc trái dưới. Hộp Cấu hình cây 4 nhóm. `PATCH /api/members/{id}/gender` (hợp đồng → BE chỉ Admin + audit → hàng
Nam · Nữ · Chưa rõ trong menu ô). Bản in vẽ lại ô dọc, màu theo bảng đang chọn, bo góc, đường hôn nhân, ảnh người mất xám
(ảnh in đổi sang PNG nền trong suốt để góc ảnh không lộ trên nền màu).
File chính: `features/tree/components/{MemberNode,TreeEdge,GenerationGutter,TreeCanvas,TreeConfigDialog,NodeMenuDialog}.tsx`,
`features/tree/{flow,strings,api,hooks}.ts`, `pages/TreePage.tsx`, `print/{scene,runPrint,photos}.ts`,
`member/{controller/MemberController,service/MemberService,entity/Member,dto/MemberGenderInput}.java`, `openapi.yaml`.
Việc nên làm thêm: "Chỉ Nam" cũng áp vào chế độ "Xem tổ tiên của tôi" (hiện đang áp, có thể ẩn bà nội/mẹ - hỏi lại người dùng nếu muốn khác).

### Đợt 51 - Cây: tính xưng hô giữa hai người ✅ 2026-11-16
IDEA §8 · DECISIONS #88, #100

- [x] **Thuật toán** (`apps/frontend/src/utils/tree/kinship.ts` mới, hàm thuần, **không có bản Java** vì không
      có API): `kinshipBetween(index, generations, aNodeId, bNodeId)` trả về `aCallsB`, `bCallsA`, `path`, hoặc
      `null` khi hai người không nối được. Dựng trên `buildTreeIndex`, `computeGenerations`, `getAncestors`,
      `lineageIdOf` đã có ở `utils/tree/graph.ts` - **không viết lại việc duyệt cây**.
      Thứ tự xét: cùng ô, vợ/chồng, dòng thẳng (Cha/Mẹ - Con, Ông/Bà - Cháu, Cụ - Chắt, Kỵ - Chút, xa hơn ghi
      "tổ tiên/hậu duệ đời thứ N"), tổ tiên chung gần nhất (cùng cha mẹ: Anh/Chị - Em theo `sortOrder`; cùng
      khoảng cách lớn hơn 1: Anh/Chị/Em **họ**; lệch vai: bác/chú/cô bên nội, cậu/dì bên ngoại - Cháu), cuối
      cùng là qua hôn nhân thì tính theo người thuộc dòng rồi ghi thêm "(bên vợ/chồng)". ✅ 2026-11-16
- [x] **Thiếu dữ liệu**: chưa điền giới tính thì dùng dạng gộp ("Ông/Bà", "Chú/Cô", "Anh/Chị") kèm gợi ý
      *"Điền giới tính để xưng hô chính xác hơn"*; thứ bậc anh/em lấy theo `sortOrder` trên cây. ✅ 2026-11-16
- [x] **Hộp "Xưng hô"** (`components/KinshipDialog.tsx` mới): hai ô chọn người + nút hoán đổi, hiện xưng hô hai
      chiều và dòng mô tả đường quan hệ. Ô chọn người **tách dùng chung** từ bộ tìm kiếm không dấu đang nằm
      trong `components/TreeToolbar.tsx` (`toSearchName`, sắp theo đời rồi theo tên), thành
      `components/MemberPicker.tsx`. ✅ 2026-11-16
- [x] **Lối vào**: nút "Xưng hô" (icon `heart-handshake`) ở góc phải trên sơ đồ, cạnh nút tìm kiếm; điện thoại
      đặt trong sheet "Tùy chọn hiển thị". Mở sẵn người thứ nhất là ô "Tôi" nếu tài khoản đã liên kết; đang
      chọn một ô trên cây thì ô đó vào người thứ hai. ✅ 2026-11-16
- [x] **Khách dùng được** (cây vốn công khai, DECISIONS #88): tính hoàn toàn ở máy người dùng, không gọi API. ✅ 2026-11-16
- [x] Một self-check nhỏ cho `kinship.ts` (vài cặp dựng tay) - **ngoại lệ có chủ đích** với DECISIONS #84 vì
      logic nhiều nhánh; không muốn thì bỏ file này, phần còn lại không phụ thuộc vào nó. ✅ 2026-11-16

🔧 Setup: không có.
🧪 Test tay: (1) hai vợ chồng cho ra "Chồng" / "Vợ"; (2) ông và cháu nội cho ra "Ông" / "Cháu"; (3) hai anh em
ruột ra Anh/Em đúng thứ tự trên cây, bấm nút hoán đổi thì đảo đúng; (4) hai người ở hai cây rời nhau thì báo
không tìm thấy quan hệ, không trắng màn hình; (5) người chưa điền giới tính ra dạng gộp kèm gợi ý; (6) khách
cũng mở được hộp; (7) xem ở 375px và 1280px.

**✅ Đã làm:** `kinshipBetween` (hàm thuần, dựng trên `lineageIdOf`/`getAncestors`) xét cùng ô → vợ/chồng → cùng là
vợ/chồng của một người (cưới trước là chị/anh) → tổ tiên chung gần nhất (Cha/Mẹ, Ông/Bà **nội/ngoại**, Cụ, Kỵ; anh em và
anh em họ theo `sortOrder` của nhánh; bác/chú/cô bên nội, cậu/dì bên ngoại) → qua hôn nhân (thím, mợ, dượng, dâu, rể; người
là vợ/chồng ghi thêm "(bên chồng)"/"(bên vợ)"). Ô vợ/chồng là `coParentNodeId` trên đường đi được tính là cha/mẹ ruột
(Mẹ, Bà nội), không phải "Mẹ kế". Thiếu giới tính trả dạng gộp + gợi ý. Ô tìm trên cây tách thành `MemberPicker` (dùng
chung thanh công cụ và hộp Xưng hô). Nút "Xưng hô" đặt ở hàng nút thanh công cụ máy tính, ngay cạnh ô tìm (trên sơ đồ
góc phải trên chưa có nút nào ở máy tính); điện thoại nằm trong sheet "Tùy chọn hiển thị".
File chính: `utils/tree/{kinship,kinship.test}.ts`, `features/tree/components/{KinshipDialog,MemberPicker,TreeToolbar,TreePhoneTools}.tsx`,
`features/tree/{strings.ts,pages/TreePage.tsx}`.
Việc nên làm thêm: tên gọi theo miền (Bắc "Bác" cho anh/chị của mẹ, Nam "Cậu/Dì") và "Ông chú/Bà cô" cho em của ông bà
hiện ghi gọn là "Ông/Bà"; hỏi lại người dùng nếu cần chi tiết hơn.

### Đợt 52 - Cây: ảnh trong Xem cây trước khi in, dòng năm không ✝, ẩn bảng tùy chọn ✅ 2026-11-16
DECISIONS #101 (thay một phần #100)

- [x] **Ảnh trong bản in**: `print/photos.ts` tải bằng `fetch(url, { cache: 'reload' })` và `console.warn` URL lỗi;
      CSP nginx thêm `https://res.cloudinary.com` vào `connect-src`. ✅ 2026-11-16
- [x] **Màu người đã mất**: thử đổi sang màu giới tính rồi người dùng chốt **giữ xám** như #100; ảnh xám đọc
      thẳng `member.isDeceased` (`MemberNode.tsx`, `print/scene.ts`). ✅ 2026-11-16
- [x] **Dòng năm** `yearsText`: đã mất `sinh – mất`, phần chưa rõ ghi `_`; còn sống chỉ năm sinh. Bản in dùng chung
      `yearsText`, bỏ dấu ✝ vẽ bằng nét. ✅ 2026-11-16
- [x] **Bảng tùy chọn** ở `TreePreviewScreen.tsx` ẩn mặc định mọi khổ màn hình, nút "Tùy chọn" luôn có. ✅ 2026-11-16

**✅ Đã làm:** như checklist. Xóa `yearsLines` (không còn dùng). Ô thiếu màu trong ảnh người dùng gửi là do cả 4 người đều đã mất (xám đúng thiết kế).
File chính: `features/tree/{cardStyle,nodeText}.ts`, `features/tree/print/{photos,scene}.ts`,
`features/tree/components/{MemberNode,TreePreviewScreen}.tsx`, `infra/nginx/security-headers.conf`, `docs/{DECISIONS,DESIGN}.md`.
Việc nên làm thêm: `features/tree/dev/LayoutSvg.tsx` (trang dev) còn ghi `✝` ở dòng năm, chưa đổi vì ngoài phạm vi.

### Đợt 53 - Cây: ô dọc hẹp hơn, tên đủ dòng, năm chưa rõ ghi ? ✅ 2026-11-16
DECISIONS #102

- [x] **Ô dọc hẹp**: bề rộng cố định cỡ "Bà Nguyễn" (chỉ nới khi một chữ đơn hoặc dòng năm rộng hơn); ảnh, chữ, đệm giữ
      như #100 (`MemberNode.tsx`, `nodeSize.ts`). ✅ 2026-11-16
- [x] **Tên không giới hạn số dòng**: chiều cao theo số dòng thật của tên nhiều dòng nhất, tính trên đúng cột chữ. ✅ 2026-11-16
- [x] **Bản in** khớp số đo; `wrapName` ngắt được N dòng (`print/scene.ts`). ✅ 2026-11-16
- [x] **Năm chưa rõ** ghi `?` (`nodeText.ts`). ✅ 2026-11-16
- [x] **Sửa sau khi người dùng thử**: chừa tối thiểu 3 dòng tên; tải font tiếng Việt trước khi đo (`TreePage.tsx`); bản in
      phóng nội dung ô theo cỡ Nhỏ/Vừa/Lớn (`CardLook.scale`, `print/scene.ts`). ✅ 2026-11-16

**✅ Đã làm:** như checklist. Lần thử đầu (ảnh 36px, chữ 14px, tối đa 3 dòng) đã bỏ theo ý người dùng. Ô ngang không đổi.
Cỡ ô kéo tay đã lưu trên máy (nếu có) vẫn giữ cỡ cũ.
File chính: `features/tree/{nodeSize,nodeText}.ts`, `features/tree/components/MemberNode.tsx`, `features/tree/print/scene.ts`, `docs/{DECISIONS,DESIGN}.md`.

---

# GIAI ĐOẠN G — BỔ SUNG SAU GĐ F

### Đợt 54 - Hỏi "Tôi là ai" ngay sau khi đăng ký, ô không nhắc lại ✅ 2026-11-30
IDEA §6.3 · DECISIONS #79–#82, #93, #107 · `shared/api/openapi.yaml`

- [x] **Hợp đồng**: `MeResponse.identityPromptDismissed`, `POST /api/me/identity-prompt/dismiss` (trả `MeResponse`); `npm run gen:api`. ✅ 2026-11-30
- [x] **BE**: V25 thêm cột `user_account.identity_prompt_dismissed`; entity, `AuthService.dismissIdentityPrompt`, `MeController`. ✅ 2026-11-30
- [x] **FE**: `features/link/components/IdentityPromptDialog.tsx` gắn ở `AppShell`; tách phần tìm + gửi yêu cầu thành `IdentitySearch.tsx` dùng chung với trang Tôi là ai. ✅ 2026-11-30
- [x] **Sửa sau khi người dùng thử**: chỉ danh sách thành viên cuộn (thanh cuộn mảnh), ô tìm ở trên và chân (ô tích + 2 nút) luôn hiện; trang Tôi là ai danh sách cao tối đa 60dvh, cuộn riêng. ✅ 2026-11-30
- [x] Duyệt tài khoản: đã tắt sẵn bằng `REQUIRE_ACCOUNT_APPROVAL=false` (#93), không sửa. ✅ 2026-11-30

**✅ Đã làm:** như checklist. Hộp thoại hỏi một lần mỗi lần mở/tải lại app (state của `AppShell`), không dùng storage.
File chính: `db/migration/V25__identity_prompt_dismissed.sql`, `auth/{entity/UserAccount,dto/MeResponse,service/AuthService,controller/MeController}.java`,
`features/link/components/{IdentityPromptDialog,IdentitySearch}.tsx`, `features/link/{api,hooks,strings}.ts`, `features/link/pages/MyIdentityPage.tsx`, `layout/AppShell.tsx`.

🧪 Test tay: đăng ký tài khoản mới → vào app thấy hộp thoại; "Chưa có trong danh sách" → hiện lời nhắc, tải lại trang thì hỏi lại; tích "Không nhắc lại" + "Để sau" → tải lại không hỏi nữa (cả máy khác); chọn "Đây là tôi" → gửi yêu cầu, không hỏi nữa khi đang chờ duyệt.

### Đợt 55 - Bài khấn: định dạng, ngày âm tự điền, Lưu ý, ghi chú riêng, nhập 16 bài mẫu ✅ 2026-12-15
DECISIONS #90, #108 · `shared/api/openapi.yaml` · `Bài văn khấn mẫu .docx`

- [x] **Hợp đồng**: `Prayer.notes`, `PrayerRequest.notes` (≤ 10.000), `PrayerFill.note` (≤ 2.000); `npm run gen:api`. ✅ 2026-12-15
- [x] **BE**: V26 thêm `prayer.notes`, `prayer_fill.note`; entity, DTO, `PrayerService` (chuỗi trắng lưu `null`). V27 nhập 16 bài từ file mẫu. ✅ 2026-12-15
- [x] **FE hiển thị**: `PrayerText` áp `**đậm**`/`_nghiêng_`, chữ đã điền và ngày âm in nghiêng màu nhấn (cả Đọc chữ to). ✅ 2026-12-15
- [x] **FE ngày âm**: ô "Ngày cúng" (`DualDateInput`, mặc định hôm nay âm lịch) điền `{Ngày âm}`, `{Tháng âm}`, `{Năm âm}` ("Bính Ngọ (2026)"), không lưu. ✅ 2026-12-15
- [x] **FE Lưu ý + ghi chú**: form Admin có ô Lưu ý; trang chi tiết có thẻ Lưu ý và thẻ "Ghi chú của bạn" (lưu server hoặc trên máy, chuyển vào tài khoản cùng thông tin đã điền). ✅ 2026-12-15

**✅ Đã làm:** như checklist. Tên năm can chi thêm `lunarYearName` ở `utils/lunar/format.ts`. Khách lưu ghi chú trong cùng mục `localStorage` dưới khóa `{note}`.
File chính: `db/migration/V26__prayer_notes.sql`, `V27__prayer_seed.sql`, `prayer/{entity/Prayer,entity/PrayerFill,dto/*,service/PrayerService}.java`,
`features/prayer/{slots,localFill,api,hooks,schemas,strings}.ts`, `features/prayer/components/{PrayerText,ReaderMode,PrayerFormDialog,FillTransferDialog}.tsx`, `features/prayer/pages/PrayerDetailPage.tsx`.
Việc nên làm thêm: Lưu ý bài 5 giữ nguyên văn câu xưng "anh" của file mẫu, Admin có thể sửa lại. Bài 13 dùng chung ô `{Người được giỗ}` cho "Chính ngày giỗ của" và "kính mời hương linh".

🧪 Test tay: chạy BE (Flyway V26, V27) → `/bai-khan` có 16 bài; mở "Văn khấn gia tiên ngày giỗ": ô Ngày cúng là hôm nay âm lịch, bài hiện "ngày … tháng … năm Bính Ngọ (2026)" in nghiêng màu nhấn; đổi ngày cúng → bài đổi theo, tải lại về hôm nay; điền Tín chủ → chữ nghiêng màu nhấn; "Nam mô…" in đậm, "(Vái 3 vái)" in nghiêng; thẻ Lưu ý hiện dưới bài; ghi chú riêng lưu được (khách: tải lại vẫn còn; đăng nhập → hỏi chuyển vào tài khoản); Admin sửa bài thấy ô Lưu ý, ô ngày âm ghi "(tự điền)".

### Đợt 56 - Bài khấn: ô dùng chung giữa các bài, trình soạn kiểu Word ✅ 2026-12-20
DECISIONS #90, #108, #109, **#110** · `shared/api/openapi.yaml` · `.claude/rules/security.md` (mục Bài khấn)

- [x] **Hợp đồng**: mô tả `PrayerFill` và `GET/PUT /api/prayers/{id}/fill` theo #110 (GET trả mọi giá trị chung + ghi chú của bài; PUT chỉ đặt/xóa ô có trong bài); `content`, `notes`, `note` là HTML đã lọc, giới hạn mới tính theo độ dài HTML; `npm run gen:api`. ✅ 2026-12-20
- [x] **BE dữ liệu**: V29 tạo bảng giá trị chung theo tài khoản (`account_id` PK, `values_json`, `updated_at`), gộp từ `prayer_fill.values_json` (trùng tên lấy `updated_at` mới nhất) rồi bỏ cột `values_json`; nới cột `content`/`notes`/`note` nếu cần cho HTML. Entity khớp SQL. ✅ 2026-12-20
- [x] **BE chuyển HTML**: migration (Java Flyway nếu SQL không đủ) đổi nội dung, Lưu ý theo cú pháp #108/#109 và ghi chú riêng (chữ thường) sang HTML, giữ vẻ ngoài (căn lề, đậm/nghiêng, `##` thành chữ đỏ đậm, bảng có hàng tiêu đề tô nền), `{Tên ô}` giữ nguyên. ✅ 2026-12-20
- [x] **BE lọc HTML**: thêm jsoup; lọc `content`, `notes`, `note` khi ghi theo danh sách thẻ và thuộc tính CSS cho phép ở #110. `PrayerService` đọc/ghi bộ giá trị chung, PUT chỉ đụng ô có trong bài; kiểm ô (`SLOT`) trên phần chữ của HTML. ✅ 2026-12-20
- [x] **FE trình soạn**: thêm Tiptap (StarterKit, Underline, TextAlign, TextStyle, Color, Highlight, FontFamily, cỡ chữ theo `em`, giãn dòng, Subscript/Superscript, Table); component `RichTextEditor` có thanh công cụ cuộn ngang trên điện thoại, bảng ~10 màu, nút "Chèn ô" (tên ô từ mọi bài + 3 ô ngày âm). Dùng cho Nội dung, Lưu ý (`PrayerFormDialog`) và Ghi chú riêng (bỏ nút "Chèn ô"). ✅ 2026-12-20
- [x] **FE hiển thị**: `PrayerText` dựng HTML đã lọc thành phần tử React, thay `{Tên ô}` trong phần chữ (giá trị in nghiêng màu nhấn, chưa điền `........`), cả Đọc chữ to và A−/A+; bỏ `toBlocks`/`centeredColumns`/`toPieces` cú pháp cũ nếu không còn dùng; Lưu ý chỉ một khung nhẹ. ✅ 2026-12-20
- [x] **FE ô dùng chung**: ô điền đọc/ghi bộ chung; khách lưu một khóa mới trên máy (gộp từ `tocpha.prayerFills` cũ, bài sau đè bài trước), ghi chú vẫn theo bài; hộp chuyển vào tài khoản khi đăng nhập gộp bộ chung + ghi chú từng bài. ✅ 2026-12-20
- [x] Cập nhật `.claude/rules/security.md` (lọc HTML bài khấn) và `CLAUDE.md` (số quyết định, mục AI). ✅ 2026-12-20

**✅ Đã làm:** như checklist. Chốt thêm khi hỏi đáp (ghi ở #110): giới hạn HTML 60k / 40k / 10k; dán từ Word bỏ màu ngoài bảng màu và cỡ/lề pt, cm; bài cũ mỗi dòng một đoạn cách 0,5em. `PUT …/fill` nhận `note: null` là giữ nguyên ghi chú; ô trong Lưu ý cũng là ô điền (tính chung giới hạn 30 ô). Chuyển HTML là migration Java V30 (bean Spring đưa vào Flyway). Thêm npm Tiptap 3.35.3 và jsoup 1.21.2.
File chính: `db/migration/V29__prayer_shared_values.sql`, `prayer/migration/V30__PrayerHtml.java`, `prayer/service/{PrayerHtml,PrayerService}.java`, `prayer/entity/{PrayerValue,PrayerFill}.java`,
`features/prayer/{richText,blockStyle,slots,localFill,hooks,schemas,strings}.ts`, `features/prayer/components/{RichTextEditor,PrayerText,PrayerFormDialog,FillTransferDialog}.tsx`, `features/prayer/pages/PrayerDetailPage.tsx`, `index.css` (`.prayer-doc`, `.prayer-paper`, bảng màu).
Việc nên làm thêm: chữ ký "không chuyển" đổi định dạng nên ai đã từ chối chuyển dữ liệu trên máy sẽ được hỏi lại một lần. Bảng chỉ có một kiểu viền, chưa chỉnh độ rộng cột.

🧪 Test tay: chạy BE (V29 + chuyển HTML) → 16 bài trông như trước; điền Tín chủ, Ngụ tại ở một bài → mở bài khác thấy sẵn (cả khi là khách, tải lại vẫn còn); xóa ở một bài → bài khác cũng trống; ghi chú riêng vẫn riêng từng bài. Admin sửa bài: đổi căn giữa/phải, màu, font, cỡ chữ, kẻ bảng, danh sách; dán một đoạn từ "Bài văn khấn mẫu .docx" giữ định dạng; "Chèn ô" chèn đúng tên; lưu rồi xem, Đọc chữ to và A−/A+ đúng định dạng. Thử dán `<script>`/`onerror` → bị lọc. Xem ở 375px và 1280px, chế độ tối.
