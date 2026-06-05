"use client";

import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { forwardRef, useEffect, useImperativeHandle } from "react";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Undo2,
  Redo2,
  Minus,
} from "lucide-react";

export type TemplateEditorHandle = {
  insertPlaceholder: (name: string) => void;
};

type TemplateEditorProps = {
  initialHtml: string;
  onChange: (html: string) => void;
};

/**
 * WYSIWYG editor for document templates. Wraps TipTap with a toolbar and a
 * placeholder-aware transform layer:
 *
 *   - Before display, `{{placeholder}}` tokens are wrapped in styled
 *     <span class="tpl-chip"> spans so they stand out visually.
 *   - On change, the spans are stripped back to bare `{{placeholder}}`
 *     tokens so downstream substitution (in /admin/documents/new and the
 *     sign API) keeps working against the existing regex.
 *   - `{{signature_grid}}` is stripped on load and re-appended on save,
 *     so Matt never edits the structural marker.
 *
 * External callers pass the raw template HTML (as stored in
 * document_templates.content_html) and receive the raw template HTML on
 * every change. The chip decoration stays inside this component.
 */
export const TemplateEditor = forwardRef<
  TemplateEditorHandle,
  TemplateEditorProps
>(function TemplateEditor({ initialHtml, onChange }, ref) {
  const bodyHtml = stripSignatureGrid(initialHtml);
  const decoratedHtml = decoratePlaceholders(bodyHtml);

  const editor = useEditor({
    extensions: [StarterKit],
    content: decoratedHtml,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          "doc-prose focus:outline-none min-h-[500px] p-6 bg-white rounded-lg",
      },
    },
    onUpdate: ({ editor }) => {
      const currentHtml = editor.getHTML();
      const cleaned = undecoratePlaceholders(currentHtml);
      const withMarker = appendSignatureGrid(cleaned);
      onChange(withMarker);
    },
  });

  useImperativeHandle(
    ref,
    () => ({
      insertPlaceholder(name: string) {
        if (!editor) return;
        insertPlaceholderInEditor(editor, name);
      },
    }),
    [editor]
  );

  // If the initial content changes (e.g., after an async load), reset the
  // editor body.
  useEffect(() => {
    if (!editor) return;
    const next = decoratePlaceholders(stripSignatureGrid(initialHtml));
    if (editor.getHTML() !== next) {
      editor.commands.setContent(next, { emitUpdate: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialHtml, editor]);

  if (!editor) {
    return (
      <div className="rounded-lg border border-[var(--color-surface2)] bg-[var(--color-surface1)] p-8 text-center text-sm text-ink-faint">
        Loading editor...
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--color-surface2)] bg-[var(--color-surface1)]">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
      <div className="border-t border-[var(--color-surface2)] bg-[var(--color-surface1)] px-4 py-2 text-xs text-ink-muted">
        Signature block is added automatically at the end of every document.
      </div>
    </div>
  );
});

type ToolbarProps = { editor: Editor };

function Toolbar({ editor }: ToolbarProps) {
  const active = (checker: () => boolean) =>
    checker() ? "bg-[var(--color-surface2)] text-patina" : "text-ink-muted hover:bg-[var(--color-surface2)]";

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-[var(--color-surface2)] bg-[var(--color-surface1)] px-3 py-2">
      <ToolbarButton
        title="Heading 2"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={active(() => editor.isActive("heading", { level: 2 }))}
      >
        <Heading2 className="h-4 w-4" />
      </ToolbarButton>
      <ToolbarButton
        title="Heading 3"
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={active(() => editor.isActive("heading", { level: 3 }))}
      >
        <Heading3 className="h-4 w-4" />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        title="Bold"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={active(() => editor.isActive("bold"))}
      >
        <Bold className="h-4 w-4" />
      </ToolbarButton>
      <ToolbarButton
        title="Italic"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={active(() => editor.isActive("italic"))}
      >
        <Italic className="h-4 w-4" />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        title="Bullet list"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={active(() => editor.isActive("bulletList"))}
      >
        <List className="h-4 w-4" />
      </ToolbarButton>
      <ToolbarButton
        title="Numbered list"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={active(() => editor.isActive("orderedList"))}
      >
        <ListOrdered className="h-4 w-4" />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        title="Quote"
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={active(() => editor.isActive("blockquote"))}
      >
        <Quote className="h-4 w-4" />
      </ToolbarButton>
      <ToolbarButton
        title="Horizontal rule"
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
        className="text-ink-muted hover:bg-[var(--color-surface2)]"
      >
        <Minus className="h-4 w-4" />
      </ToolbarButton>

      <div className="ml-auto flex items-center gap-1">
        <ToolbarButton
          title="Undo"
          onClick={() => editor.chain().focus().undo().run()}
          className="text-ink-muted hover:bg-[var(--color-surface2)]"
        >
          <Undo2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Redo"
          onClick={() => editor.chain().focus().redo().run()}
          className="text-ink-muted hover:bg-[var(--color-surface2)]"
        >
          <Redo2 className="h-4 w-4" />
        </ToolbarButton>
      </div>
    </div>
  );
}

function ToolbarButton({
  title,
  onClick,
  className,
  children,
}: {
  title: string;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${className ?? ""}`}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-6 w-px bg-[var(--color-surface2)]" />;
}

// ---------------------------------------------------------------------------
// Placeholder transforms — shared between load and save
// ---------------------------------------------------------------------------

const PLACEHOLDER_RE = /\{\{([a-z0-9_]+)\}\}/gi;
const CHIP_RE =
  /<span\s+class="tpl-chip"[^>]*>(\{\{[a-z0-9_]+\}\})<\/span>/gi;

function decoratePlaceholders(html: string): string {
  return html.replace(
    PLACEHOLDER_RE,
    (match) => `<span class="tpl-chip">${match}</span>`
  );
}

function undecoratePlaceholders(html: string): string {
  return html.replace(CHIP_RE, "$1");
}

function stripSignatureGrid(html: string): string {
  return html.replace(/\s*\{\{signature_grid\}\}\s*/g, "");
}

function appendSignatureGrid(html: string): string {
  const trimmed = html.replace(/\s*\{\{signature_grid\}\}\s*/g, "");
  return `${trimmed}\n{{signature_grid}}`;
}

function insertPlaceholderInEditor(editor: Editor, name: string) {
  const token = `{{${name}}}`;
  editor
    .chain()
    .focus()
    .insertContent(`<span class="tpl-chip">${token}</span>&nbsp;`)
    .run();
}
