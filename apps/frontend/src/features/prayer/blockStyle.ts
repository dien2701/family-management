import { Extension, type CommandProps } from '@tiptap/react'
import { INDENT_STEP_EM, MAX_INDENT, cleanDeclaration } from './richText'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    blockStyle: {
      /** Giãn dòng của các đoạn đang chọn; `null` về mặc định. */
      setBlockLineHeight: (value: string | null) => ReturnType
      /** Thụt lề: trong danh sách thì lùi mục vào một cấp, ngoài danh sách thì thêm một nấc 2em. */
      indentBlock: () => ReturnType
      outdentBlock: () => ReturnType
    }
  }
}

/** Đổi nấc thụt lề của các đoạn trong vùng chọn (0 … MAX_INDENT). */
function shiftIndent(delta: number) {
  return ({ tr, state, dispatch }: CommandProps) => {
    let changed = false
    state.doc.nodesBetween(state.selection.from, state.selection.to, (node, pos) => {
      if (node.type.name !== 'paragraph') return
      const current = Number(node.attrs.indent) || 0
      const indent = Math.max(0, Math.min(MAX_INDENT, current + delta))
      if (indent === current) return
      changed = true
      if (dispatch) tr.setNodeMarkup(pos, undefined, { ...node.attrs, indent })
    })
    return changed
  }
}

/**
 * Giãn dòng và thụt lề theo đoạn (DECISIONS #110), lưu thành `line-height` và `margin-left` (em) trên thẻ `<p>`.
 * Giá trị đọc vào qua cùng bộ lọc với bản hiển thị nên lề pt/cm của Word bị bỏ.
 */
export const BlockStyle = Extension.create({
  name: 'blockStyle',

  addGlobalAttributes() {
    return [
      {
        types: ['paragraph'],
        attributes: {
          lineHeight: {
            default: null,
            parseHTML: (el) => cleanDeclaration('line-height', el.style.lineHeight),
            renderHTML: (attrs) =>
              attrs.lineHeight ? { style: `line-height: ${String(attrs.lineHeight)}` } : {},
          },
          indent: {
            default: 0,
            parseHTML: (el) => {
              const v = cleanDeclaration('margin-left', el.style.marginLeft)
              return v ? Math.min(MAX_INDENT, Math.round(parseFloat(v) / INDENT_STEP_EM)) : 0
            },
            renderHTML: (attrs) => {
              const indent = Number(attrs.indent) || 0
              return indent ? { style: `margin-left: ${indent * INDENT_STEP_EM}em` } : {}
            },
          },
        },
      },
    ]
  },

  addCommands() {
    return {
      setBlockLineHeight:
        (value) =>
        ({ commands }) =>
          commands.updateAttributes('paragraph', { lineHeight: value }),
      indentBlock: () => (props) =>
        props.editor.isActive('listItem')
          ? props.commands.sinkListItem('listItem')
          : shiftIndent(1)(props),
      outdentBlock: () => (props) =>
        props.editor.isActive('listItem')
          ? props.commands.liftListItem('listItem')
          : shiftIndent(-1)(props),
    }
  },
})
