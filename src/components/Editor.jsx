import React, { useEffect, useState, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TiptapImage from '@tiptap/extension-image';
import TiptapLink from '@tiptap/extension-link';
import { Node, mergeAttributes } from '@tiptap/core';
import { Bold, Italic, Code, Link as LinkIcon, Eraser, Type, Heading1, Heading2, Heading3, PlusCircle } from 'lucide-react';

const VideoNode = Node.create({
  name: 'video',
  group: 'block',
  atom: true,

  addAttributes() {
    return {
      src: {
        default: null,
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'video',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['video', mergeAttributes(HTMLAttributes, { controls: 'true', style: 'max-width: 100%; border-radius: 8px; margin-top: 10px; margin-bottom: 10px;' })]
  },
});


export default function Editor({ activeNodeId, title, nodePath, initialContent, onUpdateContent }) {
  const [isWidgetDropdownOpen, setIsWidgetDropdownOpen] = useState(false);
  const fileInputRef = useRef(null);
  const [fileType, setFileType] = useState(null);
  const [isLinkPopoverOpen, setIsLinkPopoverOpen] = useState({ open: false, url: '' });
  
  const activeNodeIdRef = useRef(activeNodeId);
  const onUpdateContentRef = useRef(onUpdateContent);

  useEffect(() => {
    activeNodeIdRef.current = activeNodeId;
  }, [activeNodeId]);

  useEffect(() => {
    onUpdateContentRef.current = onUpdateContent;
  }, [onUpdateContent]);

  const editor = useEditor({
    extensions: [
      StarterKit,
      TiptapImage.configure({
        HTMLAttributes: {
          style: 'max-width: 100%; border-radius: 8px; margin-top: 10px; margin-bottom: 10px;',
        },
      }),
      TiptapLink.configure({
        openOnClick: false,
        autolink: true,
      }),
      VideoNode,
    ],
    content: initialContent || '',
    onUpdate: ({ editor }) => {
      onUpdateContentRef.current(activeNodeIdRef.current, editor.getHTML());
    },
  });

  // Sync editor content when active node changes
  useEffect(() => {
    if (editor && activeNodeId) {
      if (editor.getHTML() !== initialContent) {
        editor.commands.setContent(initialContent || '');
      }
    }
  }, [activeNodeId, editor, initialContent]);


  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && editor) {
      if (fileType === 'image') {
        const fileUrl = URL.createObjectURL(file);
        editor.commands.setImage({ src: fileUrl });
        URL.revokeObjectURL(fileUrl);
      } else if (fileType === 'video') {
        const fileUrl = URL.createObjectURL(file);
        editor.commands.insertContent({ type: 'video', attrs: { src: fileUrl } });
        URL.revokeObjectURL(fileUrl);
      } else if (fileType === 'assessment') {
        editor.commands.insertContent(`<p>[Assessment Item: ${file.name}]</p>`);
      }
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerFileInput = (type) => {
    setFileType(type);
    if (fileInputRef.current) {
      if (type === 'image') fileInputRef.current.accept = 'image/*';
      else if (type === 'video') fileInputRef.current.accept = 'video/*';
      else fileInputRef.current.accept = '*/*';
      
      fileInputRef.current.click();
    }
    setIsWidgetDropdownOpen(false);
  };

  const applyLink = () => {
    const { url } = isLinkPopoverOpen;
    if (!url) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
    } else {
      editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
    }
    setIsLinkPopoverOpen({ open: false, url: '' });
  };

  if (!editor) {
    return null;
  }

  return (
    <div className="editor-area">
      <div className="editor-header">
        <div className="breadcrumbs">
          {nodePath && nodePath.join(' > ')}
          <span style={{ marginLeft: 8, color: '#0066cc', cursor: 'pointer' }}>Add team member</span>
        </div>
        
        <h1 className="editor-title">{title}</h1>
        
        <div className="editor-toolbar" style={{ display: 'flex', gap: '8px', marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
          <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`icon-btn ${editor.isActive('bold') ? 'is-active' : ''}`}
            title="Bold"
          >
            <Bold size={16} />
          </button>
          <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`icon-btn ${editor.isActive('italic') ? 'is-active' : ''}`}
            title="Italic"
          >
            <Italic size={16} />
          </button>
          <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleCode().run()}
            className={`icon-btn ${editor.isActive('code') ? 'is-active' : ''}`}
            title="Code"
          >
            <Code size={16} />
          </button>
          <button 
            className={`icon-btn ${editor.isActive('link') ? 'is-active' : ''}`} 
            title="Link" 
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              const prev = editor.getAttributes('link').href || '';
              setIsLinkPopoverOpen({ open: true, url: prev });
            }}
          >
            <LinkIcon size={16} />
          </button>
          <div style={{ width: '1px', backgroundColor: 'var(--border-color)', margin: '0 8px' }}></div>
          <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={`icon-btn ${editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}`}
          >
            H1
          </button>
          <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={`icon-btn ${editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}`}
          >
            H2
          </button>
            <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={`icon-btn ${editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}`}
          >
            H3
          </button>
          <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().setParagraph().run()}
            className={`icon-btn ${editor.isActive('paragraph') ? 'is-active' : ''}`}
          >
            P
          </button>
            <button onMouseDown={(e) => e.preventDefault()} className="icon-btn" onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()} title="Clear Formatting">
            <Eraser size={16} />
          </button>
          <div style={{ position: 'relative', marginLeft: 'auto' }}>
            <button className="icon-btn" title="Add Widget" onClick={() => setIsWidgetDropdownOpen(!isWidgetDropdownOpen)}>
              <PlusCircle size={16} />
            </button>
            {isWidgetDropdownOpen && (
              <div className="widget-dropdown" style={{ right: 0, top: '100%', marginTop: '4px' }}>
                <div className="dropdown-item" onClick={() => triggerFileInput('video')}>
                  Video
                </div>
                <div className="dropdown-item" onClick={() => triggerFileInput('assessment')}>
                  Assessment Item
                </div>
                <div className="dropdown-item" onClick={() => triggerFileInput('image')}>
                  Image
                </div>
              </div>
            )}
          </div>
        </div>

        {isLinkPopoverOpen.open && (
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            <input
              autoFocus
              type="text"
              placeholder="https://"
              value={isLinkPopoverOpen.url}
              onChange={e => setIsLinkPopoverOpen(p => ({ ...p, url: e.target.value }))}
              onKeyDown={e => {
                if (e.key === 'Enter') applyLink();
                if (e.key === 'Escape') setIsLinkPopoverOpen({ open: false, url: '' });
              }}
              style={{ flex:1, padding:'6px 10px', borderRadius:'4px', border:'1px solid var(--border-color)', background:'var(--bg-secondary)', color:'var(--text-primary)', fontSize:'13px' }}
            />
            <button onClick={applyLink} style={{ padding:'6px 12px', background:'#d93025', color:'white', border:'none', borderRadius:'4px', cursor:'pointer', fontSize:'13px', fontWeight:500 }}>Insert</button>
            <button onClick={() => setIsLinkPopoverOpen({ open:false, url:'' })} style={{ padding:'6px 10px', background:'transparent', border:'1px solid var(--border-color)', borderRadius:'4px', cursor:'pointer', fontSize:'13px', color:'var(--text-primary)' }}>Cancel</button>
          </div>
        )}

        <EditorContent editor={editor} />

        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={handleFileSelect} 
        />
      </div>
    </div>
  );
}
