import Highlight from '@tiptap/extension-highlight'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import { TableKit } from '@tiptap/extension-table'
import TextAlign from '@tiptap/extension-text-align'
import { Color, FontFamily, FontSize, TextStyle } from '@tiptap/extension-text-style'
import { EditorContent, useEditor, useEditorState, type Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Baseline,
  Bold,
  Braces,
  Highlighter,
  IndentDecrease,
  IndentIncrease,
  Italic,
  List,
  ListOrdered,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Subscript as SubscriptIcon,
  Superscript as SuperscriptIcon,
  Table,
  Underline,
  Undo2,
  type LucideIcon,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Select } from '@/components/ui/select'
import { cn } from '@/utils/cn'
import { BlockStyle } from '../blockStyle'
import {
  FONTS,
  FONT_SIZES,
  HIGHLIGHT_COLORS,
  LINE_HEIGHTS,
  TEXT_COLORS,
  cleanPastedHtml,
} from '../richText'
import { prayerStrings } from '../strings'

const s = prayerStrings.editor

type Panel = 'color' | 'highlight' | 'table' | 'slot'

type RichTextEditorProps = {
  /** HTML ban đầu; sau đó trình soạn tự giữ nội dung và báo ra qua `onChange`. */
  value: string
  /** HTML mới, hoặc chuỗi rỗng khi trình soạn trống. */
  onChange: (html: string) => void
  /** Tên đọc màn hình của vùng soạn. */
  label: string
  /** Có thì hiện nút "Chèn ô" với các tên này (nội dung và Lưu ý); ghi chú riêng không có ô. */
  slotNames?: string[]
  /** Vùng soạn cao hơn cho nội dung bài. */
  tall?: boolean
  /** FormField truyền xuống. */
  id?: string
  invalid?: boolean
  'aria-describedby'?: string
}

const EXTENSIONS = [
  StarterKit.configure({
    heading: false,
    code: false,
    codeBlock: false,
    blockquote: false,
    horizontalRule: false,
    link: false,
  }),
  TextStyle,
  Color,
  FontFamily,
  FontSize,
  Highlight.configure({ multicolor: true }),
  Subscript,
  Superscript,
  TextAlign.configure({ types: ['paragraph'] }),
  TableKit.configure({ table: { resizable: false } }),
  BlockStyle,
]

/**
 * Trình soạn kiểu Word cho Nội dung, Lưu ý và Ghi chú riêng của bài khấn (DECISIONS #110). Vùng soạn là "trang giấy"
 * nền sáng (`.prayer-paper`) dùng chung kiểu chữ với trang xem (`.prayer-doc`). Thanh công cụ cuộn ngang trên điện
 * thoại; bảng màu, bảng và "Chèn ô" mở thành một hàng ngay dưới thanh công cụ để không bị cắt khi cuộn.
 */
export function RichTextEditor({
  value,
  onChange,
  label,
  slotNames,
  tall,
  id,
  invalid,
  'aria-describedby': describedBy,
}: RichTextEditorProps) {
  const [panel, setPanel] = useState<Panel | null>(null)
  const editor = useEditor({
    extensions: EXTENSIONS,
    content: value,
    editorProps: {
      attributes: {
        ...(id ? { id } : {}),
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-label': label,
        ...(describedBy ? { 'aria-describedby': describedBy } : {}),
        ...(invalid ? { 'aria-invalid': 'true' } : {}),
        class: cn('prayer-doc px-4 py-3 text-lg', tall ? 'min-h-72' : 'min-h-32'),
      },
      transformPastedHTML: cleanPastedHtml,
    },
    onUpdate: ({ editor: e }) => onChange(e.isEmpty ? '' : e.getHTML()),
  })

  const toggle = (next: Panel) => setPanel((p) => (p === next ? null : next))

  return (
    <div
      className={cn(
        'overflow-hidden rounded-field border focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent',
        invalid ? 'border-danger' : 'border-border',
      )}
      onKeyDown={(e) => {
        // Esc đóng hàng tùy chọn trước, chưa đóng hộp thoại
        if (e.key === 'Escape' && panel) {
          e.preventDefault()
          e.stopPropagation()
          setPanel(null)
        }
      }}
    >
      <Toolbar editor={editor} panel={panel} onToggle={toggle} hasSlots={slotNames !== undefined} />
      {panel && (
        <div className="flex flex-wrap gap-2 border-b border-border bg-surface-muted p-2">
          {panel === 'color' && <ColorPanel editor={editor} onDone={() => setPanel(null)} />}
          {panel === 'highlight' && <HighlightPanel editor={editor} onDone={() => setPanel(null)} />}
          {panel === 'table' && <TablePanel editor={editor} />}
          {panel === 'slot' && (
            <SlotPanel editor={editor} names={slotNames ?? []} onDone={() => setPanel(null)} />
          )}
        </div>
      )}
      <div className="prayer-paper bg-surface text-text">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

function Toolbar({
  editor,
  panel,
  onToggle,
  hasSlots,
}: {
  editor: Editor
  panel: Panel | null
  onToggle: (panel: Panel) => void
  hasSlots: boolean
}) {
  const st = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive('bold'),
      italic: e.isActive('italic'),
      underline: e.isActive('underline'),
      strike: e.isActive('strike'),
      subscript: e.isActive('subscript'),
      superscript: e.isActive('superscript'),
      align: (['left', 'center', 'right', 'justify'] as const).find((a) => e.isActive({ textAlign: a })),
      bullet: e.isActive('bulletList'),
      ordered: e.isActive('orderedList'),
      font: String(e.getAttributes('textStyle').fontFamily ?? ''),
      size: String(e.getAttributes('textStyle').fontSize ?? ''),
      lineHeight: String(e.getAttributes('paragraph').lineHeight ?? ''),
      color: (e.getAttributes('textStyle').color as string | undefined) ?? null,
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  })
  const run = () => editor.chain().focus()

  return (
    <div
      role="toolbar"
      aria-label={s.toolbar}
      className="flex items-center gap-1 overflow-x-auto border-b border-border bg-surface-muted p-1 md:flex-wrap"
    >
      <ToolButton icon={Undo2} label={s.undo} disabled={!st.canUndo} onClick={() => run().undo().run()} />
      <ToolButton icon={Redo2} label={s.redo} disabled={!st.canRedo} onClick={() => run().redo().run()} />
      <Divider />
      <ToolButton icon={Bold} label={s.bold} pressed={st.bold} onClick={() => run().toggleBold().run()} />
      <ToolButton icon={Italic} label={s.italic} pressed={st.italic} onClick={() => run().toggleItalic().run()} />
      <ToolButton
        icon={Underline}
        label={s.underline}
        pressed={st.underline}
        onClick={() => run().toggleUnderline().run()}
      />
      <ToolButton
        icon={Strikethrough}
        label={s.strike}
        pressed={st.strike}
        onClick={() => run().toggleStrike().run()}
      />
      <ToolButton
        icon={SuperscriptIcon}
        label={s.superscript}
        pressed={st.superscript}
        onClick={() => run().toggleSuperscript().run()}
      />
      <ToolButton
        icon={SubscriptIcon}
        label={s.subscript}
        pressed={st.subscript}
        onClick={() => run().toggleSubscript().run()}
      />
      <ToolButton
        icon={RemoveFormatting}
        label={s.clear}
        onClick={() => run().unsetAllMarks().unsetTextAlign().setBlockLineHeight(null).run()}
      />
      <Divider />
      <ToolSelect
        label={s.font}
        value={FONTS.some((f) => f.value === st.font) ? st.font : ''}
        onChange={(v) => (v ? run().setFontFamily(v).run() : run().unsetFontFamily().run())}
        options={FONTS}
        defaultLabel={s.fontDefault}
        className="w-40"
      />
      <ToolSelect
        label={s.size}
        value={FONT_SIZES.some((f) => f.value === st.size) ? st.size : ''}
        onChange={(v) => (v ? run().setFontSize(v).run() : run().unsetFontSize().run())}
        options={FONT_SIZES}
        defaultLabel={s.sizeDefault}
        className="w-28"
      />
      <ToolSelect
        label={s.lineHeight}
        value={LINE_HEIGHTS.some((f) => f.value === st.lineHeight) ? st.lineHeight : ''}
        onChange={(v) => run().setBlockLineHeight(v || null).run()}
        options={LINE_HEIGHTS}
        defaultLabel={s.lineHeightDefault}
        className="w-36"
      />
      <Divider />
      <ToolButton
        icon={Baseline}
        label={s.color}
        expanded={panel === 'color'}
        onClick={() => onToggle('color')}
        swatch={st.color}
      />
      <ToolButton
        icon={Highlighter}
        label={s.highlight}
        expanded={panel === 'highlight'}
        onClick={() => onToggle('highlight')}
      />
      <Divider />
      <ToolButton
        icon={AlignLeft}
        label={s.alignLeft}
        pressed={st.align === 'left'}
        onClick={() => run().setTextAlign('left').run()}
      />
      <ToolButton
        icon={AlignCenter}
        label={s.alignCenter}
        pressed={st.align === 'center'}
        onClick={() => run().setTextAlign('center').run()}
      />
      <ToolButton
        icon={AlignRight}
        label={s.alignRight}
        pressed={st.align === 'right'}
        onClick={() => run().setTextAlign('right').run()}
      />
      <ToolButton
        icon={AlignJustify}
        label={s.alignJustify}
        pressed={st.align === 'justify'}
        onClick={() => run().setTextAlign('justify').run()}
      />
      <Divider />
      <ToolButton
        icon={List}
        label={s.bulletList}
        pressed={st.bullet}
        onClick={() => run().toggleBulletList().run()}
      />
      <ToolButton
        icon={ListOrdered}
        label={s.orderedList}
        pressed={st.ordered}
        onClick={() => run().toggleOrderedList().run()}
      />
      <ToolButton icon={IndentDecrease} label={s.outdent} onClick={() => run().outdentBlock().run()} />
      <ToolButton icon={IndentIncrease} label={s.indent} onClick={() => run().indentBlock().run()} />
      <Divider />
      <ToolButton icon={Table} label={s.table} expanded={panel === 'table'} onClick={() => onToggle('table')} />
      {hasSlots && (
        <ToolButton
          icon={Braces}
          label={s.insertSlot}
          text={s.insertSlotShort}
          expanded={panel === 'slot'}
          onClick={() => onToggle('slot')}
        />
      )}
    </div>
  )
}

type ToolButtonProps = {
  icon: LucideIcon
  label: string
  onClick: () => void
  /** Nút bật/tắt (đậm, căn lề…). */
  pressed?: boolean
  /** Nút mở hàng tùy chọn. */
  expanded?: boolean
  disabled?: boolean
  /** Chữ hiện cạnh icon. */
  text?: string
  /** Vạch màu dưới icon (màu chữ đang chọn). */
  swatch?: string | null
}

function ToolButton({ icon: Icon, label, onClick, pressed, expanded, disabled, text, swatch }: ToolButtonProps) {
  return (
    <button
      type="button"
      aria-label={text ? undefined : label}
      title={label}
      aria-pressed={pressed}
      aria-expanded={expanded}
      disabled={disabled}
      // Giữ vùng chọn trong trình soạn khi bấm nút
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cn(
        'relative inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-button px-2 text-text transition-colors duration-150 hover:bg-secondary disabled:pointer-events-none disabled:opacity-40',
        (pressed || expanded) && 'bg-secondary text-secondary-fg',
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
      {text && <span className="text-sm font-semibold whitespace-nowrap">{text}</span>}
      {swatch !== undefined && (
        <span
          aria-hidden="true"
          className="absolute inset-x-3 bottom-1.5 h-1 rounded-full bg-text"
          style={swatch ? { backgroundColor: swatch } : undefined}
        />
      )}
    </button>
  )
}

function ToolSelect({
  label,
  value,
  onChange,
  options,
  defaultLabel,
  className,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly { label: string; value: string }[]
  defaultLabel: string
  className?: string
}) {
  return (
    <Select
      aria-label={label}
      title={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn('shrink-0 bg-surface', className)}
    >
      <option value="">{defaultLabel}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </Select>
  )
}

const Divider = () => <span aria-hidden="true" className="mx-0.5 h-7 w-px shrink-0 bg-border" />

function PanelButton({
  children,
  onClick,
  disabled,
  pressed,
  label,
}: {
  children: ReactNode
  onClick: () => void
  disabled?: boolean
  pressed?: boolean
  label?: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-button border border-border bg-surface px-3 text-sm font-medium text-text transition-colors duration-150 hover:bg-secondary disabled:pointer-events-none disabled:opacity-40',
        pressed && 'border-accent ring-2 ring-accent',
      )}
    >
      {children}
    </button>
  )
}

/** Ô màu: mẫu tô đúng mã hex của bảng (nền sáng của trang giấy). */
function Swatch({ color }: { color: string }) {
  return (
    <span aria-hidden="true" className="size-6 rounded-full border border-border" style={{ backgroundColor: color }} />
  )
}

function ColorPanel({ editor, onDone }: { editor: Editor; onDone: () => void }) {
  const current = (editor.getAttributes('textStyle').color as string | undefined) ?? null
  const apply = (color: string | null) => {
    if (color) editor.chain().focus().setColor(color).run()
    else editor.chain().focus().unsetColor().run()
    onDone()
  }
  return (
    <>
      <PanelButton onClick={() => apply(null)} pressed={!current}>
        {s.colorDefault}
      </PanelButton>
      {TEXT_COLORS.map((c) => (
        <PanelButton key={c.value} label={c.label} pressed={current === c.value} onClick={() => apply(c.value)}>
          <Swatch color={c.value} />
        </PanelButton>
      ))}
    </>
  )
}

function HighlightPanel({ editor, onDone }: { editor: Editor; onDone: () => void }) {
  const current = (editor.getAttributes('highlight').color as string | undefined) ?? null
  const apply = (color: string | null) => {
    if (color) editor.chain().focus().setHighlight({ color }).run()
    else editor.chain().focus().unsetHighlight().run()
    onDone()
  }
  return (
    <>
      <PanelButton onClick={() => apply(null)} pressed={!editor.isActive('highlight')}>
        {s.highlightNone}
      </PanelButton>
      {HIGHLIGHT_COLORS.map((c) => (
        <PanelButton key={c.value} label={c.label} pressed={current === c.value} onClick={() => apply(c.value)}>
          <Swatch color={c.value} />
        </PanelButton>
      ))}
    </>
  )
}

function TablePanel({ editor }: { editor: Editor }) {
  const inTable = useEditorState({ editor, selector: ({ editor: e }) => e.isActive('table') })
  const run = () => editor.chain().focus()
  const actions: [string, () => boolean, boolean][] = [
    [s.tableInsert, () => run().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(), !inTable],
    [s.rowBefore, () => run().addRowBefore().run(), inTable],
    [s.rowAfter, () => run().addRowAfter().run(), inTable],
    [s.colBefore, () => run().addColumnBefore().run(), inTable],
    [s.colAfter, () => run().addColumnAfter().run(), inTable],
    [s.rowDelete, () => run().deleteRow().run(), inTable],
    [s.colDelete, () => run().deleteColumn().run(), inTable],
    [s.mergeSplit, () => run().mergeOrSplit().run(), inTable],
    [s.headerRow, () => run().toggleHeaderRow().run(), inTable],
    [s.tableDelete, () => run().deleteTable().run(), inTable],
  ]
  return (
    <>
      {actions.map(([text, action, enabled]) => (
        <PanelButton key={text} onClick={() => void action()} disabled={!enabled}>
          {text}
        </PanelButton>
      ))}
      {!inTable && <p className="basis-full text-sm text-text-muted">{s.tableHint}</p>}
    </>
  )
}

function SlotPanel({ editor, names, onDone }: { editor: Editor; names: string[]; onDone: () => void }) {
  if (names.length === 0) return <p className="text-sm text-text-muted">{s.slotNone}</p>
  return (
    <>
      <p className="basis-full text-sm text-text-muted">{s.slotHint}</p>
      {names.map((name) => (
        <PanelButton
          key={name}
          onClick={() => {
            // Chèn dạng chữ thường để cả ô nằm trong một đoạn cùng định dạng (mới nhận ra là ô)
            editor.chain().focus().insertContent(`{${name}}`).run()
            onDone()
          }}
        >
          {name}
        </PanelButton>
      ))}
    </>
  )
}
