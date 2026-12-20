package vn.giapha.prayer.migration;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.flywaydb.core.api.migration.BaseJavaMigration;
import org.flywaydb.core.api.migration.Context;
import org.springframework.stereotype.Component;

/**
 * Chuyển bài khấn sang HTML (DECISIONS #110): nội dung và Lưu ý viết theo cú pháp #108/#109 ({@code **đậm**},
 * {@code _nghiêng_}, đầu dòng {@code >> } giữa, {@code << } trái, {@code - } thụt lề, {@code ## } tiêu đề mục,
 * bảng {@code | … |}), ghi chú riêng là chữ thường. Giữ vẻ ngoài gần như cũ: mỗi dòng một đoạn, bỏ dòng trống;
 * tiêu đề mục chữ đỏ đậm; bảng có hàng tiêu đề ({@code th}); {@code {Tên ô}} giữ nguyên.
 * <p>
 * Là bean để Spring Boot đưa vào Flyway (không quét lớp trong jar); tên lớp cho Flyway biết phiên bản 30.
 */
@Component
public class V30__PrayerHtml extends BaseJavaMigration {

    /** Đỏ đậm trong bảng màu của trình soạn (features/prayer/richText.ts). */
    static final String HEADING_COLOR = "#8b1a1a";

    private static final Pattern INLINE = Pattern.compile("\\*\\*(.+?)\\*\\*|_([^_\\r\\n]+?)_");

    @Override
    public void migrate(Context context) throws Exception {
        Connection db = context.getConnection();
        try (Statement st = db.createStatement();
                ResultSet rs = st.executeQuery("SELECT id, content, notes FROM prayer");
                PreparedStatement up = db.prepareStatement("UPDATE prayer SET content = ?, notes = ? WHERE id = ?")) {
            while (rs.next()) {
                String notes = rs.getString("notes");
                up.setString(1, convert(rs.getString("content"), false));
                up.setString(2, notes == null ? null : convert(notes, true));
                up.setLong(3, rs.getLong("id"));
                up.addBatch();
            }
            up.executeBatch();
        }
        try (Statement st = db.createStatement();
                ResultSet rs = st.executeQuery("SELECT account_id, prayer_id, note FROM prayer_fill");
                PreparedStatement up = db.prepareStatement(
                        "UPDATE prayer_fill SET note = ? WHERE account_id = ? AND prayer_id = ?")) {
            while (rs.next()) {
                up.setString(1, plainToHtml(rs.getString("note")));
                up.setLong(2, rs.getLong("account_id"));
                up.setLong(3, rs.getLong("prayer_id"));
                up.addBatch();
            }
            up.executeBatch();
        }
    }

    /** Ghi chú chữ thường: mỗi dòng một đoạn, dòng trống thành đoạn rỗng. */
    static String plainToHtml(String text) {
        if (text == null) {
            return null;
        }
        StringBuilder out = new StringBuilder();
        for (String line : text.split("\\r?\\n", -1)) {
            out.append("<p>").append(escape(line)).append("</p>");
        }
        return out.toString();
    }

    /** Nội dung hoặc Lưu ý ({@code notes = true}: dòng {@code - } liền nhau thành danh sách có dấu •). */
    static String convert(String text, boolean notes) {
        StringBuilder out = new StringBuilder();
        List<String[]> table = new ArrayList<>();
        boolean inList = false;
        for (String raw : text.split("\\r?\\n")) {
            String line = raw.strip();
            if (!line.startsWith("|") && !table.isEmpty()) {
                appendTable(out, table);
                table.clear();
            }
            boolean bullet = notes && line.startsWith("- ");
            if (!bullet && inList) {
                out.append("</ul>");
                inList = false;
            }
            if (line.isEmpty()) {
                continue;
            }
            if (line.startsWith("|")) {
                table.add(cells(line));
            } else if (line.startsWith("## ")) {
                out.append("<p><strong><span style=\"color: ").append(HEADING_COLOR).append("\">")
                        .append(inline(line.substring(3).strip())).append("</span></strong></p>");
            } else if (bullet) {
                if (!inList) {
                    out.append("<ul>");
                    inList = true;
                }
                out.append("<li><p>").append(inline(line.substring(2).strip())).append("</p></li>");
            } else if (line.startsWith(">>")) {
                paragraph(out, "text-align: center", line.substring(2));
            } else if (line.startsWith("<<")) {
                paragraph(out, "text-align: left", line.substring(2));
            } else if (line.startsWith("- ")) {
                paragraph(out, "text-align: left; margin-left: 2em", line.substring(2));
            } else {
                paragraph(out, "text-align: justify", line);
            }
        }
        if (!table.isEmpty()) {
            appendTable(out, table);
        }
        if (inList) {
            out.append("</ul>");
        }
        return out.isEmpty() ? "<p></p>" : out.toString();
    }

    private static void paragraph(StringBuilder out, String style, String text) {
        out.append("<p style=\"").append(style).append("\">").append(inline(text.strip())).append("</p>");
    }

    private static String[] cells(String line) {
        String inner = line.strip().replaceAll("^\\||\\|$", "");
        String[] cells = inner.split("\\|", -1);
        for (int i = 0; i < cells.length; i++) {
            cells[i] = cells[i].strip();
        }
        return cells;
    }

    /** Hàng đầu là tiêu đề cột; cột có mọi ô ≤ 8 ký tự thì căn giữa (như centeredColumns cũ). */
    private static void appendTable(StringBuilder out, List<String[]> rows) {
        int width = rows.getFirst().length;
        boolean[] centered = new boolean[width];
        for (int c = 0; c < width; c++) {
            centered[c] = true;
            for (int r = 1; r < rows.size(); r++) {
                String[] row = rows.get(r);
                if (c < row.length && row[c].length() > 8) {
                    centered[c] = false;
                }
            }
        }
        out.append("<table><tbody>");
        for (int r = 0; r < rows.size(); r++) {
            String[] row = rows.get(r);
            String tag = r == 0 ? "th" : "td";
            out.append("<tr>");
            for (int c = 0; c < width; c++) {
                String text = c < row.length ? row[c] : "";
                String align = r == 0 || centered[c] ? "center" : "left";
                out.append('<').append(tag).append("><p style=\"text-align: ").append(align).append("\">")
                        .append(inline(text)).append("</p></").append(tag).append('>');
            }
            out.append("</tr>");
        }
        out.append("</tbody></table>");
    }

    /** {@code **đậm**} và {@code _nghiêng_} (lồng được), phần còn lại thoát ký tự HTML; {@code {Tên ô}} giữ nguyên. */
    static String inline(String text) {
        StringBuilder out = new StringBuilder();
        Matcher m = INLINE.matcher(text);
        int last = 0;
        while (m.find()) {
            out.append(escape(text.substring(last, m.start())));
            if (m.group(1) != null) {
                out.append("<strong>").append(inline(m.group(1))).append("</strong>");
            } else {
                out.append("<em>").append(inline(m.group(2))).append("</em>");
            }
            last = m.end();
        }
        out.append(escape(text.substring(last)));
        return out.toString();
    }

    private static String escape(String text) {
        return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;");
    }
}
