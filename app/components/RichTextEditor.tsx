'use client'

import { useEffect } from 'react'
import { useEditor, EditorContent, Mark, mergeAttributes } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { Bold, Italic, List, ListOrdered, Heading2, Heading3 } from 'lucide-react'
import { Factor, Span } from '@/app/lib/types'
import { FACTOR_COLORS, FACTOR_LABELS } from '@/app/lib/factors'

interface RichTextEditorProps {
  onChange?: (plainText: string) => void
  spans?: Span[]
  hiddenFactors?: Set<Factor>
}

const FactorMark = Mark.create({
  name: 'factor',
  addAttributes() {
    return {
      factor: {
        default: null,
        parseHTML: (el: Element) => el.getAttribute('data-factor'),
        renderHTML: (attrs: Record<string, string>) => ({ 'data-factor': attrs.factor }),
      },
      label: {
        default: null,
        parseHTML: (el: Element) => el.getAttribute('data-label'),
        renderHTML: (attrs: Record<string, string>) => ({ 'data-label': attrs.label }),
      },
    }
  },
  parseHTML() {
    return [{ tag: 'mark[data-factor]' }]
  },
  renderHTML({ HTMLAttributes }: { HTMLAttributes: Record<string, string> }) {
    const factor = HTMLAttributes['data-factor'] as Factor | null
    const colorClass = factor && FACTOR_COLORS[factor] ? FACTOR_COLORS[factor] : ''
    return ['mark', mergeAttributes(HTMLAttributes, { class: `rounded px-0.5 ${colorClass}` }), 0]
  },
})

function spansToHtml(spans: Span[], hiddenFactors: Set<Factor>): string {
  const inner = spans
    .map(span => {
      const escaped = span.text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\n/g, '<br>')
      if (!span.factor || hiddenFactors.has(span.factor)) return escaped
      return `<mark data-factor="${span.factor}" data-label="${FACTOR_LABELS[span.factor]}">${escaped}</mark>`
    })
    .join('')
  return `<p>${inner}</p>`
}

function ToolbarButton({
  onClick,
  active,
  children,
}: {
  onClick: () => void
  active?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onMouseDown={e => { e.preventDefault(); onClick() }}
      className={`rounded p-1.5 hover:bg-gray-100 ${active ? 'bg-gray-200 text-gray-900' : 'text-gray-600'}`}
    >
      {children}
    </button>
  )
}

export default function RichTextEditor({ onChange, spans, hiddenFactors }: RichTextEditorProps) {
  const readOnly = spans !== undefined
  const editor = useEditor({
    immediatelyRender: false,
    editable: !readOnly,
    extensions: [
      StarterKit,
      FactorMark,
      ...(!readOnly ? [Placeholder.configure({ placeholder: 'Paste job description text here…' })] : []),
    ],
    editorProps: {
      attributes: {
        class: 'prose prose-sm max-w-none min-h-[24rem] p-3 focus:outline-none text-sm text-gray-800 leading-7',
      },
    },
    onUpdate({ editor }) {
      onChange?.(editor.getText({ blockSeparator: '\n' }))
    },
  })

  useEffect(() => {
    if (editor && spans) {
      editor.commands.setContent(spansToHtml(spans, hiddenFactors ?? new Set()))
    }
  }, [editor, spans, hiddenFactors])

  if (!editor) return null

  return (
    <div className="rounded border border-gray-300 focus-within:border-blue-400">
      {/* Toolbar */}
      {!readOnly && (
        <div className="flex items-center gap-0.5 border-b border-gray-200 px-2 py-1">
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            active={editor.isActive('bold')}
          >
            <Bold size={15} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            active={editor.isActive('italic')}
          >
            <Italic size={15} />
          </ToolbarButton>
          <div className="mx-1 h-4 w-px bg-gray-200" />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            active={editor.isActive('heading', { level: 2 })}
          >
            <Heading2 size={15} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            active={editor.isActive('heading', { level: 3 })}
          >
            <Heading3 size={15} />
          </ToolbarButton>
          <div className="mx-1 h-4 w-px bg-gray-200" />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            active={editor.isActive('bulletList')}
          >
            <List size={15} />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            active={editor.isActive('orderedList')}
          >
            <ListOrdered size={15} />
          </ToolbarButton>
        </div>
      )}

      <EditorContent editor={editor} />
    </div>
  )
}
