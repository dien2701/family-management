package vn.giapha.prayer.service;

import java.time.Clock;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;

import vn.giapha.auth.AuthFacade;
import vn.giapha.common.audit.AuditLogWriter;
import vn.giapha.common.exception.BusinessException;
import vn.giapha.common.exception.FieldError;
import vn.giapha.prayer.dto.PrayerFillBody;
import vn.giapha.prayer.dto.PrayerInput;
import vn.giapha.prayer.dto.PrayerResponse;
import vn.giapha.prayer.dto.PrayerSummaryResponse;
import vn.giapha.prayer.entity.Prayer;
import vn.giapha.prayer.entity.PrayerFill;
import vn.giapha.prayer.entity.PrayerFillId;
import vn.giapha.prayer.entity.PrayerValue;
import vn.giapha.prayer.mapper.PrayerMapper;
import vn.giapha.prayer.repository.PrayerFillRepository;
import vn.giapha.prayer.repository.PrayerRepository;
import vn.giapha.prayer.repository.PrayerValueRepository;

/**
 * Bài khấn (DECISIONS #90, #110). Admin thêm, sửa, xóa; ai cũng xem. Nội dung, Lưu ý, ghi chú riêng là HTML, lọc
 * bằng {@link PrayerHtml} trước khi lưu. Giá trị các ô dùng chung mọi bài, ghi chú theo từng bài. Thông tin đã điền
 * chỉ chính chủ đọc/ghi: tài khoản lấy từ token, không bao giờ từ body, và không có API đọc của người khác.
 */
@Service
public class PrayerService {

    private static final String TARGET_TYPE = "PRAYER";
    /** Ô trống {Tên ô}: không chứa ngoặc nhọn hay xuống dòng. Khớp bản TS ở features/prayer/slots.ts. */
    private static final Pattern SLOT = Pattern.compile("\\{([^{}\\r\\n]*)}");
    private static final int MAX_SLOTS = 30;
    private static final int MAX_SLOT_NAME = 50;
    private static final int MAX_VALUE = 500;
    private static final TypeReference<LinkedHashMap<String, String>> VALUES_TYPE = new TypeReference<>() {
    };

    private final PrayerRepository prayers;
    private final PrayerFillRepository fills;
    private final PrayerValueRepository values;
    private final PrayerMapper mapper;
    private final AuthFacade auth;
    private final AuditLogWriter audit;
    private final JsonMapper json;
    private final Clock clock;

    PrayerService(PrayerRepository prayers, PrayerFillRepository fills, PrayerValueRepository values,
            PrayerMapper mapper, AuthFacade auth, AuditLogWriter audit, JsonMapper json, Clock clock) {
        this.prayers = prayers;
        this.fills = fills;
        this.values = values;
        this.mapper = mapper;
        this.auth = auth;
        this.audit = audit;
        this.json = json;
        this.clock = clock;
    }

    @Transactional(readOnly = true)
    public List<PrayerSummaryResponse> list() {
        return prayers.findAllByOrderByTitleAscIdAsc().stream().map(mapper::toSummary).toList();
    }

    @Transactional(readOnly = true)
    public PrayerResponse get(Long id) {
        return mapper.toResponse(find(id));
    }

    @Transactional
    public PrayerResponse create(Long actorId, PrayerInput input) {
        requireAdmin(actorId);
        String title = cleanTitle(input);
        String content = cleanContent(input.content());
        String notes = cleanOptional(input.notes());
        validateSlots(content, notes);
        Prayer prayer = new Prayer(Instant.now(clock));
        prayer.apply(title, content, notes, Instant.now(clock));
        prayers.save(prayer);
        PrayerResponse response = mapper.toResponse(prayer);
        audit.write(actorId, "CREATE", TARGET_TYPE, prayer.getId(), null, response);
        return response;
    }

    @Transactional
    public PrayerResponse update(Long actorId, Long id, PrayerInput input) {
        requireAdmin(actorId);
        Prayer prayer = find(id);
        String title = cleanTitle(input);
        String content = cleanContent(input.content());
        String notes = cleanOptional(input.notes());
        validateSlots(content, notes);
        PrayerResponse before = mapper.toResponse(prayer);
        prayer.apply(title, content, notes, Instant.now(clock));
        PrayerResponse after = mapper.toResponse(prayer);
        audit.write(actorId, "UPDATE", TARGET_TYPE, id, before, after);
        return after;
    }

    @Transactional
    public void delete(Long actorId, Long id) {
        requireAdmin(actorId);
        Prayer prayer = find(id);
        PrayerResponse before = mapper.toResponse(prayer);
        // prayer_fill xóa theo nhờ FK ON DELETE CASCADE
        prayers.delete(prayer);
        audit.write(actorId, "DELETE", TARGET_TYPE, id, before, null);
    }

    @Transactional(readOnly = true)
    public PrayerFillBody getFill(Long accountId, Long prayerId) {
        requireExists(prayerId);
        return new PrayerFillBody(readValues(accountId), readNote(accountId, prayerId));
    }

    /**
     * Đặt hoặc xóa (giá trị rỗng) các ô có trong bài này ở bộ giá trị chung; ô không có trong bài bị bỏ qua, ô khác
     * của bộ chung giữ nguyên. Ghi chú riêng: null là giữ nguyên, không có chữ là xóa.
     */
    @Transactional
    public PrayerFillBody saveFill(Long accountId, Long prayerId, PrayerFillBody body) {
        Prayer prayer = find(prayerId);
        validateValues(body.values());
        Instant now = Instant.now(clock);

        Set<String> slots = slotsOf(prayer.getContent(), prayer.getNotes());
        Map<String, String> merged = readValues(accountId);
        body.values().forEach((name, value) -> {
            if (!slots.contains(name)) {
                return;
            }
            if (value == null || value.isBlank()) {
                merged.remove(name);
            } else {
                merged.put(name, value);
            }
        });
        String valuesJson = json.writeValueAsString(merged);
        values.findById(accountId).ifPresentOrElse(
                v -> v.apply(valuesJson, now),
                () -> values.save(new PrayerValue(accountId, valuesJson, now)));

        if (body.note() != null) {
            String note = cleanOptional(body.note());
            PrayerFillId id = new PrayerFillId(accountId, prayerId);
            PrayerFill fill = fills.findById(id).orElse(null);
            if (note == null) {
                if (fill != null) {
                    fills.delete(fill);
                }
            } else if (fill == null) {
                fills.save(new PrayerFill(accountId, prayerId, note, now));
            } else {
                fill.apply(note, now);
            }
        }
        return new PrayerFillBody(merged, readNote(accountId, prayerId));
    }

    private LinkedHashMap<String, String> readValues(Long accountId) {
        return values.findById(accountId)
                .map(v -> json.readValue(v.getValuesJson(), VALUES_TYPE))
                .orElseGet(LinkedHashMap::new);
    }

    private String readNote(Long accountId, Long prayerId) {
        return fills.findById(new PrayerFillId(accountId, prayerId)).map(PrayerFill::getNote).orElse(null);
    }

    private static String cleanTitle(PrayerInput input) {
        return input.title().trim();
    }

    /** Nội dung đã lọc, phải còn chữ. */
    private static String cleanContent(String html) {
        String clean = PrayerHtml.clean(html);
        if (!PrayerHtml.hasText(clean)) {
            throw invalid("content", "Vui lòng nhập nội dung.");
        }
        return clean;
    }

    /** HTML đã lọc; không có chữ thì coi như không có (null). */
    private static String cleanOptional(String html) {
        if (html == null) {
            return null;
        }
        String clean = PrayerHtml.clean(html);
        return PrayerHtml.hasText(clean) ? clean : null;
    }

    /** Tên các ô trong nội dung và Lưu ý: ô phải nằm trọn trong một đoạn chữ cùng định dạng. */
    private static Set<String> slotsOf(String content, String notes) {
        Set<String> names = new LinkedHashSet<>();
        for (String html : notes == null ? List.of(content) : List.of(content, notes)) {
            for (String run : PrayerHtml.textRuns(html)) {
                Matcher m = SLOT.matcher(run);
                while (m.find()) {
                    names.add(m.group(1).strip());
                }
            }
        }
        return names;
    }

    /** Tên ô 1–50 ký tự (sau khi cắt khoảng trắng), nội dung và Lưu ý cộng lại tối đa 30 ô khác nhau. */
    private static void validateSlots(String content, String notes) {
        Set<String> names = slotsOf(content, notes);
        if (names.stream().anyMatch(name -> name.isEmpty() || name.length() > MAX_SLOT_NAME)) {
            throw invalid("content", "Tên ô trong {…} phải dài 1–50 ký tự.");
        }
        if (names.size() > MAX_SLOTS) {
            throw invalid("content", "Mỗi bài tối đa 30 ô trống {…} khác nhau.");
        }
    }

    private static void validateValues(Map<String, String> values) {
        if (values.size() > MAX_SLOTS) {
            throw invalid("values", "Tối đa 30 ô thông tin mỗi lần lưu.");
        }
        for (Map.Entry<String, String> e : values.entrySet()) {
            String name = e.getKey();
            if (name == null || name.isBlank() || name.length() > MAX_SLOT_NAME) {
                throw invalid("values", "Tên ô phải dài 1–50 ký tự.");
            }
            if (e.getValue() != null && e.getValue().length() > MAX_VALUE) {
                throw invalid("values", "Mỗi giá trị tối đa 500 ký tự.");
            }
        }
    }

    private static BusinessException invalid(String field, String message) {
        return new BusinessException(HttpStatus.BAD_REQUEST, "VALIDATION_ERROR", message,
                List.of(new FieldError(field, message)));
    }

    private Prayer find(Long id) {
        return prayers.findById(id)
                .orElseThrow(() -> new BusinessException(HttpStatus.NOT_FOUND, "PRAYER_NOT_FOUND",
                        "Không tìm thấy bài khấn này."));
    }

    private void requireExists(Long id) {
        if (!prayers.existsById(id)) {
            throw new BusinessException(HttpStatus.NOT_FOUND, "PRAYER_NOT_FOUND", "Không tìm thấy bài khấn này.");
        }
    }

    private void requireAdmin(Long actorId) {
        boolean admin = auth.find(actorId).map(AuthFacade.Account::admin).orElse(false);
        if (!admin) {
            throw new BusinessException(HttpStatus.FORBIDDEN, "FORBIDDEN", "Chỉ Quản trị viên được thực hiện thao tác này.");
        }
    }
}
