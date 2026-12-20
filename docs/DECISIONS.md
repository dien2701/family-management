# QUYẾT ĐỊNH KỸ THUẬT (chốt 2026-09-25, đổi hướng v2 cùng ngày)

> Bổ sung cho `roadmap/IDEA.md` (bản chốt v2), không thay thế IDEA.md. Nếu có chỗ khác với IDEA.md thì **file này thắng**.
> **Mục J (#54–#74) là đổi hướng v2** và thắng mọi mục trước nó. **Mục K (#75–#78) là điều chỉnh "hồ sơ tự quản"**, thắng mục J khi mâu thuẫn. **Mục L (#79–#83) là tài khoản ≠ thành viên, liên kết và chia việc Claude Code / Antigravity**, thắng mục K khi mâu thuẫn. **Mục M (#84) là tiết kiệm token: bỏ test mới và review**, thắng mọi mục trước. **Mục O (#87, #88) là hạ tầng thật (VPS x86, `giapha.click`) và xem công khai**; #87 thay #39, #40, #43, #88 thay phần "chưa duyệt không đọc được" của #56. Quyết định cũ không còn đúng được đánh dấu **❌ Hủy** hoặc **🔁 Thay bằng #N**, giữ lại để tra lịch sử.
> Cách chốt: người dùng chọn **"lấy toàn bộ khuyến nghị (KN)"** cho 50 câu hỏi làm rõ.
> Các câu mang nhãn **⏳ Chưa chốt** đang dùng giá trị tạm, đổi được mà không ảnh hưởng kiến trúc.

## A. Phiên bản và công cụ nền

1. **Spring Boot**: IDEA ghi 3.x, nhưng 3.5 đã hết hỗ trợ miễn phí (OSS) từ giữa 2026.
   → **Chốt: Spring Boot 4.1.x** (Spring Framework 7, springdoc 3.x). Java giữ bản 21 như IDEA.
2. **MySQL**: 8.0 đã hết hỗ trợ từ 04/2026.
   → **Chốt: MySQL 8.4 LTS** (có image ARM64).
3. **Công cụ build BE**: Maven hay Gradle?
   → **Chốt: Maven**, dùng Maven Wrapper (`mvnw`).
4. **Frontend và trình quản lý gói**
   → **Chốt:** dùng bản ổn định mới nhất lúc setup: React 19, Vite, TypeScript, Tailwind 4, shadcn/ui, TanStack Query 5, React Router 7 (dạng thư viện, không dùng framework mode), React Hook Form, Zod 4, `@xyflow/react` 12, vite-plugin-pwa. Trình quản lý gói: **npm**. Node 24 LTS.
5. **Cấu trúc repo**
   → **Chốt:** monorepo `apps/backend` + `apps/frontend`, không dùng công cụ quản lý workspace.
6. **Tên package gốc và tên app**, ⏳ **Chưa chốt**. Tạm dùng:
   - package `vn.giapha`, groupId `vn.giapha`, artifactId `giapha-backend`;
   - tên hiển thị **"Tộc Phả"** (lấy từ tên miền ví dụ `giapha.duckdns.org`).

## B. Kiến trúc backend

7. **Ranh giới module**
   → **Chốt: Spring Modulith**, có test `ApplicationModules.verify()`. Module khác chỉ được gọi lớp public nằm ở **package gốc** của module, hoặc giao tiếp qua application event. Mọi subpackage là nội bộ.
8. **Bố cục trong module**
   → **Chốt:** phân lớp phẳng `controller/ service/ repository/ entity/ dto/ mapper/`. Facade công khai đặt ở package gốc, ví dụ `member/MemberFacade`.
9. ❌ **Hủy (thay bằng #54, #58).** **Lọc `family_id` và `locked`**
   → **Chốt:** viết tường minh trong repository (`findByIdAndFamilyId`, `...AndLockedFalse`). **Không dùng Hibernate `@Filter`**, vì filter không áp dụng cho `findById`. Mỗi module có test chặn truy cập chéo giữa các family.
10. **Kiểu ID**
    → **Chốt:** `BIGINT AUTO_INCREMENT`. (Mã mời đã bỏ theo #63.)
11. **Thời gian**
    → **Chốt:** lưu UTC (`DATETIME(6)` ↔ `Instant`), JVM chạy UTC. Chỉ quy đổi sang `Asia/Ho_Chi_Minh` ở tầng nghiệp vụ (nhắc lịch, reset AI lúc 0h, lịch âm). Ngày thuần (sinh, mất) lưu dạng số `year/month/day` như IDEA.
12. **Flyway**
    → **Chốt:** mỗi thay đổi là một file `V{n}__{mô_tả}.sql` mới, **không sửa file đã chạy**. Giai đoạn nào tạo bảng giai đoạn đó. ~~Riêng các cột `locked`… của `member` phải có ngay khi tạo bảng.~~ (❌ bỏ theo #63.) Hibernate chạy `ddl-auto: validate`.
13. **Định dạng lỗi API**
    → **Chốt:** RFC 7807 `ProblemDetail`, thêm `errors: [{field, message}]` để frontend hiện lỗi tại đúng trường. Thông báo lỗi viết bằng tiếng Việt.
14. 🔁 **Thay bằng #70.** **Kiểu dữ liệu dùng chung BE↔FE**
    → **Chốt:** sinh kiểu TS từ OpenAPI (springdoc) bằng `openapi-typescript`, lệnh `npm run gen:api`, ra file `src/services/schema.d.ts`. Không viết tay kiểu DTO.

## C. Auth và bảo mật

15. **Google OAuth**
    → **Chốt:** frontend dùng Google Identity Services để lấy ID token, gửi lên `POST /api/auth/google`. Backend xác minh (aud, iss, exp) rồi phát JWT và refresh token của hệ thống. Không dùng `oauth2Login`.
16. **Email đã đăng ký bằng mật khẩu, sau đó đăng nhập bằng Google**
    → **Chốt:** tự liên kết (ghi `google_sub`), vì Google đã xác thực email. Tài khoản PENDING cũng chuyển sang ACTIVE.
17. **Lưu access token**
    → **Chốt:** chỉ giữ trong bộ nhớ. Khi tải lại trang thì gọi `POST /api/auth/refresh` bằng cookie. Refresh token đặt trong cookie `HttpOnly; Secure; SameSite=Strict; Path=/api/auth`, xoay vòng sau mỗi lần refresh. DB chỉ lưu SHA-256 của token.
18. **Ký JWT**
    → **Chốt:** Spring Security OAuth2 Resource Server (Nimbus), HS256, khóa `JWT_SECRET`. Access token hiệu lực 15 phút, refresh token 30 ngày.
19. **Khóa sau 5 lần đăng nhập sai**
    → **Chốt:** đếm theo email, khóa 15 phút. Lưu trong bộ nhớ (Caffeine + bucket4j), chấp nhận mất khi restart vì chỉ chạy một instance. Rate limit cho OTP, đăng nhập và AI cũng dùng bucket4j.
20. **Mật khẩu và tài khoản chờ xác thực**
    → **Chốt:** mật khẩu tối thiểu 8 ký tự, không bắt buộc ký tự đặc biệt. BCrypt cost 12. Tài khoản PENDING không xác thực OTP sau **7 ngày** thì tự xóa bằng job hằng ngày. OTP lưu dạng hash, cùng bộ đếm `attempts`.
21. **Gửi OTP khi chưa có nhà cung cấp email**
    → **Chốt:** gửi qua interface `MailSender`.
    - Profile `dev` dùng `ConsoleMailSender`, in OTP ra log.
    - Prod tạm dùng SMTP (Gmail App Password hoặc Brevo miễn phí), cấu hình bằng biến môi trường `MAIL_*`.

## D. Nghiệp vụ (mâu thuẫn và chỗ trống)

22. ❌ **Hủy (thay bằng #54, #55).** **Admin và family**
    → **Chốt:** Admin **không thuộc family nào**. Trong khu quản trị, Admin chọn family để thao tác, mọi API nhận `familyId` từ ngữ cảnh đã chọn. AI của Admin chạy theo family đang chọn.
23. ❌ **Hủy (#54).** **Rời family và loại thành viên**
    → **Chốt:** User được tự rời family, Manager được loại User khỏi family. Cả hai trường hợp đều gỡ `member_id` và thu hồi refresh token. Manager chỉ rời được sau khi đã chuyển quyền.
24. ❌ **Hủy (#54, #63).** **Mã mời**
    → **Chốt:** dùng được nhiều lần cho tới khi hết hạn (7 ngày), Manager thu hồi được. Người dùng mã thì **vào thẳng** family. Chỉ bước liên kết "Tôi là ai" mới cần Manager duyệt.
25. **`full_name`**
    → **Chốt:** "bắt buộc duy nhất" nghĩa là trường bắt buộc duy nhất, **không** có ràng buộc UNIQUE.
26. 🔁 **Thay bằng #60** (vợ/chồng là ô `tree_spouse`). **Phụ nữ có nhiều chồng**
    → **Chốt:** thêm cột `marriage.husband_order`. Khi vẽ, các chồng xếp hai bên giống trường hợp nhiều vợ.
27. ❌ **Hủy (#63).** **`lineage`**
    → **Chốt:** hệ thống tự suy ra, Manager sửa tay được.
    - Con của nam NOI là NOI.
    - Con của nữ NOI là NGOAI.
    - Người thêm qua "+ Vợ/Chồng" là DAU_RE.
    - Con của NGOAI vẫn là NGOAI.
28. 🔁 **Thay bằng #60** (đời = độ sâu trên cây dựng tay). **Thêm tổ tiên phía trên Đời 01**
    → **Chốt:** đánh số lại toàn bộ đời, Đời 01 luôn là người cao nhất. Cho phép một family có **nhiều cây rời nhau**, mỗi cây tính đời riêng.
29. ❌ **Hủy (#58, #63).** **Tiền tố Cụ/Ông/Bà**
    → **Chốt:** chỉ áp dụng cho member ở **đời cao hơn** người xem. Cách 2 đời là "Ông" hoặc "Bà" (theo `gender`), cách từ 3 đời trở lên là "Cụ". `prefix_override` luôn được ưu tiên.
30. **Ngày sinh âm**
    → **Chốt:** `birth_*` lưu theo lịch mà người dùng đã nhập (`birthday_calendar`). Thêm cột `birth_lunar_leap`.
31. **Chỉ biết ngày/tháng âm của ngày mất, không biết năm**
    → **Chốt:** cho phép. Để trống các trường ngày dương, và không hiện "giỗ lần thứ N".
32. ❌ **Hủy (#63).** **Chi (branch)**
    → **Chốt:** khi đặt `root_member_id`, hệ thống tự gán `branch_id` cho toàn bộ con cháu. Manager sửa tay từng người được.
33. 🔁 **Thay bằng #64 (a), #63 (b: bỏ UI lịch sử, vẫn ghi audit), #67 (c: quota toàn hệ thống).** **Chỗ lệch giữa các giai đoạn**
    a) Ở giai đoạn 1, User chỉ được xem, **ẩn menu thao tác** trên cây. Menu "Đề xuất…" có từ giai đoạn 2.
    b) **Ghi audit log ngay từ giai đoạn 1** (bảng và writer trong `common`). UI "Lịch sử thay đổi" làm ở giai đoạn 2.
    c) **Upload ảnh (avatar, ảnh bìa) có từ giai đoạn 1**: frontend upload thẳng lên Cloudinary bằng chữ ký do backend cấp. Backend ghi vào bảng `attachment` (thêm cột `kind` AVATAR|COVER|DOCUMENT) để tính quota 1 GB mỗi family.

## E. Frontend, cây, lịch âm, giao diện

34. **Xếp vị trí cây** (vẫn đúng, đồ thị giờ là các ô của cây dựng tay theo #60)
    → **Chốt:** backend chỉ trả đồ thị (nút và cạnh). Frontend xếp vị trí bằng hàm TS thuần (`src/features/tree/layout/`) có unit test. Bản in A3/A2/PNG xuất ngay ở frontend từ cùng layout đó.
35. **Lịch âm ở frontend**
    → **Chốt:** bản Java là nguồn chuẩn. Viết thêm bản TS của cùng thuật toán. Cả hai chạy chung bộ dữ liệu test `shared/fixtures/lunar/` (1900–2100).
36. **Giao diện**
    → **Chốt:** lấy phong cách từ `docs/theme.png` (chi tiết ở `docs/DESIGN.md`). Font **Be Vietnam Pro**, icon **lucide**. ~~Chưa làm dark mode~~ 🔁 2026-09-26: có thêm giao diện tối (sáng/tối/theo máy) và cỡ chữ, lưu ở localStorage.
37. **Ngôn ngữ**
    → **Chốt:** chuỗi tiếng Việt viết thẳng trong code, gom theo feature, không dùng thư viện i18n. Tên biến, hàm và commit viết bằng tiếng Anh. ⏳ **Ngôn ngữ comment chưa chốt**, tạm dùng **tiếng Việt, ngắn gọn**.
38. **Offline**
    → **Chốt:** PWA cache phần khung app, và cache NetworkFirst cho các `GET /api/**` đã xem (chỉ đọc offline). Không cache request ghi.

## F. Hạ tầng, deploy, CI, test

39. 🔁 **Thay bằng #87** (VPS x86 thay Oracle ARM). **Deploy**
    → **Chốt:** Docker Compose trên Oracle ARM, gồm `nginx`, `app`, `mysql` và certbot. Frontend build thành file tĩnh, nginx phục vụ cùng domain với `/api`, nên không phải xử lý CORS.
40. 🔁 **Thay bằng #87** (`linux/amd64`). **Build image**
    → **Chốt:** GitHub Actions build image `linux/arm64`, đẩy lên GHCR, server `docker compose pull`.
41. **CI/CD**
    → **Chốt:**
    - Mỗi PR chạy BE `./mvnw verify`, FE `npm run lint` + `npm run build` + `npm test`.
    - Deploy thủ công bằng `workflow_dispatch` hoặc khi push tag `v*`.

    ⏳ **Quy trình git chưa chốt**, tạm dùng: mỗi đợt một nhánh `dot-NN-<ten>`, PR vào `main`. Remote GitHub là `dien2701`.
42. **Môi trường**
    → **Chốt:** chỉ có `dev` (máy cá nhân, MySQL chạy bằng Docker) và `prod`, không có staging.
43. 🔁 **Thay bằng #87** (lưu trên ổ VPS). **Sao lưu**
    → **Chốt:** `mysqldump` chạy bằng cron hằng ngày, đẩy lên Oracle Object Storage, giữ 30 ngày.
44. 🔁 **Thay bằng #84** (phần test bắt buộc). **Test backend**
    → **Chốt:** JUnit 5 + Testcontainers MySQL 8.4 (máy dev cần Docker), không dùng H2. Không đặt ngưỡng coverage cứng. **Bắt buộc có test cho:** lịch âm, xếp cây (FE), phân quyền. (Cách ly family và khóa nhánh ❌ bỏ, thay bằng #74.)
45. 🔁 **Thay bằng #84** (bỏ E2E). **Test frontend**
    → **Chốt:** Vitest + Testing Library. Playwright E2E cho vài luồng chính, chạy ở Đợt 40 sau khi nối BE thật (luồng cụ thể ở ROADMAP, thay cho "tạo family").

## G. Thư viện giai đoạn 2–3

46. **Web Push**
    → **Chốt:** thử `nl.martijndwars:web-push` trước, cố định phiên bản BouncyCastle. Gặp lỗi thì chuyển sang tự cài VAPID và mã hóa payload bằng JDK + Nimbus.
47. **Gemini**
    → **Chốt:** SDK chính thức `com.google.genai`, đặt sau interface `AiProvider`. ⏳ **Chưa chốt**, tạm dùng: mỗi user **một luồng chat duy nhất**, lịch sử giữ **30 ngày**.
48. **Font PDF**
    → **Chốt:** nhúng Be Vietnam Pro (hoặc Noto Sans) vào OpenPDF để hiện đúng dấu tiếng Việt.

## H. File dự án và ROADMAP

49. 🔁 **Thay bằng #83** (có `AGENTS.md` mới cho Antigravity, chỉ dẫn tới `CLAUDE.md`). **`AGENTS.md`** (của dự án khác)
    → **Chốt:** xóa, thay bằng `CLAUDE.md` và `.claude/rules/*`.
50. 🔁 **Thứ tự đợt thay bằng #69.** **ROADMAP**
    → **Chốt:** chia theo **đợt**. Mỗi đợt tối đa 1 module, vừa một phiên làm việc, và có kết quả chạy được. ⏳ **Chưa chốt:** nhân lực (tạm: 1 người) và mốc thời gian (chưa có), nên chưa ước lượng thời gian.

## I. Cấu trúc thư mục (chốt 2026-09-25, chi tiết ở `docs/STRUCTURE.md`)

51. **Backend theo ảnh "Backend Folder Structure"**
    → **Chốt:** module trước, lớp phẳng trong module. Thêm `config/` và `common/` ở gốc `vn.giapha`. Mỗi module có `controller/ service/ repository/ entity/ dto/ mapper/` (kèm `validator/`, `event/` khi cần). Không chuyển sang kiểu lớp-trước vì Modulith cần ranh giới theo module.
52. **Frontend theo ảnh "Frontend Folder Structure"**
    → **Chốt:** lai. Dùng tên thư mục như ảnh (`assets, components, layout, pages, features, hooks, context, services, utils`), **bỏ `redux/`** (giữ quyết định không dùng Redux). Thay đổi so với bản cũ: `api/` thành `services/` (chứa `client.ts`, `schema.d.ts`), `lib/` thành `utils/`, `app/` tách thành `layout/`, `pages/`, `context/`. `components/` chia `ui/` (shadcn) và `shared/`.
53. **Thư mục `.claude/` theo ảnh "Cấu trúc dự án Claude Code"**
    → **Chốt:** có `settings.json` kèm hook, `rules/`, `skills/` (dot-close, be-slice, fe-feature, flyway-migration), `agents/` (code-reviewer, test-writer, security-reviewer), và `.mcp.json` ở gốc (playwright, mysql-dev chỉ đọc). Viết ở Đợt 0.

## J. Đổi hướng v2 (chốt 2026-09-25, qua 4 vòng hỏi đáp với người dùng)

54. **Bỏ dòng họ (Family)**
    → **Chốt:** hệ thống chỉ có **một gia phả chung**, không còn tenant. Không có `family_id` ở bất kỳ bảng nghiệp vụ nào.
    - Frontend gỡ phần dòng họ ở Đợt 10: `/bat-dau`, `/moi/:code`, trang Dòng họ.
    - Backend gỡ module `family` ở Đợt 26. Việc gỡ gồm: xóa code, một file Flyway V mới xóa bảng `family` và `family_invitation`, bỏ cột `family_id` và `family_role` của `user_account`, bỏ claim `familyId` và `familyRole`. Không sửa V3.
55. **Vai trò và Admin**
    → **Chốt:** chỉ có `ADMIN` và `USER`. Được có nhiều Admin, **mọi Admin ngang quyền**.
    - Admin cấp hoặc gỡ quyền Admin cho người khác, và duyệt, từ chối, khóa, mở khóa tài khoản.
    - Admin đầu tiên khai bằng `ROOT_ADMIN_EMAIL`. Email này đăng ký hoặc đăng nhập **khi chưa có Admin nào** thì tự thành ADMIN + APPROVED.
    - Admin không tự gỡ quyền và không tự khóa mình. Hệ thống chặn gỡ quyền hoặc khóa Admin cuối cùng.
    - Mỗi thay đổi vai trò hoặc khóa đều thu hồi refresh token của người bị ảnh hưởng.
56. **Duyệt tài khoản**
    → **Chốt:** thêm cột `approval_status[WAITING|APPROVED|REJECTED]`, `approved_by`, `approved_at` vào `user_account`. Cột `status` giữ ý nghĩa cũ (PENDING = chưa xác thực OTP).
    - Áp dụng cho cả đăng ký email lẫn Google.
    - Người chưa duyệt vẫn đăng nhập được, nhưng mọi API nghiệp vụ trả 403 `ACCOUNT_NOT_APPROVED`. Chỉ `/api/auth/**`, `/api/me` và `/api/me/consent` là dùng được.
    - JWT có claim `approval`. Vì claim có thể cũ tới 15 phút, backend kiểm tra từ DB ở các thao tác ghi. Trang chờ duyệt của frontend gọi `/api/me` định kỳ, được duyệt thì gọi refresh để lấy claim mới.
57. **Đồng ý NĐ 13 không gắn dòng họ**
    → **Chốt:** `user_consent` không cần `family_id`. Đợt 8 cho phép cột này NULL, Đợt 26 xóa hẳn.
    - Đăng ký email thì lưu consent ngay khi đăng ký.
    - Google lần đầu thì `/api/me` trả `consentRequired=true`, trang chờ duyệt bắt tick, rồi gọi `POST /api/me/consent`.
    - Đổi phiên bản chính sách thì mọi người phải đồng ý lại.
58. **Thành viên**
    → **Chốt:** chỉ `full_name` là bắt buộc, và được **ghi nguyên văn** (có thể có "Cụ", "Bà", "(Tức …)"). `gender` được NULL. **Không tự đặt giới tính.**
    - Bỏ các cột: `family_id`, `branch_id`, `lineage`, `father_id`, `mother_id`, `child_type`, `birth_order`, `generation`, `prefix_override` và toàn bộ cột `locked*`.
    - Tìm không dấu qua `search_name`.
59. 🔁 **Thay bằng #75** (danh sách người thân một chiều, không nhãn ngược). **Quan hệ là nhãn tự nhập**
    → **Chốt:** bảng `member_relation(member_id, related_member_id, label, reverse_label NULL)`.
    - Ý nghĩa: `related_member` là "`label`" của `member`, và `member` là "`reverse_label`" của `related_member`.
    - Mỗi cặp người chỉ có một quan hệ, xét cả hai chiều (UNIQUE trên cặp đã sắp xếp). Không tự nối với chính mình.
    - Nhãn dài tối đa 50 ký tự, cắt khoảng trắng hai đầu.
    - Quan hệ **tách hẳn khỏi cây**, không suy ra cha mẹ, anh em hay đời.
60. **Cây dựng tay**
    → **Chốt:** bảng `tree_node(member_id NULL UNIQUE, parent_node_id, co_parent_node_id, sort_order)` và `tree_spouse(node_id, spouse_node_id UNIQUE, spouse_order)`.
    - Ô vợ/chồng không có `parent_node_id` và không có vợ/chồng riêng.
    - Nút "+ Con" dưới ô: nếu người đó có ≥ 2 vợ/chồng thì bắt buộc chọn `co_parent`. Có đúng 1 thì tự gán. Bấm trên ô vợ/chồng thì cặp là ô đó cùng người kia.
    - Nút "+ Vợ/Chồng" chỉ có trên ô thuộc dòng.
    - Nút "+ Cha/Mẹ" chỉ có trên ô thuộc dòng ở Đời 01. Thêm xong thì cả cây rời đó dịch xuống một đời.
    - Có nhiều gốc. **Đời = độ sâu** tính trên từng cây rời, không lưu trong DB (tính khi đọc).
    - Không tự đặt giới tính khi thêm cha hoặc mẹ.
61. **Gỡ khỏi cây, ô trống, di chuyển**
    → **Chốt:**
    - Gỡ khỏi cây thì đặt `member_id = NULL` (ô trống). Con cháu và vợ/chồng giữ nguyên.
    - Điền ô trống bằng một thành viên chưa có trên cây.
    - Chỉ xóa được ô trống khi không còn con (theo cả `parent_node_id` và `co_parent_node_id`) và không còn vợ/chồng.
    - Di chuyển nhánh: ô thuộc dòng đi kèm vợ/chồng và con cháu, tới làm con của ô khác hoặc thành gốc. Chặn vòng. Máy tính dùng kéo thả, điện thoại dùng menu.
    - Mọi thao tác trên cây chỉ Admin làm, và đều ghi audit log.
62. **Xóa thành viên**
    → **Chốt:** chỉ Admin. **Chặn nếu người đó đang có trên cây** (409 `MEMBER_ON_TREE`).
    - Khi xóa, trong **một transaction**:
      - xóa các dòng người thân có dính tới người đó, cả khi người đó là chủ hồ sơ lẫn khi là người thân (#75);
      - gỡ `user.member_id`;
      - hủy các `member_link_request` đang chờ;
      - ~~tự từ chối các đề xuất đang chờ nhắm tới người đó~~ (❌ bỏ theo #77: đề xuất chỉ còn nhắm tới sự kiện);
      - xóa tệp đính kèm (xóa trên Cloudinary sau khi commit).
    - Audit log lưu snapshot đầy đủ. Có trang "Thành viên đã xóa".
63. **Các chức năng bị bỏ**
    → **Chốt:** bỏ các chức năng sau:
    - dòng họ, mã mời, Manager;
    - khóa nhánh và toàn bộ cột, bộ lọc `locked`;
    - chi (branch), lineage NỘI/DÂU-RỂ/NGOẠI, "Ẩn dòng ngoại" (`hide_maternal_line`);
    - tiền tố xưng hô;
    - màn hình "Lịch sử thay đổi";
    - nhập Excel.

    `audit_log` **vẫn ghi**, bỏ cột `family_id` ở Đợt 26.
64. 🔁 **Thay bằng #76** (User sửa trực tiếp hồ sơ của mình), **#75** (User tự quản danh sách người thân) **và #77** (đề xuất chỉ còn cho sự kiện). **Phạm vi đề xuất của User**
    → **Chốt:** `target_type` gồm MEMBER, RELATION, EVENT. Cụ thể:
    - MEMBER UPDATE chỉ cho chính mình, và cần đã liên kết.
    - RELATION CREATE/UPDATE/DELETE chỉ khi một đầu là chính mình, và cần đã liên kết. CREATE được kèm **thành viên mới** (payload có `newMember`), duyệt thì tạo cả hai.
    - EVENT CREATE/UPDATE/DELETE: không cần liên kết.
    - Không có đề xuất cho cây và không có đề xuất xóa thành viên.
    - Backend kiểm tra phạm vi này, không chỉ ở giao diện.
65. **Sự kiện chung**
    → **Chốt:** Admin tạo, sửa, xóa trực tiếp. User gửi đề xuất (#77).
66. **Quyền xem dữ liệu**
    → **Chốt:** mọi tài khoản đã duyệt xem toàn bộ thành viên, danh sách người thân (#75), cây, lịch và tệp. SĐT và email của thành viên chỉ trả cho Admin và chính chủ (`user.member_id`).
67. **Upload**
    → **Chốt:** 10 MB mỗi file, **1 GB cho toàn hệ thống**, folder Cloudinary `giapha/` (🔁 2026-11-16: tệp mới vào `family-management/`, gửi cả tiền tố `public_id` và `asset_folder`; tệp cũ ở `giapha/` giữ nguyên). `attachment.kind` gồm AVATAR và DOCUMENT (bỏ COVER vì không còn ảnh bìa dòng họ). `member_id = NULL` nghĩa là tài liệu chung. Chỉ Admin tải lên và xóa, trừ ảnh đại diện của chính mình (#78).
68. **Dữ liệu ban đầu (IDEA Phụ lục A)**
    → **Chốt:** gồm 28 thành viên, lưu ở nguồn duy nhất `shared/fixtures/seed/members.json`.
    - Frontend đọc file này ở chế độ giả lập (Đợt 9).
    - Backend nạp bằng một **migration Flyway sinh từ chính file đó**, chạy ở mọi môi trường kể cả prod (Đợt 27). Có test đối chiếu số lượng và nội dung với JSON.
    - Ngày mất ghi theo âm, không nhuận. Ngày dương được tính sẵn bằng thư viện lịch âm của dự án khi sinh file (có test kiểm tra lại).
    - Lúc đầu cây trống và chưa có người thân nào trong hồ sơ.
69. **Thứ tự lộ trình**
    → **Chốt:** Đợt 8 (BE nhỏ: Admin gốc, duyệt, consent) → **GĐ A: toàn bộ frontend** (Đợt 9–25, kể cả thông báo, AI, export) → **GĐ B: toàn bộ backend** (Đợt 26–38) → **GĐ C:** nối BE thật, E2E, deploy (Đợt 39–41).
70. **Hợp đồng API trước (contract-first)**
    → **Chốt:** `shared/api/openapi.yaml` (OpenAPI 3.1, viết tay) là **nguồn sự thật** của API.
    - `npm run gen:api` sinh `src/services/schema.d.ts` **từ file này**, không từ backend đang chạy. Không viết tay kiểu DTO ở frontend.
    - Mỗi đợt FE viết phần hợp đồng của module mình trước khi làm UI.
    - Backend (GĐ B) phải khớp hợp đồng. Từ Đợt 26 có test hợp đồng so `/v3/api-docs` với `openapi.yaml`: mọi path/method/mã trạng thái và schema của body phải khớp.
    - Đổi API thì sửa `openapi.yaml` trước.
71. **Lớp giả lập ở frontend** — ✅ **đã gỡ ở Đợt 39 (2026-10-09)**: `src/services/mock/`, `dev:mock`, `VITE_API_MODE`, mục "Dữ liệu tạm" và bản `build:share` không còn; frontend luôn gọi backend thật. Dữ liệu nhập lúc giả lập được chuyển bằng `apps/frontend/scripts/import-mock-data.ts`. Nội dung dưới đây giữ để tra cứu lịch sử.
    → **Chốt:** bật bằng `VITE_API_MODE=mock`, code nằm ở `src/services/mock/`.
    - Chỉ những endpoint **có handler** mới bị giả lập, còn lại (auth, `/me`, tài khoản, lịch âm) gọi backend thật.
    - Dữ liệu lưu localStorage (key có số phiên bản), khởi tạo từ `members.json`. Có nút "Khôi phục dữ liệu gốc" (chỉ hiện ở chế độ giả lập).
    - Handler áp đúng quy tắc nghiệp vụ và phân quyền (đọc vai trò từ `/api/me` thật) và trả `ProblemDetail` như backend.
    - **Không tạo dữ liệu giả.** Chỉ có 28 thành viên thật và dữ liệu do chính người dùng nhập.
    - Lớp giả lập không được lọt vào bản build prod. Đợt 39 gỡ bỏ lớp này.
72. **Màn hình cần máy chủ** — 🔁 hết hiệu lực từ Đợt 39: không còn chế độ giả lập nên các banner "Cần kết nối máy chủ" đã gỡ.
    → **Chốt:** ở chế độ giả lập, những phần phụ thuộc máy chủ hiện trạng thái rỗng hoặc thông báo "Cần kết nối máy chủ", và được kiểm thử bằng unit test với dữ liệu test. Các phần đó gồm:
    - trả lời của AI;
    - gửi push;
    - upload Cloudinary;
    - tải file Excel và PDF do backend tạo;
    - gửi thông báo.

    Riêng lịch nhắc (giỗ, sinh nhật, sự kiện) được giả lập bằng `utils/lunar`, và phải cho cùng kết quả với `OccurrenceService` của backend (Đợt 31 so bằng fixture chung).
73. **AI (cập nhật #47, chỉnh theo #75 và #77)**
    → **Chốt:**
    - Các tool: `searchMembers`, `getMember`, `getRelatives` (danh sách người thân của một hồ sơ, cộng với cha mẹ, vợ chồng, con theo cây), `getTreePath`, `upcomingEvents`, `lunarConvert`, `stats`, `draftProposal` (chỉ đề xuất sự kiện, #77).
    - Lượt hỏi: User 15, Admin 30.
    - DTO của AI không có SĐT và email. Tài khoản chưa duyệt không dùng được AI.
74. 🔁 **Thay bằng #84.** **Test bắt buộc (thay phần family/khóa ở #44)**
    → **Chốt:** mỗi endpoint backend phải có các test sau:
    - phân quyền (User gọi API của Admin nhận 403);
    - tài khoản chưa duyệt nhận 403 `ACCOUNT_NOT_APPROVED`;
    - chưa đăng nhập nhận 401.

    Ngoài ra có test cho các ràng buộc Admin cuối cùng, ~~phạm vi đề xuất~~ quyền tự quản hồ sơ (#76, #75), SĐT/email và hợp đồng API.

## K. Hồ sơ tự quản (chốt 2026-09-25, hỏi đáp với người dùng)

75. **Danh sách người thân (thay #59)**
    → **Chốt:** bảng `member_relative(id, member_id, relative_member_id, label VARCHAR(50), created_by, created_at, updated_at)`.
    - Ý nghĩa: trong hồ sơ của `member`, `relative_member` là "`label`". Ví dụ hồ sơ Kỷ có dòng "Cụ Nguyễn Văn Uyên — cha".
    - **Một chiều.** Không có nhãn ngược, và dòng này không tự hiện ở hồ sơ bên kia. Hai người có thể khai về nhau độc lập, với nhãn khác nhau.
    - Ràng buộc: `UNIQUE(member_id, relative_member_id)` (một người chỉ xuất hiện một lần trong danh sách của một hồ sơ), `CHECK member_id <> relative_member_id`. Nhãn bắt buộc, cắt khoảng trắng hai đầu, dài tối đa 50 ký tự. Người thân phải là thành viên đã có. Ngoài ra không có ràng buộc nào khác, người thân có tài khoản hay không, có trên cây hay không đều được.
    - Ai ghi: **chủ hồ sơ** (User đã duyệt có `user.member_id = member_id`, đọc từ DB) và **Admin** (mọi hồ sơ). Có hiệu lực ngay, không qua đề xuất. Mọi thay đổi ghi audit log, không gửi thông báo.
    - Ai xem: mọi tài khoản đã duyệt.
    - Vẫn tách hẳn khỏi cây như #59: không suy ra cha mẹ, anh em hay đời.
76. **User tự sửa hồ sơ của mình (thay phần MEMBER UPDATE của #64)**
    → **Chốt:** User đã duyệt và đã liên kết "Tôi là ai" sửa trực tiếp hồ sơ của chính mình qua `PUT /api/members/{id}`, có hiệu lực ngay.
    - Được sửa mọi trường, **trừ nhóm "đã mất"**: `is_deceased`, `death_year/month/day`, `death_lunar_day/month/leap`, `memorial_override_day/month`, `burial_place`. Nhóm này **chỉ Admin sửa**.
    - Nếu User gửi giá trị khác giá trị đang lưu ở nhóm "đã mất" thì backend trả 403 `DEATH_FIELDS_ADMIN_ONLY`. Giá trị giữ nguyên thì bỏ qua, để form gửi cả object vẫn hợp lệ.
    - User không tạo và không xóa thành viên. Sửa hồ sơ người khác thì nhận 403.
    - Quyền kiểm tra ở backend. Ghi audit log, không gửi thông báo cho Admin.
    - Test bắt buộc: User sửa hồ sơ của mình được, sửa của người khác bị 403, sửa trường "đã mất" bị 403, chưa liên kết thì không sửa được hồ sơ nào.
77. **Đề xuất chỉ còn cho sự kiện chung (thay #64)**
    → **Chốt:** `proposal.target_type` chỉ còn `EVENT`, với CREATE/UPDATE/DELETE, và không cần liên kết.
    - Bỏ các loại MEMBER, RELATION, bỏ `newMember`, bỏ lỗi `MEMBER_LINK_REQUIRED` cho đề xuất.
    - Thêm thành viên mới vào danh sách: chỉ Admin.
    - AI `draftProposal` chỉ soạn đề xuất sự kiện. Muốn sửa hồ sơ hay người thân thì AI hướng dẫn User tự sửa trên trang hồ sơ, AI không tự ghi.
    - Xóa thành viên không còn đụng tới đề xuất.
78. **User tự tải ảnh đại diện (bổ sung #67)**
    → **Chốt:** User đã liên kết được tải ảnh `AVATAR` cho hồ sơ của chính mình. Chỉ nhận jpg/png/webp, tối đa 10 MB, tính vào quota 1 GB, ảnh cũ bị xóa khi thay.
    - Tệp `DOCUMENT`, tài liệu chung và thao tác xóa tệp vẫn chỉ Admin.
    - Backend kiểm tra `memberId = user.member_id` ở cả `sign` và `confirm`.

## L. Tài khoản, liên kết và chia việc hai công cụ (chốt 2026-09-25, hỏi đáp với người dùng)

79. **Thuật ngữ: tài khoản ≠ thành viên**
    → **Chốt:** hai khái niệm tách hẳn.
    - **Tài khoản (user, `user_account`):** người đăng ký, đăng nhập vào hệ thống, có vai trò Admin hoặc User, phải được duyệt.
    - **Thành viên (member, `member`):** một người trong gia phả, là dữ liệu nội dung của hệ thống. Còn sống hay đã mất, có tài khoản hay không đều được.
    - Một tài khoản **có thể** là một thành viên khi đã liên kết ("Tôi là ai"). Admin cũng là tài khoản, không bắt buộc là thành viên.
    - Giao diện gọi người đăng nhập là **"tài khoản"** và người trong gia phả là **"thành viên"**, không dùng lẫn. Trong tài liệu, "User" viết hoa là **vai trò**, còn "tài khoản" là đối tượng.
80. **Liên kết tài khoản – thành viên (bổ sung IDEA §6.3)**
    → **Chốt:** quan hệ **1–1**: `user_account.member_id` NULL UNIQUE, một tài khoản có tối đa một thành viên và ngược lại.
    - **Hai cách liên kết:**
      - User gửi yêu cầu "Đây là tôi", Admin duyệt (giữ như cũ);
      - **Admin gán trực tiếp** ở Quản trị > Tài khoản ("Gán thành viên"), không cần yêu cầu: `PUT /api/admin/accounts/{id}/member-link` (`memberId`).
    - **Ràng buộc khi Admin gán:** chỉ gán cho tài khoản đã duyệt (ACTIVE + APPROVED, sai thì 409 `INVALID_ACCOUNT_STATE`); thành viên đã có tài khoản khác thì 409 `MEMBER_ALREADY_LINKED`; tài khoản đã liên kết thì 409 `ACCOUNT_ALREADY_LINKED` (phải hủy trước); yêu cầu "Đây là tôi" đang chờ của tài khoản đó tự chuyển sang hủy; người được gán nhận thông báo cùng loại với "kết quả liên kết"; ghi audit log.
    - **Hủy liên kết:** User tự hủy của mình (`DELETE /api/me/member-link`), Admin hủy của bất kỳ ai ở Quản trị > Tài khoản (`DELETE /api/admin/accounts/{id}/member-link`).
    - `GET /api/admin/accounts` trả thêm thành viên đang liên kết của mỗi tài khoản.
    - Làm ở Đợt 13 (FE, giả lập) và Đợt 28 (BE); thông báo ở Đợt 34.
81. **Chép email khi liên kết**
    → **Chốt:** **một chiều, một lần**. Khi liên kết có hiệu lực (Admin duyệt yêu cầu hoặc Admin gán), nếu `member.email` đang trống thì chép `user_account.email` sang. Hồ sơ đã có email thì giữ nguyên, không ghi đè.
    - Sau đó hai bên độc lập: sửa email trên hồ sơ **không bao giờ** đổi email đăng nhập (chống chiếm tài khoản qua sửa hồ sơ); đổi email đăng nhập (nếu sau này có) không đổi hồ sơ. Hủy liên kết không xóa email đã chép.
    - Không đồng bộ SĐT (tài khoản không có SĐT, SĐT vẫn nhập ở hồ sơ), không đồng bộ họ tên (họ tên thành viên ghi nguyên văn) và ảnh đại diện.
82. **Liên kết khi khóa hoặc từ chối tài khoản**
    → **Chốt:** giữ nguyên liên kết. Mở khóa hoặc duyệt lại thì tài khoản dùng tiếp như cũ. Muốn giải phóng thành viên thì Admin tự hủy liên kết. Tài khoản bị tự xóa chỉ là tài khoản PENDING quá 7 ngày, chưa bao giờ được duyệt nên không có liên kết.
83. **Chia việc Claude Code / Antigravity (thay #49)**
    → **Chốt:** các đợt FE nhẹ của GĐ A làm bằng **Antigravity**, mọi đợt khác làm bằng **Claude Code**.
    - **Antigravity:** Đợt 11, 20, 21, 23 dùng **Gemini 3.1 Pro**; Đợt 18, 19, 22 dùng **Gemini 3.8 Flash**. Chế độ **Planning**. Không dùng Gemini 3.6/3.7 Flash.
    - Skill duy nhất là `ui-ux-pro-max` (ở `.agents/skills/`). Không có `run`, `dataviz`, `code-review`, `security-review`: đợt Antigravity tự chạy lint/build/test và tự kiểm tra 375px, 1280px bằng trình duyệt của Antigravity. **Không có bước rà lại bằng Claude.**
    - Đợt 23 (quản trị FE) bỏ `security-review` (ngoại lệ so với bảng skill), bù bằng test guard route; quyền thật vẫn do backend chặn ở Đợt 32.
    - Trang "Xuất dữ liệu" (hợp đồng 4 báo cáo, handler 503) chuyển từ Đợt 25 sang Đợt 22. Đợt 25 chỉ còn In cây.
    - `AGENTS.md` ở gốc repo là file ngữ cảnh cho Antigravity: dẫn tới `CLAUDE.md`, ROADMAP, `.claude/rules/*` và ghi rõ các điều cấm mà hook của `.claude/settings.json` không chặn được ở Antigravity (ghi `.env*`, sửa file Flyway cũ, sửa `apps/backend`).
    - Git như cũ: mỗi đợt một nhánh `dot-NN-…`, chỉ commit khi người dùng yêu cầu. Các đợt làm lần lượt, **không chạy song song** hai công cụ.
    - ROADMAP có cột "Công cụ", mẫu "➡️ Đợt tiếp" có thêm "Công cụ".

## M. Tiết kiệm token (chốt 2026-09-25, hỏi đáp với người dùng)

84. **Bỏ test mới, review và bước tự kiểm tra của AI (thay #44, #45, #74 và phần kiểm tra ở #83)**
    → **Chốt:**
    - Không viết test mới ở mọi đợt (kể cả phân quyền, layout cây, lịch âm). Bỏ Đợt 40 (E2E) và `ContractTest`. Test hiện có vẫn giữ và chạy trong CI; đổi code làm test cũ hỏng thì xóa test đó.
    - Bỏ `code-review`, `security-review`, `run`, `dataviz`, `xlsx`/`pdf` và các agent `test-writer`, `code-reviewer`, `security-reviewer`. Skill duy nhất là `ui-ux-pro-max` cho đợt FE (cả Claude Code và Antigravity).
    - AI (Claude Code và Antigravity) không chạy lint/build/test/verify, không mở app hay trình duyệt. AI chỉ chạy `npm run gen:api` khi sửa hợp đồng. Code xong thì tick ✅ ngay, in khối hướng dẫn thủ công (setup, lệnh kiểm tra, bước test tay, lệnh git gợi ý, đợt tiếp) rồi dừng; người dùng tự chạy và báo lỗi.
    - Gộp đợt: 15–16, 18–19, 20–21, 26–27, 33–34, 36–37 (giữ số cũ để không phải sửa tham chiếu).
    - Model: Opus chỉ ở Đợt 14; còn lại Sonnet, effort `high` cho đợt cây, quyền/tài khoản, AI; còn lại `medium`.
    - ROADMAP chỉ giữ đợt chưa làm và một prompt mẫu chung; đợt 0–10 chuyển sang `roadmap/DONE.md`. Mỗi phiên chỉ đọc mục của đợt được giao.
    - Phân quyền vẫn **bắt buộc chặn ở backend** như `.claude/rules/security.md`, chỉ là không có test tự động chứng minh; người dùng tự kiểm bằng bước 🧪.

## N. Cây gia phả: xóa ô, cỡ ô, hiển thị dọc (chốt 2026-09-26, hỏi đáp với người dùng)

85. **Xóa ô giữ nhánh; cỡ ô tự vừa tên; chế độ chữ dọc**
    → **Chốt:**
    - Vẫn 2 bước: "Gỡ khỏi cây" (người thành ô trống) rồi "Xóa ô". Ô trống **luôn xóa được**, bỏ lỗi `TREE_SLOT_HAS_LINKS`. Nhánh được giữ: ô vợ/chồng bị bỏ thì con của cặp đó thành con của một mình người thuộc dòng; ô thuộc dòng có vợ/chồng thì vợ/chồng thứ nhất thế chỗ (nhận con cháu và các vợ/chồng còn lại); ô thuộc dòng không có vợ/chồng thì con cháu lên thế chỗ (dịch lên một đời). Thứ tự anh em đánh lại từ 1. Hàm thuần `deleteSlot` ở `utils/tree/delete.ts`.
    - Ô trên cây có kích thước **vừa với tên dài nhất đang hiện** (mọi ô cùng cỡ để layout không đổi), kèm nút cỡ chung Nhỏ / Vừa / Lớn. In cây vẫn dùng cỡ cố định 200×72.
    - Nút "Hiển thị dọc": mọi ô đổi sang dạng cao hẹp, tên xoay dọc (`writing-mode`), bố cục các đời vẫn từ trên xuống. Lựa chọn (dọc/ngang, cỡ) nhớ trong `localStorage` của trình duyệt.
    - Nhãn menu "Cây" đổi thành "Cây gia phả".
86. **Cây: chữ dọc kiểu ảnh mẫu, cỡ và kiểu riêng từng ô, bấm ô nào cũng ra bảng (thay một phần #85)**
    → **Chốt:**
    - Ô dọc: mỗi từ của tên một dòng, chữ đứng thẳng (không xoay), năm sinh–mất ở cuối ô, không ảnh đại diện. Bỏ kiểu xoay chữ 90°.
    - Kéo góc từng ô để đổi cỡ; menu ô có "Xoay ô sang dọc/ngang" và "Đặt lại cỡ và kiểu ô". Nút "Hiển thị dọc/ngang" chung vẫn còn, ô đã chỉnh riêng giữ lựa chọn của nó.
    - Các tùy chỉnh này chỉ lưu trong `localStorage` của từng người xem (không lên máy chủ, không đổi API). `layoutTree` nhận cỡ riêng từng ô (`nodeSizes`); mỗi hàng đời cao bằng ô cao nhất, ô trong hàng căn giữa.
    - Bấm vào bất kỳ ô nào, kể cả ô trống của Admin, đều mở bảng thao tác của ô (ô trống có mục "Chọn người điền vào ô").

## O. Hạ tầng thật (chốt 2026-10-09, hỏi đáp với người dùng)

87. **Deploy lên VPS thuê thay Oracle Cloud (thay #39, #40, #43 và phần hạ tầng ở IDEA §11)**
    → **Chốt:**
    - Server: VPS Việt Nam, Ubuntu **x86_64**, 4 GB RAM, IP `103.77.243.142`. Docker Compose gồm `nginx`, `app`, `mysql`, certbot như #39; giới hạn RAM cho JVM và MySQL.
    - Tên miền riêng **`giapha.click`**, `www` chuyển về gốc. HTTPS bằng Let's Encrypt qua certbot trong compose. Bỏ DuckDNS.
    - GitHub Actions build image **`linux/amd64`**, đẩy GHCR, SSH vào server `docker compose pull && up -d` (giữ cách #40, chỉ đổi kiến trúc).
    - Sao lưu: `mysqldump` gzip bằng cron hằng ngày vào `/opt/giapha/backup` trên VPS, giữ 30 ngày; người dùng định kỳ tải bản sao về máy. Bỏ Oracle Object Storage.
    - File deploy prod nằm ở `infra/`; `docker-compose.yml` ở gốc giữ cho chạy local.

88. **Xem công khai không cần đăng nhập, chặn công cụ tìm kiếm (thay phần đọc của #56; chốt 2026-10-10, hỏi đáp với người dùng)**
    → **Chốt:**
    - **Khách** (chưa đăng nhập) và **tài khoản chưa duyệt** (WAITING lẫn REJECTED) xem **chỉ-đọc**: Trang chủ (`GET /api/dashboard`), Thành viên (danh sách, chi tiết, người thân), Cây gia phả, Sự kiện (lịch, sự kiện chung) và trang Đổi lịch âm – dương. Thấy **giống User đã duyệt**: SĐT/email thành viên vẫn chỉ Admin và chính chủ.
    - Backend: danh sách GET công khai nằm **một nơi** (`PublicReadPaths`), dùng chung cho `SecurityConfig` (permitAll) và `ApprovalGateFilter` (bỏ cổng duyệt). Liệt kê tường minh; đường dẫn mới mặc định vẫn bắt đăng nhập và duyệt. Service nhận người gọi `null` thì coi là không phải Admin, không phải chính chủ; dashboard của khách không có số chờ duyệt.
    - Vẫn bắt đăng nhập **và** đã duyệt: Trợ lý AI, Xuất dữ liệu, tệp đính kèm, hộp thư Thông báo (Web Push của khách xem #89), Đề xuất, "Tôi là ai", Hồ sơ cá nhân, Quản trị và **mọi thao tác ghi**.
    - Ảnh đại diện là `upload` công khai của Cloudinary nên khách xem được; tệp đính kèm (`authenticated`) vẫn cần link ký.
    - **Chặn lập chỉ mục:** `robots.txt` (`Disallow: /`) và header `X-Robots-Tag: noindex, nofollow`. Ai có link mới xem được.
    - **Tìm kiếm ở trang Sự kiện** (chỉ FE, không đổi API): tìm theo tên không dấu (có từ khóa thì lấy `days=365`) và lọc giỗ theo tháng/ngày âm, giữ trên URL. Hạn chế: lọc ngày âm chỉ nhìn trong 365 ngày tới nên năm âm nhuận (384 ngày) có thể thiếu một số giỗ vừa qua ngày.
    - Chọn tạm: tài khoản REJECTED cũng xem được trang công khai (như khách); với khách, mục cuối của thanh điều hướng là "Đăng nhập" thay cho "Thêm".

89. **Khách nhận Web Push không cần đăng nhập (thay phần "Thông báo/Web Push bắt đăng nhập" của #88; chốt 2026-10-15, hỏi đáp với người dùng)**
    → **Chốt:**
    - Khách và tài khoản chưa duyệt bật được push trên thiết bị, nhận bản tin nhắc **sự kiện, ngày giỗ, sinh nhật** (cùng nội dung công khai #88, không SĐT/email). Không nhận thông báo đề xuất hay thông báo riêng của tài khoản. Hộp thư thông báo (`/thong-bao`) vẫn chỉ cho tài khoản đã duyệt.
    - `push_subscription.account_id` cho phép `NULL` (= subscription khách). Tùy chọn của khách lưu ngay trên subscription: `notify_events` (sự kiện chung + sinh nhật, như tài khoản), `notify_memorials`, `remind_days_before`, `remind_hour`. Mặc định của khách: **`[30,15,7,3,1,0]`, 07:00**, cả hai loại bật. Mặc định của tài khoản giữ nguyên.
    - Khách được nhận diện bằng chính `endpoint` (chuỗi bí mật do trình duyệt cấp): API công khai đăng ký, đọc, sửa tùy chọn, hủy đều gửi kèm `endpoint`. Rate limit bucket4j theo IP. Đường dẫn liệt kê tường minh, đường dẫn mới khác vẫn mặc định bắt đăng nhập.
    - Chống gửi trùng của DigestJob với khách tính theo subscription.
    - **Đăng nhập** trên thiết bị đã bật push khách: subscription (trùng `endpoint`) chuyển sang tài khoản, dùng tùy chọn của tài khoản. **Đăng xuất**: subscription chuyển lại thành khách (đặt `account_id = NULL`, tùy chọn khách về mặc định) thay vì hủy push như trước, vì bản tin khách chỉ chứa dữ liệu công khai.
    - Push service trả 404/410 thì xóa subscription (như tài khoản). iPhone chỉ nhận khi đã "Thêm vào Màn hình chính" (iOS 16.4+).

## P. Bài khấn (chốt 2026-10-15, hỏi đáp với người dùng)

90. **Bài khấn: Admin soạn mẫu, mỗi người tự điền thông tin cá nhân**
    → **Chốt:**
    - **Nội dung bài** (tiêu đề + nội dung) chỉ **Admin** thêm, sửa, xóa. Văn bản thường, giữ nguyên xuống dòng, không định dạng. Hệ thống bắt đầu trống, Admin tự nhập (không seed). Năm can chi ghi thẳng trong nội dung, Admin tự sửa mỗi năm.
    - **Ô trống** viết dạng `{Tên ô}` trong nội dung, ví dụ `Tín chủ con là: {Tín chủ}`. Cùng tên xuất hiện nhiều lần trong một bài là một ô. Giá trị khớp theo tên nên Admin sửa bài không làm lệch ô.
    - **Thông tin cá nhân điền riêng từng bài** (không dùng chung giữa các bài).
    - **Xem:** mọi người, kể cả khách và tài khoản chưa duyệt (thêm GET bài khấn vào `PublicReadPaths`, như #88).
    - **Lưu thông tin đã điền:** tài khoản **đã duyệt** lưu trên server (theo tài khoản, chỉ chính chủ đọc/ghi, Admin cũng không xem được). **Khách và tài khoản chưa duyệt** lưu trên máy (`localStorage`), không gọi API ghi.
    - **Khi đăng nhập** (tài khoản đã duyệt) mà máy còn thông tin đã điền: hỏi "Chuyển thông tin đã điền trên máy này vào tài khoản?". Đồng ý: ghi đè lên server các bài có trên máy rồi xóa bản trên máy. Không: giữ bản trên máy, không hỏi lại cho tới khi bản trên máy thay đổi (chọn tạm).
    - **Trang danh sách:** tìm theo tên (không dấu), sắp xếp A–Z (mặc định), cũ nhất, mới nhất (theo ngày tạo), giữ trên URL. Không phân nhóm, không nút sao chép.
    - **Chế độ đọc chữ to:** toàn màn hình, chữ lớn, giữ màn hình sáng (Wake Lock nếu trình duyệt hỗ trợ).
    - **Lối vào:** một mục trong menu "Thêm" (và menu khách) và một thẻ trên Trang chủ.
    - Thông tin đã điền **không gửi lên AI**.

## Q. Trợ lý AI cho khách (chốt 2026-10-15, hỏi đáp với người dùng)

91. **Khách và tài khoản chưa duyệt dùng được Trợ lý AI, có hạn mức riêng**
    → **Chốt:** (thắng #47 và #56 ở phần AI)
    - **Mở:** `POST /api/ai/chat` và `GET /api/ai/quota` (khai báo ở `PublicAiPaths`) cho khách và tài khoản chưa duyệt. `GET /api/ai/messages` và `/api/ai/drafts/*` vẫn cần đăng nhập và duyệt. Tài khoản đã duyệt vẫn đi qua cổng duyệt đầy đủ (kiểm DB khi ghi), nên tài khoản bị khóa không dùng AI được.
    - **Hạn mức:** thêm cấu hình `aiQuotaGuest` (mặc định 15 lượt/ngày, Admin đổi ở Cấu hình hệ thống, **0 = tắt AI với khách**). User 15 và Admin 30 giữ nguyên. Đặt lại 0h giờ Việt Nam.
    - **Đếm theo mã thiết bị** (header `X-Device-Id`, FE sinh ngẫu nhiên, lưu `localStorage`), thiếu hoặc sai dạng thì rơi về IP. Tài khoản chưa duyệt đếm như khách. Bộ đếm **trong bộ nhớ** (Caffeine, như rate limit #19): mất khi restart. Mã thiết bị dễ lách (xóa dữ liệu, ẩn danh) nên chỉ là hạn mức mềm.
    - **Chống dồn dập:** 5 lần/phút như cũ nhưng khách tính theo **IP**.
    - **Không lưu lịch sử** của khách ở server; FE giữ cuộc trò chuyện trong phiên và gửi kèm tối đa 10 lượt gần nhất (`history`, mỗi lượt ≤ 2000 ký tự) làm ngữ cảnh. Tài khoản đã duyệt bỏ qua `history`.
    - **Khách chỉ tra cứu:** không soạn bản nháp sự kiện (tool `draftProposal` bị chặn cho khách); AI hướng dẫn đăng nhập. Dữ liệu AI đọc vẫn chỉ là dữ liệu công khai, không SĐT hay email (#73).

92. **Trợ lý AI: stream thật từng chữ và nhập bằng giọng nói** (2026-10-15, hỏi đáp với người dùng)
    → **Chốt:**
    - **Stream thật từ Gemini:** `GeminiProvider` gọi `generateContentStream`, chữ nào có là phát SSE `token` ngay (`AiProvider.reply` nhận `onToken`). Lời gọi tool nằm trong luồng nên mỗi vòng gom lời gọi, chạy tool rồi stream tiếp (tối đa 6 vòng). Thắng ghi chú "không streaming" ở #47. Tin nhắn chỉ lưu sau khi trả lời xong; client ngắt kết nối thì dừng gọi Gemini và hoàn lại lượt.
    - **FE hiện chữ ngay khi nhận, không đệm giả lập** (đã thử đệm từng từ rồi bỏ, vì Gemini 2.5 Flash tắt suy nghĩ sinh cả câu trong chưa tới 1 giây nên đệm chỉ làm chậm thêm). Thời gian chờ chủ yếu nằm **trước chữ đầu tiên** (các vòng gọi tool), nên BE gửi thêm SSE `status` ("Đang tìm thành viên…") mỗi khi gọi tool, FE hiện dòng đó trong lúc chưa có chữ.
    - **Nhập giọng nói bằng Web Speech API của trình duyệt** (`vi-VN`), không gửi âm thanh qua BE. Âm thanh do nhà cung cấp trình duyệt (Google/Apple) xử lý. Trình duyệt không hỗ trợ (Firefox) thì ẩn nút micro. Nói xong chữ **điền vào ô nhập** để xem lại, người dùng tự bấm Gửi (không tự gửi).
    - **Việc chờ:** thêm câu về âm thanh giọng nói do trình duyệt xử lý vào chính sách bảo mật khi có người duyệt (xem mục "Việc còn chờ").

## R. Tạm tắt việc Admin duyệt tài khoản (chốt 2026-10-15, hỏi đáp với người dùng)

93. **Công tắc `REQUIRE_ACCOUNT_APPROVAL`: tắt thì tài khoản vào dùng ngay, không xóa tính năng duyệt** (thắng #54–#56 khi công tắc tắt)
    → **Chốt:**
    - **Công tắc là biến môi trường** `REQUIRE_ACCOUNT_APPROVAL` → `app.auth.require-approval`. Mặc định trong `application.yml` và compose là `false` (đang tắt). Đặt `true` rồi khởi động lại để bật lại duyệt như cũ. Test cũ (`application-test.yml`) giữ `true`.
    - **Tắt = tự duyệt lúc kích hoạt:** `AuthService.activated` đặt `APPROVED` ngay khi xác thực OTP hoặc đăng nhập Google lần đầu (`approvedBy` để trống), không phát `AccountPendingEvent` nên Admin không bị báo. Cổng duyệt, claim `approval`, `PublicReadPaths`... giữ nguyên.
    - **Tài khoản đang chờ:** lúc khởi động với công tắc tắt, mọi tài khoản `ACTIVE` + `WAITING` được duyệt hàng loạt (`approveAllWaiting`). Tài khoản `REJECTED` và `LOCKED` giữ nguyên. Bật lại thì chỉ tài khoản mới phải chờ, tài khoản đã duyệt không bị đảo.
    - **Giao diện:** `MeResponse.approvalRequired` cho FE biết. Tắt thì trang Quản trị > Tài khoản ẩn tab "Chờ duyệt" và ô lọc "Chờ duyệt". Duyệt "Tôi là ai", đề xuất sự kiện và khóa/mở khóa tài khoản không đổi. Trang `/cho-duyet` và thẻ dashboard vẫn còn trong code nhưng không ai tới.
    - **Hệ quả:** khách vẫn xem công khai (#88) nhưng tài khoản mới đăng ký giờ ghi dữ liệu được ngay (ví dụ hồ sơ của mình sau khi liên kết); Admin không còn chốt người lạ trước khi vào.

## S. Nhiều đoạn chat cho Trợ lý AI (chốt 2026-10-15, hỏi đáp với người dùng)

94. **Tài khoản đã duyệt có nhiều đoạn chat thay cho một luồng duy nhất** (thắng #47 "một luồng chat duy nhất" và hạn 30 ngày ở IDEA §10)
    → **Chốt:**
    - **Dữ liệu:** bảng `ai_conversation` (`account_id`, `title` ≤ 100, `pinned`, `created_at`, `updated_at`); `ai_message.conversation_id` (FK `ON DELETE CASCADE`). `V21__ai_conversation.sql` gom lịch sử cũ của mỗi tài khoản thành một đoạn "Trò chuyện trước đây".
    - **Cách tạo:** đoạn chỉ có khi gửi câu đầu (không lưu đoạn trống). `POST /api/ai/chat` nhận `conversationId` (trống = đoạn mới), server tạo đoạn sau khi trả lời xong và báo id qua SSE `conversation`. Tiêu đề cắt từ câu hỏi đầu (~40 ký tự). Đổi tên 1–60 ký tự.
    - **Độc lập:** ngữ cảnh gửi Gemini chỉ gồm 20 tin gần nhất của **đúng đoạn đó**. Hạn mức lượt hỏi theo ngày giữ nguyên (tính theo tài khoản, không theo đoạn).
    - **Thao tác:** ghim, đổi tên, xóa (kèm mọi tin và bản nháp), tìm theo tiêu đề và nội dung (server, collation `ai_ci` nên không phân biệt dấu). Danh sách: ghim trước, rồi lần chat cuối mới nhất. Vào trang thì mở đoạn gần nhất.
    - **Không còn hạn 30 ngày:** gỡ `AiMessageCleanupJob`. Tối đa **50 đoạn** mỗi tài khoản; tạo đoạn thứ 51 thì tự xóa đoạn **không ghim** có lần chat cuối cũ nhất; đủ 50 đoạn mà đều ghim thì 409 `AI_CONVERSATION_LIMIT`.
    - **Khách và tài khoản chưa duyệt:** vẫn một phiên trong bộ nhớ, không danh sách (#91). Nút "Đoạn chat mới" chỉ xóa phiên.
    - **Giao diện:** cột bên (≥1024px) và ngăn kéo (bottom sheet) trên điện thoại; trang Trợ lý được thiết kế lại cùng đợt. Đang nhận câu trả lời thì khóa chuyển/tạo/sửa đoạn (phải bấm Dừng trước).

## T. Admin sửa, xóa mọi mục trên Lịch (chốt 2026-10-15, hỏi đáp với người dùng)

95. **Admin sửa và xóa được cả giỗ và sinh nhật ngay tại trang Lịch**, không chỉ sự kiện chung (bổ sung #65, #75–#78; không đổi API, không đổi quyền User)
    → **Chốt:**
    - **Dữ liệu vẫn một nguồn:** giỗ và sinh nhật tiếp tục tự sinh từ hồ sơ thành viên; không có "sự kiện giỗ" riêng. Sửa/xóa từ Lịch chính là sửa/xóa ngày trong hồ sơ qua `PUT /api/members/{id}` (FE đọc hồ sơ mới nhất rồi chỉ ghi đè nhóm ngày).
    - **Sửa giỗ:** ngày mất (dương hoặc âm, cho phép chỉ ngày/tháng âm) và ngày giỗ riêng (`memorialOverride`). **Sửa sinh nhật:** ngày sinh (cho phép chỉ năm). Nơi an táng không nằm trong form này.
    - **Xóa giỗ:** xóa ngày mất và ngày giỗ riêng, thành viên vẫn còn và vẫn `isDeceased = true`. **Xóa sinh nhật:** xóa ngày sinh. Có hộp xác nhận.
    - **Nút Sửa và Xóa ở từng dòng** (Sắp tới, Lịch tháng, bảng chi tiết ngày) cho Admin; sự kiện chung có thêm nút Xóa ngay ở dòng (trước chỉ xóa được trong form sửa). User đã duyệt vẫn chỉ đề xuất sự kiện chung (#77).
    - **Không thêm giỗ/sinh nhật từ Lịch:** muốn có thì nhập ngày trong hồ sơ; nút "Thêm sự kiện" vẫn chỉ thêm sự kiện chung.

## U. Làm lại giao diện ưu tiên điện thoại (chốt 2026-11-08, hỏi đáp với người dùng)

96. **Làm lại toàn bộ giao diện theo phong cách ảnh mẫu `image/` (app Baroas Life): header nền xanh nhạt, thẻ bo tròn bóng mềm, lưới lối tắt icon, danh sách có chevron, thanh dưới chỉ đổi màu mục đang chọn** (bổ sung DESIGN.md; không đổi API, không đổi quyền)
    → **Chốt:**
    - **Chỉ lấy bố cục và cảm giác của mẫu, không lấy nội dung** (mẫu là app bán hàng: giỏ hàng, sản phẩm, điểm tích lũy không áp dụng).
    - **Màu:** giữ primary navy `#24466F` và mọi token cũ. Thêm token: nền header xanh nhạt, nền thẻ chào chuyển màu nhạt, bóng thẻ mềm hơn; tiêu đề mục trong thẻ 18px/700 màu primary. Có bản giao diện tối tương ứng.
    - **Header điện thoại:** Trang chủ (`/`) dùng header thương hiệu: logo là `favicon.svg` + chữ "Tộc Phả", **không có khẩu hiệu**. Các trang khác giữ nút quay lại + tên trang. Nút bên phải (giao diện, chuông, tài khoản/Đăng nhập) giữ nguyên.
    - **Thanh dưới:** vẫn đúng 5 mục như cũ (#88 cho khách). Bỏ tô kín nền navy; mục đang chọn có icon + chữ màu primary, chữ đậm, nền nhạt quanh icon.
    - **Trang chủ:** **thẻ chào không ảnh** (nền chuyển màu nhạt, lời chào, sự kiện gần nhất, 2 nút "Xem cây" và "Xem lịch"), không dùng ảnh minh họa; bên dưới là thẻ lưới lối tắt 4 cột (icon trong ô bo tròn + nhãn), rồi số liệu và danh sách sắp tới.
    - **Máy tính (≥768px):** đổi theo token mới (thẻ, nền, tiêu đề mục), **giữ nguyên bố cục** sidebar, header máy tính, lưới cột.
    - **Phạm vi:** mọi trang của khách, User và Admin, chia 4 đợt Claude Code (46–49 trong ROADMAP).

## V. Admin xóa và khôi phục tài khoản (chốt 2026-11-08, hỏi đáp với người dùng)

97. **Admin xóa được tài khoản User; tài khoản bị xóa chuyển vào tab "Đã xóa" của trang Người dùng, đồng thời bị khóa; Admin khôi phục được** (V22, `POST /api/admin/accounts/{id}/delete` và `/restore`, tham số `deleted` ở danh sách)
    → **Chốt:**
    - **Xóa mềm:** cột `deleted_at`, `deleted_by`. Không xóa dòng, không đổi email nên email đó không đăng ký lại được.
    - **Khóa:** tài khoản đang mở thành `LOCKED` với `lock_reason = DELETED`; đang bị khóa vì lý do khác thì giữ nguyên. Thu hồi mọi refresh token. Mọi chỗ chặn tài khoản khóa (đăng nhập, Google, refresh, cổng duyệt) tự áp dụng.
    - **Khôi phục về đúng trạng thái trước khi xóa:** xóa `deleted_at`, chỉ mở khóa khi `lock_reason = DELETED`. Duyệt, vai trò, liên kết không đổi.
    - **Chỉ xóa User:** Admin phải được gỡ quyền trước (409 `INVALID_ACCOUNT_STATE`), nên không bao giờ xóa mất Admin cuối cùng. Không tự xóa mình (409 `SELF_ACTION_FORBIDDEN`).
    - **Giữ liên kết "Tôi là ai"** khi xóa; thành viên đó vẫn bị giữ cho tới khi Admin hủy liên kết (làm được sau khi khôi phục).
    - **Tài khoản đã xóa** không hiện ở tab Chờ duyệt/Tất cả, không tính vào số chờ duyệt; mọi thao tác khác ngoài Khôi phục trả 409 `INVALID_ACCOUNT_STATE`.
    - **Giao diện:** tab thứ 3 "Đã xóa" ở trang Người dùng (luôn có, kể cả khi tắt duyệt), nút Khôi phục ngay dưới hàng; nút "Xóa tài khoản" màu đỏ ở cuối hộp chi tiết tài khoản.

## W. Admin gốc (chốt 2026-11-08, hỏi đáp với người dùng)

98. **Tài khoản có email `ROOT_ADMIN_EMAIL` là Admin gốc: luôn là Admin, Admin khác không hạ cấp được** (thay phần "chỉ nâng khi chưa có Admin" của #55; không đổi schema)
    → **Chốt:**
    - **Email:** `dientrinh2701@gmail.com`, đặt ở `ROOT_ADMIN_EMAIL` trong `.env` (dev và VPS).
    - **Luôn là Admin:** mỗi lần xác thực OTP, đăng nhập mật khẩu hoặc Google, tài khoản ACTIVE có email này được nâng lên ADMIN + APPROVED nếu chưa đủ, kể cả khi đã có Admin khác (ghi audit `ROOT_ADMIN_PROMOTE`).
    - **Được bảo vệ:** Admin khác không gỡ quyền, khóa, từ chối duyệt hay xóa được (409 `ROOT_ADMIN_PROTECTED`). Các thao tác khác (duyệt, mở khóa, gán/hủy liên kết) vẫn như cũ.
    - **Không có quyền riêng:** Admin gốc làm được đúng như mọi Admin.
    - **Giao diện:** `AccountAdminResponse.rootAdmin`; trang Người dùng hiện nhãn "Admin gốc" thay cho "Admin" và ẩn các nút bị chặn.

## X. Tạm tắt OTP khi đăng ký (chốt 2026-11-08, hỏi đáp với người dùng)

99. **Công tắc `REQUIRE_EMAIL_VERIFICATION`: tắt thì đăng ký bằng email tạo tài khoản và đăng nhập luôn, không gửi OTP** (tạm thời, chưa có nhà cung cấp email chính thức; giống cách làm của #93)
    → **Chốt:**
    - **Công tắc là biến môi trường** `REQUIRE_EMAIL_VERIFICATION` → `app.auth.require-email-verification`. Mặc định trong `application.yml` và compose là `false` (đang tắt). Đặt `true` rồi khởi động lại để bật lại OTP như cũ. Test cũ giữ `true`.
    - **Khi tắt:** `POST /api/auth/register` tạo tài khoản ACTIVE, lưu đồng ý chính sách, trả **201 `AuthResponse`** kèm refresh cookie; bật thì như cũ trả 200 `OtpSentResponse`. Vẫn giữ hạn mức theo IP.
    - **Không cần Admin duyệt:** dùng công tắc `REQUIRE_ACCOUNT_APPROVAL=false` sẵn có (#93).
    - **Quên mật khẩu vẫn dùng OTP qua email.**
    - **Giao diện:** trang Đăng ký bỏ câu mô tả; đăng ký xong vào thẳng app, không qua trang nhập mã.

## Y. Cây gia phả theo mẫu `giapha.top/demo` (chốt 2026-11-16, hỏi đáp với người dùng)

100. **Làm lại hình thức cây theo bản mẫu và bổ sung hai tính năng của mẫu (Cấu hình cây, Xưng hô)** — Đợt 50, 51
    → **Chốt:**
    - **Thẻ dọc là mặc định:** ảnh tròn 44px trên cùng (chưa có ảnh thì chữ cái đầu, nền theo tông), tên 15px/600 căn giữa tối đa 2 dòng, năm sinh–mất 13px sát đáy. Thẻ ngang 200×72 vẫn giữ làm lựa chọn.
    - **Màu theo giới tính:** Nam `--color-tree-male`, Nữ `--color-tree-female`. **Chưa điền giới tính thì dùng màu trung tính** `--color-tree-unknown`; **không đoán giới tính theo tên đệm** ("Văn"/"Thị") vì 28 thành viên seed có tên không theo quy tắc đó. **Người đã mất luôn xám** (`--color-tree-gone`, ảnh `grayscale`), đè lên màu giới tính, đúng như bản mẫu.
    - **Màu không bao giờ là tín hiệu duy nhất:** giới tính nằm trong nhãn đọc màn hình của ô, người đã mất ~~luôn có dấu ✝~~ (🔁 #101: dòng năm `sinh – mất` và ảnh xám), và có sẵn bảng màu **Trung tính** cho người khó phân biệt màu.
    - **Đường hôn nhân** màu `--color-tree-marriage` (đỏ nhạt), **nét đứt** khi vợ/chồng không kề nhau; đường cha mẹ–con giữ `--color-tree-line`. Thuật toán layout **không đổi**, chỉ đổi cách vẽ.
    - **Cấu hình cây** (lưu trên máy, khóa `tocpha.tree.view`): lọc người (Tất cả · Chỉ Nam · Chỉ huyết thống), bật-tắt ảnh / danh hiệu / năm, 5 bảng màu, 4 hình dạng thẻ. **"Chỉ Nam" vẫn giữ người chưa điền giới tính**, nếu không cây gần như trống.
    - **Giữ nguyên mọi tùy chọn sẵn có:** ngang/dọc, cỡ Nhỏ/Vừa/Lớn, kéo đổi cỡ từng ô, thu gọn nhánh, ô trống, in khổ lớn, kéo-thả chuyển nhánh.
    - **Đặt giới tính nhanh:** thêm `PATCH /api/members/{id}/gender` (chỉ Admin) thay vì gửi lại cả hồ sơ qua `PUT /api/members/{id}` — tránh ghi đè nhầm các trường khác. Không cần migration, cột `gender` đã có ở `V6__member.sql`.
    - **Ngoại lệ cỡ chữ:** chữ trong ô cây là nhãn sơ đồ phóng to thu nhỏ được (15px tên, 13px năm), **không** áp mức tối thiểu 16px của chữ nền. Ghi trong `docs/DESIGN.md` mục 6.
    - **Bản in** (`print/scene.ts`) phải đồng bộ với thẻ mới, nếu không PDF/PNG sẽ khác màn hình.
    - **Xưng hô** (Đợt 51): hàm thuần `utils/tree/kinship.ts`, tính hoàn toàn ở máy người dùng, **không có API và không có bản Java**; khách cũng dùng được (cây vốn công khai, #88). Thiếu giới tính thì trả dạng gộp ("Ông/Bà", "Anh/Chị") kèm gợi ý điền giới tính; thứ bậc anh/em lấy theo `sortOrder` trên cây.
    - **Không lấy từ mẫu:** nút "Nhập JSON" (không hợp với mô hình Admin dựng cây tay) và bộ ảnh minh họa theo giới tính/độ tuổi (giữ chữ cái đầu).

## Z. Xem cây trước khi in và dòng năm (chốt 2026-11-16, hỏi đáp với người dùng)

101. **Bỏ dấu ✝ ở dòng năm, sửa ảnh bản in, ẩn bảng tùy chọn khi xem trước** — Đợt 52 (thay một phần #100)
    → **Chốt:**
    - **Màu ô:** người đã mất **vẫn xám** như #100 (người dùng xác nhận lại sau khi thử bỏ).
    - **Dòng năm** (cây, bản in, chọn người, menu ô): đã mất `1930 – 1990`, phần chưa rõ ghi `?` (`? – 1990`, `1930 – ?`, `? – ?`; 🔁 #102, trước ghi `_`); còn sống chỉ năm sinh, chưa rõ thì để trống. Không còn dấu ✝. Việc đã mất vẫn có trong nhãn đọc màn hình của ô.
    - **Ảnh trong bản in:** tải ảnh Cloudinary bằng `fetch(..., { cache: 'reload' })` để không dính bản cache không-CORS của thẻ `<img>`; CSP thêm `https://res.cloudinary.com` vào `connect-src`.
    - **Màn Xem cây trước khi in:** bảng tùy chọn (người gốc, khổ giấy, hướng, định dạng, ảnh) **ẩn mặc định ở mọi khổ màn hình**, nút "Tùy chọn" ở chân màn để mở/đóng.

## AA. Ô dọc hẹp hơn (chốt 2026-11-16, hỏi đáp với người dùng)

102. **Thu hẹp ô dọc trên cây và bản in** — Đợt 53 (thay phần cỡ ô dọc của #100)
    → **Chốt:**
    - **Chỉ ô dọc** (mặc định): ảnh, cỡ chữ và đệm giữ như #100 (ảnh 44px, tên 15px/600 dòng 20px, năm 13px). Ô ngang 200×72 giữ nguyên.
    - **Bề rộng cố định cỡ "Bà Nguyễn"** (đủ hai chữ ngắn mỗi dòng); chỉ nới ra khi có một chữ đơn hoặc dòng năm rộng hơn. Cặp chữ dài hơn tự xuống một chữ một dòng.
    - **Tên không giới hạn số dòng**, luôn hiện đủ; mọi ô vẫn cùng cỡ, cao theo tên nhiều dòng nhất trong cây và **luôn chừa ít nhất 3 dòng** (như ô "Bà Nguyễn Thị Khương").
    - Đo chữ sau khi **chủ động tải** font Be Vietnam Pro (dải chữ tiếng Việt chỉ tải khi cần, đo bằng font dự phòng thì ô thiếu dòng).
    - **Bản in** vẽ nội dung ô ở cỡ chuẩn rồi phóng theo cỡ Nhỏ/Vừa/Lớn như màn hình (trước đây chữ tràn khi chọn Nhỏ).
    - Lần thử trước trong cùng đợt (ảnh 36px, chữ 14px, tối đa 3 dòng) đã bỏ theo ý người dùng.
    - Năm chưa rõ ghi `?` thay cho `_` (sửa #101). Còn sống chỉ năm sinh, chưa rõ thì để trống.
    - Bản in (`print/scene.ts`) dùng cùng số đo.

## AB. Xóa vĩnh viễn tài khoản đã xóa (chốt 2026-11-16, hỏi đáp với người dùng)
103. **Admin xóa vĩnh viễn tài khoản ở tab "Đã xóa"** (bổ sung #97)
    → **Chốt:**
    - Chỉ tài khoản đang ở "Đã xóa" (409 `INVALID_ACCOUNT_STATE` nếu chưa); Admin gốc vẫn được bảo vệ. `POST /api/admin/accounts/{id}/purge`, trả 204.
    - Xóa hẳn dòng `user_account` và dữ liệu riêng: refresh token, đồng ý, yêu cầu liên kết, bài khấn đã điền (FK tự xóa theo), thông báo, tùy chọn nhận, Web Push, nhật ký gửi, Trợ lý AI (tin nhắn, đoạn chat, lượt dùng), ảnh đại diện tài khoản (cả tệp Cloudinary). Module tự xóa qua `AccountPurgedEvent` phát đồng bộ trong transaction.
    - **Giữ** đề xuất đã gửi, audit (ghi `PURGE`) và dữ liệu gia phả do người đó tạo. Email được giải phóng, đăng ký lại là tài khoản mới.
    - Giao diện: nút "Xóa vĩnh viễn" (viền đỏ) cạnh "Khôi phục" ở mỗi dòng và trong hộp chi tiết, bấm mở hộp xác nhận. Không có nút xóa tất cả.

## AC. Tên hiển thị của vai trò (chốt 2026-11-16, hỏi đáp với người dùng)
104. **Đổi tên vai trò trên giao diện**
    → **Chốt:** Admin hiển thị là **"Quản trị viên"**, User hiển thị là **"Người dùng"** (không dùng "Thành viên" để khỏi lẫn với thành viên gia phả). Áp dụng cho mọi chữ người dùng thấy: huy hiệu vai trò, câu giao diện FE, thông báo lỗi và thông báo do BE trả, lời nhắc hệ thống của Trợ lý AI. Nút cấp/gỡ quyền ghi "Cấp quyền quản trị" / "Gỡ quyền quản trị". Mã `ADMIN`/`USER`, tên biến, comment, tài liệu nội bộ và mô tả OpenAPI giữ "Admin"/"User".

## AD. Vai trò Trưởng chi (chốt 2026-11-16, hỏi đáp với người dùng)
105. **Thêm vai trò thứ ba `BRANCH_HEAD`, hiển thị "Trưởng chi"** (bổ sung #54, #75–#78)
    → **Chốt:**
    - Mỗi tài khoản đúng một vai trò: Người dùng / Trưởng chi / Quản trị viên. Quản trị viên cấp (`POST /api/admin/accounts/{id}/grant-branch-head`, chỉ USER đã duyệt) và gỡ (`/revoke-branch-head`, về USER) ở trang Tài khoản; cả hai thu hồi refresh token, người đó đăng nhập lại. Cấp Quản trị viên nhận cả USER lẫn Trưởng chi; xóa mềm nhận USER và Trưởng chi.
    - "Chi" chỉ là tên gọi: **toàn cây**, không có dữ liệu chi riêng.
    - Trưởng chi được: thêm thành viên; **mọi thao tác cây** như Quản trị viên (thêm gốc/con/vợ chồng/cha mẹ, điền ô, gỡ người, xóa ô trống, di chuyển, đổi thứ tự, đổi cha/mẹ đồng hành) và đổi giới tính; sửa mọi trường (kể cả nhóm "đã mất"), người thân, ảnh đại diện và xóa mềm **hồ sơ do mình tạo** (`member.created_by`); xem SĐT/email của mọi thành viên; bản xuất Excel/PDF có cột SĐT/email.
    - Không được: quản lý tài khoản, duyệt liên kết/đề xuất, sự kiện, bài khấn, tệp chung, cài đặt, Thành viên đã xóa. Hồ sơ người khác tạo thì như Người dùng (chỉ hồ sơ của chính mình nếu đã liên kết).
    - API trả `MemberDetail.createdByMe` để giao diện biết hồ sơ do người xem tạo.
    - Lượt hỏi AI riêng `aiQuotaBranchHead` (khóa `AI_QUOTA_BRANCH_HEAD`, V23, mặc định 15) trong Cài đặt hệ thống. Cột `user_account.system_role` nới lên `VARCHAR(20)` ở V24 vì `BRANCH_HEAD` dài 11 ký tự.

## AE. Đổi vai trò bằng ô chọn (chốt 2026-11-16, hỏi đáp với người dùng)
106. **Hộp chi tiết tài khoản đổi vai trò bằng ô chọn** (thay các nút Cấp/Gỡ quyền quản trị và Trưởng chi)
    → **Chốt:**
    - Mục "Vai trò" là ô chọn gốc của trình duyệt (Người dùng / Trưởng chi / Quản trị viên) khi tài khoản đã duyệt, đang hoạt động, không phải chính mình và không phải Admin gốc; còn lại giữ huy hiệu.
    - Chọn vai trò khác thì mở hộp xác nhận chồng lên hộp chi tiết (nêu quyền của vai trò mới, người đó phải đăng nhập lại); Hủy thì ô về vai trò cũ, xong thì hộp chi tiết hiện vai trò mới.
    - API mới `PUT /api/admin/accounts/{id}/role` (`{ systemRole }`) đổi thẳng mọi chiều trong một giao dịch, giữ các chặn: tự đổi (`SELF_ACTION_FORBIDDEN`), Admin gốc (`ROOT_ADMIN_PROTECTED`), Admin cuối cùng (`LAST_ADMIN`), chưa duyệt/khóa/cùng vai trò (`INVALID_ACCOUNT_STATE`); thu hồi refresh token, audit `CHANGE_ROLE`. Bốn API cấp/gỡ cũ giữ lại nhưng giao diện không dùng nữa.

## AF. Hỏi "Tôi là ai" ngay sau khi đăng ký (chốt 2026-11-30, hỏi đáp với người dùng)
107. **Tài khoản chưa liên kết được hỏi "Tôi là ai" bằng hộp thoại mỗi lần mở app** (bổ sung #79–#82)
    → **Chốt:**
    - Duyệt tài khoản vẫn tắt bằng `REQUIRE_ACCOUNT_APPROVAL=false` (#93, đã có): đăng ký xong vào app ngay, tài khoản đang chờ được tự duyệt lúc khởi động. Không đổi gì ở phần này.
    - Hộp thoại hiện cho **mọi tài khoản đã duyệt** (kể cả Quản trị viên, Trưởng chi, tài khoản cũ) khi: chưa liên kết, không có yêu cầu đang chờ, chưa tắt nhắc. Hỏi một lần mỗi lần mở/tải lại app (trạng thái trong bộ nhớ của `AppShell`), nên đăng ký xong là hỏi ngay.
    - Nội dung: ô tìm thành viên + nút "Đây là tôi" (gửi yêu cầu như trang Tôi là ai, **vẫn cần Quản trị viên duyệt**), nút "Chưa có trong danh sách" (đóng và nhắc nhờ Quản trị viên/Trưởng chi thêm vào gia phả), nút "Để sau", ô tích "Không nhắc lại câu hỏi này".
    - Ô tích áp dụng cho cả hai nút (và nút đóng). Lưu trên server: cột `user_account.identity_prompt_dismissed` (V25), `MeResponse.identityPromptDismissed`, `POST /api/me/identity-prompt/dismiss`. Không có nút bật lại; trang Thêm > Tôi là ai vẫn dùng được bất cứ lúc nào.

## AG. Bài khấn: định dạng, ngày âm tự điền, Lưu ý, ghi chú riêng (chốt 2026-12-15, hỏi đáp với người dùng)
108. **Bài khấn theo mẫu "Bài văn khấn mẫu .docx"** (bổ sung #90)
    → **Chốt:**
    - Chữ người dùng điền vào ô và ngày âm tự điền hiện **in nghiêng, đậm vừa, màu `--color-accent-text`**, cả ở chế độ Đọc chữ to; ô chưa điền vẫn là "........" màu phụ.
    - Nội dung và Lưu ý nhận định dạng đơn giản: `**chữ đậm**`, `_chữ nghiêng_` (trong một dòng). Hiển thị bằng `features/prayer/components/PrayerText.tsx`, tách đoạn bằng hàm thuần `toPieces` ở `slots.ts`.
    - Ô tên cố định `{Ngày âm}`, `{Tháng âm}`, `{Năm âm}` luôn tự điền theo **hôm nay** (âm lịch), không có ô chọn ngày cúng (🔁 2026-12-15, bỏ ô "Ngày cúng"). Ngày ≤ 10 ghi "mùng N", tháng nhuận ghi "N nhuận", năm ghi số kèm can chi: "2026 (Bính Ngọ)". Ngày **không lưu**, mở lại là hôm nay; ba ô này không có ô gõ và không lưu vào `values`. Ô khác như `{Ngày mất}` vẫn do người dùng gõ.
    - Khối **Lưu ý** do Admin soạn (`prayer.notes`, ≤ 10.000 ký tự, không bắt buộc), mọi người xem, hiện dưới bài khấn (không hiện ở Đọc chữ to).
    - **Ghi chú riêng** mỗi người (`prayer_fill.note`, ≤ 2.000 ký tự), thẻ cuối trang, có nút Lưu riêng nhưng lưu chung với thông tin đã điền (cùng quy tắc #90: tài khoản đã duyệt lưu server chỉ chính chủ, khách lưu trên máy dưới khóa `{note}` trong mục của bài, chuyển vào tài khoản khi đăng nhập). Không gửi lên AI.
    - Nhập sẵn 16 bài từ file mẫu bằng Flyway V27 (chỉ chèn khi chưa có bài cùng tiêu đề); mục 8 "Chuẩn bị lễ cúng giao thừa" gộp vào Lưu ý của hai bài giao thừa (lễ vật theo cột ngoài trời / trong nhà + trình tự). Bảng "Trình tự đi lễ chùa" và lưu ý đi lễ chùa gắn vào Lưu ý của bài 1–4. Câu chữ giữ nguyên văn (kể cả "dòng họ Nguyễn Nhân", "họ Nguyễn, họ Dương" ở bài rằm, mùng 1); tiêu đề đổi từ chữ in hoa sang chữ thường.

## AH. Bố cục bài khấn theo file Word: căn lề, cách đoạn, bảng Trình tự, khung Lưu ý (chốt 2026-12-16, hỏi đáp với người dùng)
109. **Bài khấn trình bày như "Bài văn khấn mẫu .docx"** (bổ sung #108)
    → **Chốt:**
    - Mỗi dòng là một đoạn. Ký hiệu đầu dòng: `>> ` căn giữa, `<< ` căn trái, `- ` thụt lề 2em; không ký hiệu thì căn đều hai bên. Dòng liền nhau cách 0,3em, có dòng trống ở giữa thì cách 0,6em; giãn dòng 1,6. Áp dụng cho cả nội dung, Lưu ý và chế độ Đọc chữ to. Bỏ dấu • ở các dòng "Kính lạy" cho giống Word.
    - Lưu ý: `## Tên mục` là tiêu đề đỏ đậm (`--color-prayer-heading`); các dòng bắt đầu bằng `|` liền nhau là một bảng, hàng đầu là tiêu đề cột (nền `--color-prayer-table-head`, viền `--color-prayer-table`), cột có mọi ô ≤ 8 ký tự thì căn giữa. Mỗi nhóm chữ thường (cách nhau bằng dòng trống) nằm trong khung viền vàng nền kem (`--color-prayer-note`), dòng `- ` có dấu •. Tiêu đề và bảng nằm ngoài khung. Không đổi API hay DB, phần "Trình tự" viết trong Lưu ý.
    - Hiển thị bằng `PrayerText` (`variant="notes"` cho Lưu ý), tách khối bằng hàm thuần `toBlocks` ở `slots.ts`.
    - Flyway V28 viết lại nội dung và Lưu ý của 16 bài theo Word, **chỉ bài còn nguyên như V27** (so SHA-256 sau khi bỏ CR); bài Admin đã sửa tay thì giữ. Bài 1–4 có bảng "TRÌNH TỰ ĐI LỄ CHÙA"; hai bài giao thừa có bảng "CHUẨN BỊ LỄ CÚNG GIAO THỪA" (Lễ vật | Ngoài trời | Trong nhà, thay cho hai danh sách riêng của V27) và mục "TRÌNH TỰ THỰC HIỆN LỄ GIAO THỪA"; bài gia tiên mùng 1 Tết có mục "Lễ vật cúng sáng mùng 1 Tết" và "Thứ tự hành lễ".

## AI. Bài khấn: ô dùng chung giữa các bài, trình soạn kiểu Word (chốt 2026-12-20, hỏi đáp với người dùng)
110. **Thông tin đã điền dùng chung cho mọi bài; nội dung, Lưu ý và ghi chú riêng soạn bằng trình soạn có định dạng** (🔁 thay phần "điền riêng từng bài" của #90; 🔁 thay cú pháp `**`, `_`, `>>`, `<<`, `- `, `##`, `|` và khung Lưu ý tự động của #108, #109)
    → **Chốt:**
    - **Ô dùng chung:** mọi ô **cùng tên** dùng chung một giá trị ở mọi bài của một người (điền `{Tín chủ}` ở bài này thì bài khác có `{Tín chủ}` hiện luôn). Muốn ô riêng từng bài thì Admin đặt tên khác. Ba ô ngày âm vẫn tự điền, không lưu (#108). **Ghi chú riêng vẫn theo từng bài.**
    - **Lưu:** tài khoản đã duyệt lưu server một bộ giá trị theo tài khoản (bảng mới, chỉ chính chủ đọc/ghi như #90); khách và tài khoản chưa duyệt lưu trên máy một bộ chung. API giữ `GET/PUT /api/prayers/{id}/fill`: GET trả mọi giá trị chung + ghi chú của bài; PUT chỉ đặt/xóa (giá trị rỗng = xóa) các ô **có trong bài đó** và ghi chú của bài.
    - **Dữ liệu cũ:** gộp các giá trị đã điền riêng từng bài thành bộ chung, trùng tên thì lấy **bản lưu gần nhất** (`updated_at`). Trên máy không có giờ lưu nên bài ghi sau đè bài ghi trước. Chuyển vào tài khoản khi đăng nhập (#90) gộp bộ chung trên máy đè lên server, ghi chú theo từng bài.
    - **Trình soạn kiểu Word** (Tiptap) cho **Nội dung, Lưu ý (Admin) và Ghi chú riêng (mọi người)**. Thanh công cụ: đậm, nghiêng, gạch chân, gạch ngang, chỉ số trên/dưới, xóa định dạng; căn trái/giữa/phải/đều; font chữ (danh sách cố định có font dự phòng: Be Vietnam Pro, Times New Roman → serif, Arial → sans-serif); cỡ chữ (danh sách cố định, lưu theo `em` để nút A−/A+ và Đọc chữ to vẫn phóng to được); màu chữ và tô nền từ **bảng ~10 màu có sẵn** (đọc được ở cả chế độ sáng/tối và khi in, không có ô chọn màu tự do); kẻ bảng (thêm/xóa hàng cột, gộp ô); gạch đầu dòng, đánh số, thụt lề, giãn dòng. Trên điện thoại thanh công cụ cuộn ngang.
    - **Dán từ Word giữ định dạng** mà trình soạn hỗ trợ; phần không hỗ trợ (ảnh, hộp chữ…) bỏ đi.
    - **Ô trống** vẫn gõ `{Tên ô}`, thêm nút **"Chèn ô"** gợi ý các tên ô đã dùng ở mọi bài (và ba ô ngày âm) để tên khớp nhau. Một ô phải gõ liền một kiểu định dạng mới nhận ra. Chỉ nội dung và Lưu ý có ô; ghi chú riêng không có ô.
    - **Hiển thị đúng như soạn:** bỏ khung vàng, tiêu đề đỏ và bảng tự tô của #109; chỉ còn một khung nhẹ bao cả khối Lưu ý. Chữ đã điền và ngày âm vẫn in nghiêng, đậm vừa, màu nhấn (#108). Áp dụng cả Đọc chữ to.
    - **Lưu dạng HTML** trong `prayer.content`, `prayer.notes`, `prayer_fill.note`. Backend lọc bằng **jsoup** theo danh sách thẻ cho phép (đoạn, xuống dòng, đậm/nghiêng/gạch, sub/sup, span, mark, danh sách, bảng) và chỉ giữ các thuộc tính CSS cho phép (`text-align`, `color`, `background-color`, `font-family`, `font-size`, `line-height`, `margin-left`) với giá trị hợp lệ; frontend dựng lại HTML đã lọc thành phần tử React (không `dangerouslySetInnerHTML`). Giới hạn tính theo độ dài HTML.
    - **Chuyển bài cũ:** migration đổi nội dung, Lưu ý (cú pháp #108/#109) và ghi chú riêng (chữ thường) của mọi bài sang HTML, giữ vẻ ngoài gần như cũ (căn lề, đậm/nghiêng, tiêu đề mục chữ đỏ đậm, bảng có hàng tiêu đề tô nền).
    - **Chi tiết chốt khi làm Đợt 56 (2026-12-20, hỏi đáp với người dùng):** giới hạn độ dài HTML Nội dung 60.000, Lưu ý 40.000, Ghi chú riêng 10.000 (cột `MEDIUMTEXT`/`TEXT`). Dán từ Word: màu ngoài bảng màu bị bỏ (về màu mặc định), cỡ chữ và thụt lề tính bằng pt/cm bị bỏ (dùng cỡ, lề mặc định). Chuyển bài cũ: mỗi dòng một đoạn, bỏ dòng trống, mọi đoạn cách 0,5em. Bảng màu lưu mã hex bản sáng, giao diện đổi sang biến CSS có bản tối. `PUT …/fill`: `note` là `null` thì giữ nguyên ghi chú (để chuyển dữ liệu trên máy không xóa ghi chú cũ).

## Việc còn chờ
- Nhà cung cấp email OTP chính thức.
- Chính sách bảo mật: bản nháp cần người có trách nhiệm pháp lý duyệt. Cần cập nhật khi duyệt: Trợ lý AI nay mở cho khách (#91) và giọng nói do trình duyệt xử lý (#92).

