Nguồn: skill ui-ux-pro-max + docs/theme.png

# DESIGN — Hệ thống giao diện

> Ảnh `docs/theme.png` là một dashboard giáo dục, nên chỉ lấy **phong cách** (navy + xanh dương, thẻ bo tròn gần như phẳng), không lấy nội dung.
> Skill ui-ux-pro-max đối chiếu: phong cách *Minimalism*, font Be Vietnam Pro, icon lucide, kiểm tra tương phản ≥ 4.5:1, focus nhìn thấy được, tôn trọng `prefers-reduced-motion`.
> Giao diện sáng là mặc định; có thêm giao diện tối (bảng ghi đè `:root.dark` trong `src/index.css`, đổi ở nút trên header và trang Cài đặt; DECISIONS #36 đã đổi 2026-09-26). Ưu tiên điện thoại. WCAG AA, chữ nền tối thiểu 16px.

## 1. Token màu

Định nghĩa trong `apps/frontend/src/index.css` bằng `@theme` của Tailwind 4 và map sang biến CSS của shadcn (mục 8). **Cấm viết mã hex trong component.**

| Nhóm | Token | Hex | Dùng cho |
|---|---|---|---|
| Nền | `--color-bg` | `#EEF3F8` | Nền trang (xám xanh nhạt) |
| | `--color-surface` | `#FFFFFF` | Thẻ, sidebar, header, modal |
| | `--color-surface-muted` | `#F5F7FA` | Ô con trong thẻ, hàng xen kẽ, nền input |
| | `--color-border` | `#E3E8EF` | Viền thẻ, đường kẻ |
| Primary | `--color-primary` | `#24466F` | Thẻ nhấn navy, nút chính, mục menu đang chọn |
| | `--color-primary-hover` | `#1B3658` | Hover/active của primary |
| | `--color-primary-fg` | `#FFFFFF` | Chữ trên nền primary |
| Secondary | `--color-secondary` | `#E4ECF6` | Nền nút phụ, chip, tab đang chọn |
| | `--color-secondary-hover` | `#D3E0F0` | Hover của secondary |
| | `--color-secondary-fg` | `#24466F` | Chữ trên nền secondary |
| Accent | `--color-accent` | `#1C9BE6` | Thanh tiến độ, icon, focus ring, chấm "sinh nhật". **Không dùng cho chữ nhỏ trên nền trắng** |
| | `--color-accent-text` | `#0B6FB3` | Link, chữ có màu nhấn |
| Neutral | `--color-text` | `#0F1B2D` | Chữ chính |
| | `--color-text-muted` | `#5B6B7F` | Chữ phụ (≥ 4.5:1 trên nền trắng) |
| | `--color-deceased` | `#9AA5B1` | Viền ô cây và chữ phụ của người đã mất |
| | `--color-tree-line` | `#7A8EA8` (tối `#8A9FBB`, hôn nhân tối `#EC9A95`) | Đường nối trên cây (hôn nhân, cha mẹ–con), nét 2px, luôn vẽ đủ (không ẩn khi ra ngoài khung nhìn). **Giao diện tối (2026-11-17):** ô cây vẫn nền sáng chữ đậm (lớp `.tree-light` dùng lại token sáng, chữ năm `#46566A`), bản in luôn nền sáng; nhãn "Đời" nền `--color-secondary` |
| Ô cây (#100) | `--color-tree-male` / `-bg` | `#6F9BD1` / `#E2ECF8` | Viền / nền ô của thành viên Nam còn sống |
| | `--color-tree-female` / `-bg` | `#D98BA8` / `#FAE4EC` | Viền / nền ô của thành viên Nữ còn sống |
| | `--color-tree-unknown` / `-bg` | `#B9C5D4` / `#FFFFFF` | Chưa điền giới tính (mặc định của cây) |
| | `--color-tree-gone` / `-bg` | `#9AA5B1` / `#F1F4F7` | Đã mất — xám, đè lên màu giới tính |
| | `--color-tree-marriage` | `#D06E69` | Đường hôn nhân (nét đứt khi vợ/chồng không kề nhau) |
| Trạng thái | `--color-success` / `-bg` | `#1F7A45` / `#E6F6EC` | Badge "Còn sống", "Đã duyệt" |
| | `--color-warning` / `-bg` | `#9A5B00` / `#FFF4DE` | Badge "Chờ duyệt", cảnh báo xung đột |
| | `--color-danger` / `-bg` | `#C5221F` / `#FDECEA` | Lỗi, nút Xóa/Khóa |
| Mẫu điện thoại (#96) | `--color-header` | `#D6E6F5` (tối `#172539`) | Nền header (cả điện thoại và máy tính) |
| | `--color-hero-from` / `--color-hero-to` | `#D9E8F7` → `#F7FAFD` (tối `#1E3352` → `#16202F`) | Nền chuyển màu nhạt của thẻ chào Trang chủ (`bg-linear-to-br from-hero-from to-hero-to`) |
| Bài khấn (#110) | `--color-prayer-table` / `-head` | `#A88A4A` / `#F3E6C8` (tối `#8F7640` / `#352C1A`) | Bảng trong bài/Lưu ý (`.prayer-doc`): viền vàng nâu 1px, ô tiêu đề (`th`) nền vàng nhạt chữ đậm. Lưu ý nằm trong một khung nhẹ (viền `--color-border`, nền `--color-surface-muted`) |
| | `--prayer-*`, `--prayer-hl-*` | 10 màu chữ, 8 màu tô nền (bảng ở `features/prayer/richText.ts`) | Bảng màu của trình soạn bài khấn. Bài lưu mã hex bản sáng; `PrayerText` đổi sang biến CSS, `:root.dark` có bản đổi sắc nên đọc được ở chế độ tối. Vùng soạn (`.prayer-paper`) luôn nền sáng như trang giấy Word |

**Màu theo loại sự kiện.** Luôn kèm icon hoặc chữ, không phân biệt bằng màu đơn thuần:

| Loại | Token | Hex | Icon lucide |
|---|---|---|---|
| Giỗ | `--color-event-memorial` | `#6D4AA8` | `flame` |
| Sinh nhật | `--color-event-birthday` | `#1C9BE6` | `cake` |
| Sự kiện chung | `--color-event-custom` | `#C77700` | `calendar-heart` |

**Bảng màu ô cây (#100).** Người xem chọn 1 trong 5 bảng ở hộp **Cấu hình cây**; lựa chọn lưu trên máy
(`localStorage`), không lên máy chủ. Mỗi bảng chỉ định nghĩa lại 4 biến Nam/Nữ qua thuộc tính
`data-tree-palette` đặt trên khung sơ đồ — `unknown`, `gone`, `marriage` giữ nguyên ở mọi bảng.

| Bảng | `data-tree-palette` | Nam (viền / nền) | Nữ (viền / nền) |
|---|---|---|---|
| Cổ điển (mặc định) | `classic` | `#6F9BD1` / `#E2ECF8` | `#D98BA8` / `#FAE4EC` |
| Trung tính | `neutral` | `#7C96AE` / `#E6EBF1` | `#9C93B8` / `#ECEAF4` |
| Ấm áp | `warm` | `#D1A24A` / `#FBF0D9` | `#DE8F7A` / `#FBE6DF` |
| Rừng xanh | `forest` | `#5E9E74` / `#E1F0E6` | `#9B8AC4` / `#EDE8F7` |
| Hoàng gia | `royal` | `#7C83D4` / `#E6E8FA` | `#D4799B` / `#FAE1EA` |

**Hình dạng ô cây.** Bốn mức bo góc, cũng chọn trong hộp Cấu hình cây: Vuông `0`, Vừa `6px`,
Bo góc `12px` (mặc định, bằng `--radius-field`), Tròn `28px`.

> **Màu không bao giờ là tín hiệu duy nhất.** Giới tính luôn có mặt trong nhãn đọc màn hình của ô
> ("Nguyễn Văn An, Nam, Đời 04"), người đã mất có dòng năm `sinh – mất` (chưa rõ ghi `?`) và ảnh xám (#101). Bảng **Trung tính** dành cho
> người khó phân biệt màu.

## 2. Chữ

- Font: **Be Vietnam Pro** (Google Fonts, weight 400/500/600/700, `display=swap`), fallback `system-ui, sans-serif`.
- Icon: **lucide** (SVG), không dùng emoji làm icon. Icon đứng một mình phải có `aria-label`.

| Vai trò | Cỡ (px) | Weight | Line-height |
|---|---|---|---|
| Chú thích, nhãn nhỏ | 14 | 400/500 | 1.5 |
| Chữ nền, input, nút | 16 | 400/500/600 | 1.5 |
| Tiêu đề thẻ | 18 | 600 | 1.25 |
| Tiêu đề trang | 20 (mobile) / 24 (desktop) | 700 | 1.25 |
| Số liệu lớn dashboard | 32 | 700 | 1.25 |

Số đếm (đếm ngược, thống kê) dùng `font-variant-numeric: tabular-nums`.

## 3. Khoảng cách, bo góc, bóng

- **Spacing** theo bội số của 4: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64`. Padding thẻ `16px` (mobile), `24px` (≥768px). Khe giữa các thẻ `16px`.
- **Bo góc:** thẻ lớn `16px`, ô con và input `12px`, nút `10px`, badge/chip `9999px`.
- **Bóng:** `--shadow-card: 0 2px 12px rgb(36 70 111 / 0.08)` (tối `0 2px 12px rgb(0 0 0 / 0.35)`): bóng mềm, lan rộng, nhạt theo ảnh mẫu `image/` (DECISIONS #96). Modal và popover dùng `--shadow-overlay: 0 8px 24px rgb(15 27 45 / 0.16)`.
- Vùng chạm tối thiểu **44×44px**, khoảng cách giữa hai vùng chạm ≥ 8px.
- Focus ring `2px` màu `--color-accent`, offset `2px`. Không bao giờ bỏ outline.

## 4. Breakpoint và bố cục

| Tên | Từ | Bố cục |
|---|---|---|
| (mặc định) | 0 | Một cột, header gọn, thanh điều hướng dưới |
| `md` | 768px | Sidebar thu 72px (chỉ icon), lưới 2 cột |
| `lg` | 1024px | Sidebar 240px, lưới 12 cột |
| `xl` | 1280px | Nội dung tối đa `1200px`, căn giữa |

- **Máy tính (≥1024px):** sidebar trắng rộng 240px bên trái (logo, menu có icon, mục đang chọn nền primary chữ trắng). Header trên nội dung: nút quay lại, tiêu đề + breadcrumb, ô tìm kiếm, chuông, avatar và vai trò.
- **Điện thoại (<768px):** header nền `--color-header`; Trang chủ dùng header thương hiệu (logo `favicon.svg` + "Tộc Phả"), trang khác là quay lại + tên trang; bên phải giữ nút giao diện, chuông, tài khoản/Đăng nhập. **Thanh điều hướng dưới** đúng 5 mục: Tổng quan · Cây · Thành viên · Sự kiện · Thêm (khách: mục cuối là Đăng nhập). Chừa `env(safe-area-inset-bottom)`. Chi tiết ở mục 9.
- **Máy tính (≥768px):** đổi theo token mới (nền header, bóng thẻ, tiêu đề mục) nhưng **giữ nguyên bố cục** sidebar, header, lưới cột (DECISIONS #96).
- Kiểm tra mọi màn hình ở 375px và 1280px, không cuộn ngang.

## 5. Chuyển động

- Thời lượng `150–250ms`, easing `ease-out` khi vào, `ease-in` khi ra (ra nhanh hơn vào). Chỉ animate `opacity` và `transform`.
- Nút và mọi phần tử bấm được có `cursor-pointer` và trạng thái hover/active rõ ràng.
- Bắt buộc `@media (prefers-reduced-motion: reduce)` tắt animation.

## 6. Thành phần chính

Dùng shadcn/ui làm nền, chỉnh theo token ở trên.

| Thành phần | Quy cách |
|---|---|
| **Button** | Cao 44px, bo 10px, chữ 16px/600. `primary`: nền `--color-primary`, chữ `--color-primary-fg`. `secondary`: nền `--color-secondary`. `ghost`: trong suốt, hover `--color-surface-muted`. `danger`: nền `--color-danger`. Disabled giảm opacity 50%, kèm spinner khi đang gửi. |
| **Input / Select** | Cao 44px, bo 12px, nền `--color-surface-muted`, viền `--color-border`. Nhãn luôn hiện phía trên (không dùng placeholder thay nhãn). Lỗi: viền `--color-danger` + thông báo ngay dưới trường. Có dòng gợi ý (helper) khi cần. Mục `<option>` của danh sách thả xuống gốc luôn nền `--color-surface`, chữ `--color-text` (đặt chung ở `index.css`), để giao diện tối không ra chữ sáng trên nền trắng. |
| **Card** | Nền `--color-surface`, bo 16px, `--shadow-card`, viền `--color-border` 1px. Biến thể `card-primary` (navy, chữ trắng) cho thẻ hồ sơ. Thẻ có tiêu đề mục dùng `SectionCard` (mục 9). |
| **Table** (≥768px) | Header nền `--color-surface-muted`, chữ 14px/600 muted. Hàng cao ≥ 48px, xen kẽ `--color-surface-muted`. Dưới 768px chuyển thành danh sách thẻ (IDEA §6.3). |
| **Modal / Sheet** | Desktop: modal giữa màn hình, rộng tối đa 480px, bo 16px, `--shadow-overlay`. Mobile: bottom sheet bo góc trên 16px. Có nút đóng ≥ 44px, khóa cuộn nền, trả focus về nút mở, đóng bằng `Esc`. |
| **Toast** | Sonner (`components/ui/sonner.tsx`), giữa phía trên màn hình (không đè thanh điều hướng dưới), bo 12px, chữ 16px, có nút đóng. Thành công: nền `--color-success-bg`, chữ `--color-success`; lỗi: nền `--color-danger-bg`, chữ `--color-danger`. Mọi thao tác ghi đều báo thành công/thất bại qua toast (gắn chung ở `services/queryClient.ts`, câu riêng đặt ở `meta.successMessage` của mutation); thao tác đã có phản hồi trên màn hình (gửi tin cho Trợ lý, đánh dấu đã đọc) đặt `meta.silent`, lỗi đã gán vào ô của form thì không báo lặp. |
| **Hỏi lại** | Đăng xuất và mọi thao tác xóa/gỡ/hủy đều qua `ConfirmDialog` trước khi gửi (nút xác nhận `danger`). |
| **Nav (sidebar)** | Mục cao 44px, icon lucide 20px + chữ 16px. Đang chọn: nền `--color-primary`, chữ trắng. Thu 72px ở `md` (chỉ icon, có `aria-label`/tooltip). |
| **Nav (bottom bar)** | 5 mục, icon 24px + nhãn 12px, mỗi mục ≥ 44px. Mục đang chọn **không tô kín**: icon + chữ màu `--color-primary`, chữ 600, nền `--color-secondary` bo tròn quanh icon (mục 9). |
| **Badge** | Viên thuốc, chữ 14px/500, cặp màu `-bg` + màu chữ tương ứng của trạng thái. Luôn có chữ, không chỉ màu. |
| **Thẻ hồ sơ (chi tiết member)** | Thẻ primary navy, avatar vuông bo 16px, badge trạng thái góc trên trái, tên chữ trắng đậm, dòng phụ: năm sinh – năm mất và đời. Bên dưới là các ô trắng lồng trong thẻ, mỗi ô một dòng liên hệ có icon tròn (SĐT, email, nơi chôn cất). |
| **Thẻ số liệu (dashboard)** | Ô `--color-surface-muted` bo 12px trong `SectionCard` "Gia phả", nhãn muted 14px, số 24px (32px ở máy tính). Biểu đồ dùng Recharts theo skill dataviz, không dựa vào màu đơn thuần. |
| **Nút thành viên trên cây** | **Hai kiểu, đổi ở thanh công cụ.** *Kiểu dọc (mặc định, #100, hẹp theo #102):* ảnh tròn 44px trên cùng (không có ảnh thì chữ cái đầu, nền theo giới tính), tên 15px/600 dòng 20px căn giữa, mỗi dòng rộng cỡ "Bà Nguyễn", không giới hạn số dòng; năm sinh – năm mất 13px muted sát đáy; cỡ ô do đo chữ mà ra (rộng khoảng 100px ở cỡ Vừa). *Kiểu ngang:* rộng 200px, cao 72px, avatar 40px bên trái, tên + năm bên phải. Nền và viền theo **tông ô**: Nam `--color-tree-male`, Nữ `--color-tree-female`, chưa điền giới tính `--color-tree-unknown`, **đã mất `--color-tree-gone` (đè lên màu giới tính) + ảnh `grayscale`; dòng năm `1930 – 1990`, chưa rõ ghi `?` (#101, #102)**. Bo góc theo hình dạng đã chọn (mặc định 12px). Nhãn đặc biệt hiện dạng badge; bỏ được bằng Cấu hình cây cùng với ảnh và năm. Đang chọn: viền `--color-accent` 2px. Đường nối cha mẹ–con `--color-tree-line`, đường hôn nhân `--color-tree-marriage`, đều nét 2px. Toàn bộ nút là vùng bấm. Ô trống: viền đứt, nền `--color-surface-muted`, chữ "Ô trống". Nhãn đặc biệt và "Tôi" là thẻ nhỏ đè lên viền trên của ô. Cột "Đời 01…N" cố định bên trái sơ đồ, nhãn dạng viên thuốc nền `--color-surface` có viền và đổ bóng, chữ 14px/700 muted. Nút "+" của Admin (máy tính): chấm tròn 24px trên viền ô, vùng bấm nới ra 40px; điện thoại thêm qua menu của ô. **Ngoại lệ cỡ chữ:** chữ bên trong ô cây là nhãn sơ đồ phóng to thu nhỏ được (15px tên, 13px năm), không áp mức tối thiểu 16px của chữ nền. |
| **Lịch tháng** | Ô ngày: số dương 16px, số âm 13px muted, chấm màu theo loại sự kiện. Mobile: danh sách theo tuần, mỗi sự kiện chấm màu + tên. Chú giải: chấm màu + chữ, không icon. |
| **Hàng sự kiện** | Ô số ngày bên trái rộng 64px bo 12px: số 24px/700 + "ngày nữa"/"ngày trước" 14px (nền `--color-secondary`; hôm nay nền primary chữ "Hôm nay"; ngày mai chỉ ghi "Ngày mai"; đã qua nền surface-muted chữ muted). Giữa: tên 16px/600, dòng loại 14px/500 có chấm màu 10px ("Giỗ lần thứ 5", "Tròn 70 tuổi" hoặc tên loại), dòng ngày dương – âm muted, ghi chú tối đa 2 dòng. Không badge. Nút Sửa ghost màu muted; nút Xóa luôn màu danger, hover nền `--color-danger-bg`. Ô số ngày + phần chữ là một nút mở hộp **"Chi tiết sự kiện"** (`OccurrenceDetailDialog`, bottom sheet ở điện thoại): ô số ngày + tên 18px/700 + dòng loại; bảng Dương lịch, Âm lịch, Ghi chú đầy đủ; hàng nút chia đều: Xem hồ sơ (giỗ, sinh nhật), Sửa (outline), Xóa (danger) theo quyền. Trang Tổng quan dùng chung hộp này (không có Sửa/Xóa). Chip lọc và tiêu đề thẻ ở trang Sự kiện không có icon. |
| **Trạng thái rỗng** | Icon lucide lớn + một câu ngắn + một nút hành động gợi ý. |

## 7. Văn phong UI

- Tiếng Việt, xưng hô trung tính, câu ngắn. Nút dùng động từ: "Lưu", "Thêm con", "Gửi đề xuất".
- Ngày viết `dd/MM/yyyy`. Ngày âm ghi rõ, ví dụ "12/3 âm" hoặc "12/3 (nhuận) âm".
- Lỗi đặt cạnh trường sai, nói rõ cách sửa. Không dùng thông báo chung chung.

## 8. Mã dùng ngay

### 8.1 Tailwind 4 — `@theme` (đặt trong `src/index.css`)

```css
@import url("https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap");
@import "tailwindcss";

@theme {
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;

  --color-bg: #EEF3F8;
  --color-surface: #FFFFFF;
  --color-surface-muted: #F5F7FA;
  --color-border: #E3E8EF;
  --color-primary: #24466F;
  --color-primary-hover: #1B3658;
  --color-primary-fg: #FFFFFF;
  --color-secondary: #E4ECF6;
  --color-secondary-hover: #D3E0F0;
  --color-secondary-fg: #24466F;
  --color-accent: #1C9BE6;
  --color-accent-text: #0B6FB3;
  --color-text: #0F1B2D;
  --color-text-muted: #5B6B7F;
  --color-deceased: #9AA5B1;
  --color-tree-line: #7A8EA8;
  --color-tree-male: #6F9BD1;
  --color-tree-male-bg: #E2ECF8;
  --color-tree-female: #D98BA8;
  --color-tree-female-bg: #FAE4EC;
  --color-tree-unknown: #B9C5D4;
  --color-tree-unknown-bg: #FFFFFF;
  --color-tree-gone: #9AA5B1;
  --color-tree-gone-bg: #F1F4F7;
  --color-tree-marriage: #D06E69;
  --color-success: #1F7A45;
  --color-success-bg: #E6F6EC;
  --color-warning: #9A5B00;
  --color-warning-bg: #FFF4DE;
  --color-danger: #C5221F;
  --color-danger-bg: #FDECEA;
  --color-event-memorial: #6D4AA8;
  --color-event-birthday: #1C9BE6;
  --color-event-custom: #C77700;
  --color-header: #D6E6F5;
  --color-hero-from: #D9E8F7;
  --color-hero-to: #F7FAFD;
  --color-prayer-table: #A88A4A;
  --color-prayer-table-head: #F3E6C8;

  --radius-button: 10px;
  --radius-field: 12px;
  --radius-card: 16px;
  --shadow-card: 0 2px 12px rgb(36 70 111 / 0.08);
  --shadow-overlay: 0 8px 24px rgb(15 27 45 / 0.16);

  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}

@layer base {
  body { background: var(--color-bg); color: var(--color-text); font-family: var(--font-sans); font-size: 16px; line-height: 1.5; }
  :focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
  }
}
```

### 8.2 Biến CSS của shadcn (map sang token trên)

```css
:root {
  --background: var(--color-bg);
  --foreground: var(--color-text);
  --card: var(--color-surface);
  --card-foreground: var(--color-text);
  --popover: var(--color-surface);
  --popover-foreground: var(--color-text);
  --primary: var(--color-primary);
  --primary-foreground: var(--color-primary-fg);
  --secondary: var(--color-secondary);
  --secondary-foreground: var(--color-secondary-fg);
  --muted: var(--color-surface-muted);
  --muted-foreground: var(--color-text-muted);
  --accent: var(--color-secondary);
  --accent-foreground: var(--color-secondary-fg);
  --destructive: var(--color-danger);
  --border: var(--color-border);
  --input: var(--color-border);
  --ring: var(--color-accent);
  --radius: 12px;
}
```

## 9. Mẫu điện thoại (DECISIONS #96, Đợt 46)

Lấy bố cục và cảm giác của 5 ảnh mẫu trong `image/` (header nền xanh nhạt, thẻ bo tròn bóng mềm, lưới lối tắt icon, danh sách có chevron), **không lấy nội dung** (giỏ hàng, sản phẩm, điểm). Thành phần dùng chung ở `src/components/shared/`, chỉ thêm khi ≥ 2 trang dùng.

| Thành phần | Quy cách |
|---|---|
| **Header** (`layout/Header.tsx`) | Nền `--color-header`, viền dưới mờ. Điện thoại ở `/`: logo `favicon.svg` 36px + "Tộc Phả" (20px/700 primary), **không khẩu hiệu**; tên trang vẫn có `h1` cho trình đọc màn hình. Trang khác: quay lại + tên trang. Máy tính giữ bố cục cũ. |
| **Thanh dưới** (`layout/BottomNav.tsx`) | Nền `--color-surface`, viền trên. Mục đang chọn: icon trong viên thuốc 56×32px nền `--color-secondary`, icon + chữ `--color-primary`, chữ 600. Mục khác: `--color-text-muted`, chữ 500. Mỗi mục cao ≥ 56px. |
| **`SectionCard`** | Thẻ (Card) có tiêu đề mục **18px/700 màu primary** (icon 20px tùy chọn bên trái) và link "Xem tất cả" + chevron tùy chọn bên phải (`moreTo`), chữ 14px `--color-accent-text`, vùng chạm 44px; hoặc nút tự vẽ (`action`, ví dụ "Thêm", tháng trước/sau). Padding 16px (24px ở ≥768px). Thẻ con bên trong thì bỏ bóng (danh sách ngăn bằng đường kẻ, khối viền `rounded-field`), không lồng thẻ có bóng. |
| **`FilterBar`** | Thanh lọc trong một thẻ (Thành viên, Sự kiện): điện thoại là ô tìm rồi **hàng chip cuộn ngang trong thẻ** (Sự kiện: chip không icon) (chip `shrink-0`, giữ đủ chữ, trang không cuộn ngang); từ 768px tất cả một hàng, chip rộng cố định. |
| **`ListRow`** / **`ListGroup`** | Dòng cao ≥ 56px: icon 24px primary (hoặc phần tử `leading`) · nhãn 16px/500 + mô tả 14px muted · chevron phải (hoặc `trailing`). Có `to`/`onClick` thì cả dòng bấm được, hover `--color-surface-muted` bo 12px. Nhiều dòng bọc trong `ListGroup` (một thẻ), ngăn bằng đường kẻ `--color-border` thụt theo lề nội dung. |
| **`IconTile`** | Ô lối tắt: icon 24px trong ô 48px bo 12px nền `--color-secondary` + nhãn 14px/500 tối đa 2 dòng, căn giữa. Đặt trong lưới **4 cột** của một `SectionCard`. `count` > 0 thì có chấm số (nền `--color-warning-bg`, chữ `--color-warning`, viền surface 2px) ở góc trên phải ô icon, kèm chữ ẩn cho trình đọc màn hình. Kiểu `boxed` (trang Thêm): mỗi ô là thẻ nhỏ viền `--color-border`, nền surface, bo `--radius-card`, đổ bóng card, hover viền accent. |
| **`BrandHeader`** | Header của các trang ngoài AppShell (đăng nhập, đăng ký, OTP, quên mật khẩu, chờ duyệt, không được duyệt, chính sách): nền `--color-header`, logo `favicon.svg` 36px + "Tộc Phả" 20px/700 primary, không khẩu hiệu; trang đăng nhập cho logo là link về Trang chủ. |
| **`StickyActions`** | Thanh nút dính ngay trên thanh dưới ở điện thoại (`sticky`, nền surface, viền trên, các nút chia đều chiều ngang); máy tính cũng dính đáy (`bottom-4`), thành thẻ nổi (surface, viền, `shadow-card`) căn phải. Đặt ở cuối nội dung trang. Trong hộp thoại (bottom sheet) dùng `inSheet`: dính đáy sheet ở mọi khổ. |
| **Thẻ chào (Trang chủ)** | Không ảnh. Nền chuyển màu `--color-hero-from` → `--color-hero-to`, lời chào 24px/700 primary (theo tên tài khoản, khách chỉ "Xin chào") + một câu phụ, ô "Sự kiện gần nhất" nền surface 80% (icon loại, tên, ngày dương/âm, số ngày còn lại), 2 nút "Xem cây" (primary) và "Xem sự kiện" (nền surface). Bấm ô "Sự kiện gần nhất" mở hộp "Chi tiết sự kiện". |

Đợt 47: **Thêm** = thẻ tài khoản (ảnh 64px, tên 20px/700 primary, email, badge vai trò, dòng "Hồ sơ cá nhân") → nhóm `SectionCard` + `ListRow`: Tiện ích · Gia đình · Quản trị (Admin) · Khác → nút Đăng xuất. **Thành viên** điện thoại: lưới 2 cột thẻ (ảnh 64px, tên tối đa 2 dòng, năm sinh – mất, badge); máy tính giữ bảng. **Hồ sơ thành viên**: nút Sửa/Xóa trong `StickyActions` ở điện thoại, đầu trang ở máy tính.

Thứ tự Trang chủ: thẻ chào → việc chờ Admin (nếu có) → "Lối tắt" (`IconTile`) → "Gia phả" (số liệu) → "Sắp tới (30 ngày)" và "Mới diễn ra" (`SectionCard` + `ListRow`).

Đợt 48: **Form** trang riêng (Thêm/Sửa hồ sơ thành viên, Cài đặt thông báo, nhận thông báo của khách) chia nhóm trường thành `SectionCard` có icon, nút Lưu/Hủy trong `StickyActions`. Form trong hộp thoại (sự kiện, bài khấn) giữ bottom sheet, không bọc `SectionCard` (sheet đã là một thẻ), nút dính đáy sheet (`StickyActions inSheet`). **Cây** điện thoại: ô tìm và dòng trạng thái ở trên sơ đồ; cột nút tròn 44px (nền surface, icon primary, bóng thẻ; nút thêm là nền primary) nổi ở góc trên phải sơ đồ: Tổ tiên của tôi · Dọc/Ngang · Thêm người gốc (Admin) · "Tùy chọn hiển thị" (⋯, mở sheet có Cỡ ô, Xem cây, Đặt lại các ô); nút zoom giữ góc dưới phải. Máy tính giữ hàng nút cũ. **Danh sách** (Bài khấn, Thông báo, Đề xuất của tôi) là `SectionCard` + `ListRow`, icon trái trong ô 40px bo 12px nền secondary; thông báo chưa đọc có icon chuông chấm và tiêu đề đậm màu primary.

Đợt 49: **Quản trị** `/quan-tri` là `SectionCard` "Quản trị" lưới `IconTile` (Tài khoản, Yêu cầu liên kết, Duyệt đề xuất kèm số đang chờ; Thành viên đã xóa, Cấu hình). Ở mục con, máy tính giữ hàng chip chọn mục, điện thoại bỏ hàng này (quay lại bằng header). **Người dùng** (Tài khoản, làm lại cho gọn): một danh sách cho mọi khổ màn hình trong một thẻ, đường kẻ giữa các hàng; mỗi hàng là chữ cái đầu 44px, họ tên, email, chỉ có nhãn khi khác thường (Chờ duyệt, Không được duyệt, Bị khóa, Admin), chevron phải. Bấm hàng mở hộp "Chi tiết tài khoản" (trạng thái, vai trò, thành viên liên kết, ngày đăng ký; nút chia 3 tầng: (1) một nút chính primary rộng hết hộp (Khôi phục / Duyệt / Mở khóa); (2) nút phụ outline lưới 2 cột (Cấp/Gỡ Admin, Gán/Hủy liên kết); (3) sau đường kẻ là vùng nguy hiểm, nút outline viền đỏ nhạt chữ danger, lưới 2 cột (Từ chối hoặc Khóa, Xóa tài khoản); tài khoản Admin thấy Xóa bị mờ kèm dòng nhắc "gỡ quyền Admin trước"). Tài khoản chờ duyệt có sẵn hai nút Duyệt (primary) và Từ chối (outline chữ danger) ngay dưới hàng. Bộ lọc là `FilterBar` + chip (Trạng thái, Vai trò) ở tab Tất cả, tab Chờ duyệt và Đã xóa chỉ có ô tìm. Tab thứ 3 **Đã xóa** (#97): hàng có nhãn "Đã xóa" màu danger và nút Khôi phục (primary) ngay dưới; hộp chi tiết thêm dòng "Ngày xóa", nút "Xóa tài khoản" nằm trong vùng nguy hiểm cuối hộp. Danh sách Yêu cầu liên kết, Đề xuất: điện thoại là thẻ, **thao tác ở chân thẻ** (đường kẻ trên, các nút chia đều bề ngang), máy tính là bảng (Đề xuất mở nội dung bằng "Xem nội dung"). Thành viên đã xóa: `SectionCard` + `ListRow` ở điện thoại, bảng ở máy tính. Cấu hình: nhóm trường trong `SectionCard` có icon, Hủy/Lưu trong `StickyActions`. **Nhóm đăng nhập**: `BrandHeader`, form trong một thẻ (tiêu đề 24px/700 primary), nút chính rộng toàn bộ thẻ.
