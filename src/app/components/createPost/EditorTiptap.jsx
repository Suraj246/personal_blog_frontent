"use client"
import './createPost.module.scss'

// import { TextStyleKit } from '@tiptap/extension-text-style'
// import { Editor } from '@tiptap/react'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import axios from 'axios'
import Image from '@tiptap/extension-image'


const extensions = [StarterKit, Image]
// const extensions = [TextStyleKit, StarterKit]
// Image.configure({
//     HTMLAttributes: {
//         style: 'width: 800px; height: 500px;', // default size
//     }
// }),
function MenuBar({ editor }) {
    const addImage = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';

        input.onchange = async () => {
            const file = input.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('blog-images', file);

            try {
                const res = await axios.post('http://localhost:4000/api/upload-image', formData);

                const { url } = res?.data;

                if (url) {
                    editor.chain().focus().setImage({ src: url }).run()
                }
            } catch (err) {
                console.error('Image upload failed:', err.response?.data || err.message);
                alert('Image upload failed');
            }
        };

        input.click();
    };
    // Read the current editor's state, and re-render the component when it changes
    const editorState = useEditorState({
        editor,
        selector: ctx => {
            return {
                isBold: ctx.editor?.isActive('bold') ?? false,
                canBold: ctx.editor?.can().chain().toggleBold().run() ?? false,
                isItalic: ctx.editor?.isActive('italic') ?? false,
                canItalic: ctx.editor?.can().chain().toggleItalic().run() ?? false,
                isStrike: ctx.editor?.isActive('strike') ?? false,
                canStrike: ctx.editor?.can().chain().toggleStrike().run() ?? false,
                isCode: ctx.editor?.isActive('code') ?? false,
                canCode: ctx.editor?.can().chain().toggleCode().run() ?? false,
                canClearMarks: ctx.editor?.can().chain().unsetAllMarks().run() ?? false,
                isParagraph: ctx.editor?.isActive('paragraph') ?? false,
                isHeading1: ctx.editor?.isActive('heading', { level: 1 }) ?? false,
                isHeading2: ctx.editor?.isActive('heading', { level: 2 }) ?? false,
                isHeading3: ctx.editor?.isActive('heading', { level: 3 }) ?? false,
                isHeading4: ctx.editor?.isActive('heading', { level: 4 }) ?? false,
                isHeading5: ctx.editor?.isActive('heading', { level: 5 }) ?? false,
                isHeading6: ctx.editor?.isActive('heading', { level: 6 }) ?? false,
                isBulletList: ctx.editor?.isActive('bulletList') ?? false,
                isOrderedList: ctx.editor?.isActive('orderedList') ?? false,
                isCodeBlock: ctx.editor?.isActive('codeBlock') ?? false,
                isBlockquote: ctx.editor?.isActive('blockquote') ?? false,
                canUndo: ctx.editor?.can().chain().undo().run() ?? false,
                canRedo: ctx.editor?.can().chain().redo().run() ?? false,
            }
        },
    })

    return (

        <div className="mb-3">
            <div className="flex flex-wrap gap-2 p-2 border border-gray-300 rounded-lg bg-gray-50">
                <button
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    disabled={!editorState.canBold}
                    className={`px-3 py-1 rounded border text-sm transition
        ${editorState.isBold ? 'bg-gray-200 border-gray-400 font-semibold' : 'bg-white border-gray-300'}
        ${!editorState.canBold ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}
      `}
                >
                    Bold
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    disabled={!editorState.canItalic}
                    className={`px-3 py-1 rounded border text-sm transition
        ${editorState.isItalic ? 'bg-gray-200 border-gray-400 font-semibold' : 'bg-white border-gray-300'}
        ${!editorState.canItalic ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}
      `}
                >
                    Italic
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    disabled={!editorState.canStrike}
                    className={`px-3 py-1 rounded border text-sm transition
        ${editorState.isStrike ? 'bg-gray-200 border-gray-400 font-semibold' : 'bg-white border-gray-300'}
        ${!editorState.canStrike ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}
      `}
                >
                    Strike
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleCode().run()}
                    disabled={!editorState.canCode}
                    className={`px-3 py-1 rounded border text-sm transition
        ${editorState.isCode ? 'bg-gray-200 border-gray-400 font-semibold' : 'bg-white border-gray-300'}
        ${!editorState.canCode ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}
      `}
                >
                    Code
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={`px-3 py-1 rounded border text-sm transition
    ${editorState.isBulletList
                            ? 'bg-gray-200 border-gray-400 font-semibold'
                            : 'bg-white border-gray-300 hover:bg-gray-100'}
  `}
                >
                    Bullet list
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={`px-3 py-1 rounded border text-sm transition
    ${editorState.isOrderedList
                            ? 'bg-gray-200 border-gray-400 font-semibold'
                            : 'bg-white border-gray-300 hover:bg-gray-100'}
  `}
                >
                    Ordered list
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                    className={`px-3 py-1 rounded border text-sm transition
    ${editorState.isCodeBlock
                            ? 'bg-gray-200 border-gray-400 font-semibold'
                            : 'bg-white border-gray-300 hover:bg-gray-100'}
  `}
                >
                    Code block
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    className={`px-3 py-1 rounded border text-sm transition
    ${editorState.isBlockquote
                            ? 'bg-gray-200 border-gray-400 font-semibold'
                            : 'bg-white border-gray-300 hover:bg-gray-100'}
  `}
                >
                    Blockquote
                </button>

                <button
                    onClick={() => editor.chain().focus().setParagraph().run()}
                    className={`px-3 py-1 rounded border text-sm transition
    ${editorState.isParagraph
                            ? 'bg-gray-200 border-gray-400 font-semibold'
                            : 'bg-white border-gray-300 hover:bg-gray-100'}
  `}
                >
                    Paragraph
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                    className={`px-3 py-1 rounded border text-sm transition
        ${editorState.isHeading1 ? 'bg-gray-200 border-gray-400 font-semibold' : 'bg-white border-gray-300'}
        hover:bg-gray-100
      `}
                >
                    H1
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    className={`px-3 py-1 rounded border text-sm transition
        ${editorState.isHeading2 ? 'bg-gray-200 border-gray-400 font-semibold' : 'bg-white border-gray-300'}
        hover:bg-gray-100
      `}
                >
                    H2
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                    className={`px-3 py-1 rounded border text-sm transition
        ${editorState.isHeading3 ? 'bg-gray-200 border-gray-400 font-semibold' : 'bg-white border-gray-300'}
        hover:bg-gray-100
      `}
                >
                    H3
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
                    className={`px-3 py-1 rounded border text-sm transition
        ${editorState.isHeading4 ? 'bg-gray-200 border-gray-400 font-semibold' : 'bg-white border-gray-300'}
        hover:bg-gray-100
      `}
                >
                    H4
                </button>

                <button
                    onClick={addImage}
                    className="px-3 py-1 rounded border text-sm bg-white border-gray-300 
             hover:bg-gray-100 transition 
             disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Insert Image
                </button>

                {/* Repeat similar pattern for H2–H6, lists, blockquote, undo/redo */}
                <button
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={!editorState.canUndo}
                    className={`px-3 py-1 rounded border text-sm transition
    ${!editorState.canUndo
                            ? 'opacity-50 cursor-not-allowed bg-white border-gray-300'
                            : 'bg-white border-gray-300 hover:bg-gray-100'}
  `}
                >
                    Undo
                </button>

                <button
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={!editorState.canRedo}
                    className={`px-3 py-1 rounded border text-sm transition
    ${!editorState.canRedo
                            ? 'opacity-50 cursor-not-allowed bg-white border-gray-300'
                            : 'bg-white border-gray-300 hover:bg-gray-100'}
  `}
                >
                    Redo
                </button>

            </div>
        </div>
    )
}

export default ({ content, setContent, updateBlogDetails }) => {

    const editor = useEditor({
        extensions,
        immediatelyRender: false,
        shouldRerenderOnTransaction: false,
        content: updateBlogDetails?.content || 'Type here...',

        onUpdate: ({ editor }) => {
            const html = editor.getHTML()
            setContent(html)
        },

    })
    return (
        <div>
            <MenuBar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    )
}