import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Bold, Italic, Strikethrough, Heading1, Heading2, List, ListOrdered, Quote, Undo, Redo } from 'lucide-react';

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
}

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 mb-4 p-2 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().toggleBold().run(); }}
        className={`p-2 rounded ${editor.isActive('bold') ? 'bg-primary/50 text-white' : 'hover:bg-white/10'}`}
        title="Bold"
      >
        <Bold size={18} />
      </button>
      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().toggleItalic().run(); }}
        className={`p-2 rounded ${editor.isActive('italic') ? 'bg-primary/50 text-white' : 'hover:bg-white/10'}`}
        title="Italic"
      >
        <Italic size={18} />
      </button>
      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().toggleStrike().run(); }}
        className={`p-2 rounded ${editor.isActive('strike') ? 'bg-primary/50 text-white' : 'hover:bg-white/10'}`}
        title="Strikethrough"
      >
        <Strikethrough size={18} />
      </button>
      
      <div className="w-px h-6 bg-white/20 mx-1 self-center"></div>
      
      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().toggleHeading({ level: 1 }).run(); }}
        className={`p-2 rounded ${editor.isActive('heading', { level: 1 }) ? 'bg-primary/50 text-white' : 'hover:bg-white/10'}`}
        title="Heading 1"
      >
        <Heading1 size={18} />
      </button>
      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().toggleHeading({ level: 2 }).run(); }}
        className={`p-2 rounded ${editor.isActive('heading', { level: 2 }) ? 'bg-primary/50 text-white' : 'hover:bg-white/10'}`}
        title="Heading 2"
      >
        <Heading2 size={18} />
      </button>

      <div className="w-px h-6 bg-white/20 mx-1 self-center"></div>

      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().toggleBulletList().run(); }}
        className={`p-2 rounded ${editor.isActive('bulletList') ? 'bg-primary/50 text-white' : 'hover:bg-white/10'}`}
        title="Bullet List"
      >
        <List size={18} />
      </button>
      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().toggleOrderedList().run(); }}
        className={`p-2 rounded ${editor.isActive('orderedList') ? 'bg-primary/50 text-white' : 'hover:bg-white/10'}`}
        title="Ordered List"
      >
        <ListOrdered size={18} />
      </button>
      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().toggleBlockquote().run(); }}
        className={`p-2 rounded ${editor.isActive('blockquote') ? 'bg-primary/50 text-white' : 'hover:bg-white/10'}`}
        title="Blockquote"
      >
        <Quote size={18} />
      </button>

      <div className="w-px h-6 bg-white/20 mx-1 self-center flex-grow"></div>

      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().undo().run(); }}
        disabled={!editor.can().chain().focus().undo().run()}
        className="p-2 rounded hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
        title="Undo"
      >
        <Undo size={18} />
      </button>
      <button
        onClick={(e) => { e.preventDefault(); editor.chain().focus().redo().run(); }}
        disabled={!editor.can().chain().focus().redo().run()}
        className="p-2 rounded hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
        title="Redo"
      >
        <Redo size={18} />
      </button>
    </div>
  );
};

const RichTextEditor = ({ content, onChange }: RichTextEditorProps) => {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[300px] p-4 bg-white/5 border border-white/10 rounded-lg',
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  return (
    <div className="w-full">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};

export default RichTextEditor;
