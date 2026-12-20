package vn.giapha.prayer.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.nodes.TextNode;
import org.jsoup.safety.Cleaner;
import org.jsoup.safety.Safelist;

/**
 * Lọc HTML bài khấn, Lưu ý và ghi chú riêng trước khi lưu (DECISIONS #110): chỉ giữ thẻ đoạn, xuống dòng,
 * đậm/nghiêng/gạch, sub/sup, span, mark, danh sách, bảng; thuộc tính {@code style} chỉ giữ các khai báo CSS cho phép
 * với giá trị hợp lệ. Quy tắc giá trị khớp {@code features/prayer/richText.ts} ở frontend.
 */
final class PrayerHtml {

    private static final Safelist SAFELIST = new Safelist()
            .addTags("p", "br", "strong", "b", "em", "i", "u", "s", "sub", "sup", "span", "mark",
                    "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td")
            .addAttributes(":all", "style")
            .addAttributes("th", "colspan", "rowspan")
            .addAttributes("td", "colspan", "rowspan")
            .addAttributes("ol", "start");

    private static final Pattern COLOR = Pattern.compile(
            "#(?:[0-9a-f]{3}|[0-9a-f]{6})|rgb\\(\\s*\\d{1,3}\\s*,\\s*\\d{1,3}\\s*,\\s*\\d{1,3}\\s*\\)");
    private static final Pattern EM = Pattern.compile("(\\d{1,2}(?:\\.\\d{1,3})?)em");
    private static final Pattern NUMBER = Pattern.compile("\\d(?:\\.\\d{1,3})?");
    private static final Pattern SMALL_INT = Pattern.compile("[1-9]\\d?");

    /** Tên font (chữ thường, bỏ ngoặc) → giá trị lưu, có font dự phòng. */
    private static final Map<String, String> FONTS = Map.of(
            "be vietnam pro", "'Be Vietnam Pro', sans-serif",
            "times new roman", "'Times New Roman', serif",
            "arial", "Arial, sans-serif");

    private PrayerHtml() {
    }

    /** HTML đã lọc, viết liền không thụt lề. */
    static String clean(String html) {
        Document dirty = Jsoup.parseBodyFragment(html == null ? "" : html);
        Document doc = new Cleaner(SAFELIST).clean(dirty);
        doc.outputSettings().prettyPrint(false);
        for (Element el : doc.body().getAllElements()) {
            if (el.hasAttr("style")) {
                String style = cleanStyle(el.attr("style"));
                if (style.isEmpty()) {
                    el.removeAttr("style");
                } else {
                    el.attr("style", style);
                }
            }
            for (String attr : List.of("colspan", "rowspan", "start")) {
                if (el.hasAttr(attr) && !SMALL_INT.matcher(el.attr(attr).strip()).matches()) {
                    el.removeAttr(attr);
                }
            }
        }
        return doc.body().html();
    }

    /** Có chữ thật (không tính khoảng trắng) hay không. */
    static boolean hasText(String cleanHtml) {
        return !Jsoup.parseBodyFragment(cleanHtml).body().text().isBlank();
    }

    /** Phần chữ của từng đoạn định dạng; ô {@code {Tên ô}} phải nằm trọn trong một đoạn. */
    static List<String> textRuns(String cleanHtml) {
        List<String> runs = new ArrayList<>();
        for (Element el : Jsoup.parseBodyFragment(cleanHtml).body().getAllElements()) {
            for (TextNode t : el.textNodes()) {
                runs.add(t.getWholeText());
            }
        }
        return runs;
    }

    private static String cleanStyle(String style) {
        List<String> kept = new ArrayList<>();
        for (String decl : style.split(";")) {
            int colon = decl.indexOf(':');
            if (colon < 0) {
                continue;
            }
            String prop = decl.substring(0, colon).strip().toLowerCase(Locale.ROOT);
            String value = decl.substring(colon + 1).strip();
            String ok = cleanValue(prop, value);
            if (ok != null) {
                kept.add(prop + ": " + ok);
            }
        }
        return String.join("; ", kept);
    }

    private static String cleanValue(String prop, String value) {
        String v = value.toLowerCase(Locale.ROOT);
        return switch (prop) {
            case "text-align" -> List.of("left", "center", "right", "justify").contains(v) ? v : null;
            case "color", "background-color" -> COLOR.matcher(v).matches() ? v : null;
            case "font-family" -> FONTS.get(v.split(",")[0].replaceAll("[\"']", "").strip());
            case "font-size" -> emWithin(v, 0.5, 3);
            case "margin-left" -> emWithin(v, 0, 20);
            case "line-height" -> NUMBER.matcher(v).matches() && within(v, 1, 3) ? v : null;
            default -> null;
        };
    }

    private static String emWithin(String v, double min, double max) {
        var m = EM.matcher(v);
        return m.matches() && within(m.group(1), min, max) ? v : null;
    }

    private static boolean within(String number, double min, double max) {
        double n = Double.parseDouble(number);
        return n >= min && n <= max;
    }
}
