import React, { useEffect, useState, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TiptapImage from '@tiptap/extension-image';
import { Node, mergeAttributes } from '@tiptap/core';
import { Bold, Italic, Code, Link as LinkIcon, Eraser, Type, Heading1, Heading2, Heading3, PlusCircle } from 'lucide-react';
import { useStore } from '../store';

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

// Helper function to find a node recursively to get its name/breadcrumbs
const findNodePath = (nodes, targetId, currentPath = []) => {
  for (const node of nodes) {
    const path = [...currentPath, node.name];
    if (node.id === targetId) return path;
    if (node.children) {
      const result = findNodePath(node.children, targetId, path);
      if (result) return result;
    }
  }
  return null;
};

// Helper to get active node content
const getActiveNodeContent = (nodes, targetId) => {
  for (const node of nodes) {
    if (node.id === targetId) return node.content;
    if (node.children) {
      const result = getActiveNodeContent(node.children, targetId);
      if (result !== undefined) return result;
    }
  }
  return undefined;
};

export default function Editor() {
  const tree = useStore(state => state.tree);
  const activeNodeId = useStore(state => state.activeNodeId);
  const updateNodeContent = useStore(state => state.updateNodeContent);
  const [title, setTitle] = useState('');
  const [widgetDropdownOpen, setWidgetDropdownOpen] = useState(false);

  const fileInputRef = useRef(null);
  const [fileType, setFileType] = useState(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && editor) {
      const fileUrl = URL.createObjectURL(file);
      if (fileType === 'image') {
        editor.commands.setImage({ src: fileUrl });
      } else if (fileType === 'video') {
        editor.commands.insertContent({
          type: 'video',
          attrs: { src: fileUrl },
        });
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
    setWidgetDropdownOpen(false);
  };

  const nodePath = activeNodeId ? findNodePath(tree, activeNodeId) : null;
  const initialContent = activeNodeId ? getActiveNodeContent(tree, activeNodeId) : '';

  const editor = useEditor({
    extensions: [
      StarterKit,
      TiptapImage.configure({
        HTMLAttributes: {
          style: 'max-width: 100%; border-radius: 8px; margin-top: 10px; margin-bottom: 10px;',
        },
      }),
      VideoNode,
    ],
    content: initialContent || '',
    onUpdate: ({ editor }) => {
      if (activeNodeId) {
        updateNodeContent(activeNodeId, editor.getHTML());
      }
    },
  });

  // Sync editor content when active node changes
  useEffect(() => {
    if (editor && activeNodeId) {
      const content = getActiveNodeContent(tree, activeNodeId) || '';
      // Only update if the content actually differs (prevents cursor jumping)
      if (editor.getHTML() !== content) {
        editor.commands.setContent(content);
      }
      
      const path = findNodePath(tree, activeNodeId);
      setTitle(path ? path[path.length - 1] : 'WYSIWYG Editor');
    }
  }, [activeNodeId, editor, tree]);

  if (!activeNodeId || !editor) {
    return (
      <div className="editor-area" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Select an item from the sidebar to edit.</p>
      </div>
    );
  }

  return (
    <div className="editor-area">
      <div className="editor-header">
        <div className="breadcrumbs">
          {nodePath && nodePath.join(' > ')}
          <span style={{ marginLeft: 8, color: '#0066cc', cursor: 'pointer' }}>Add team member</span>
        </div>
        
        <h1 className="editor-title">{title}</h1>
        
        {editor && (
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
            <button className="icon-btn" title="Link" onMouseDown={(e) => e.preventDefault()}>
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
              <button className="icon-btn" title="Add Widget" onClick={() => setWidgetDropdownOpen(!widgetDropdownOpen)}>
                <PlusCircle size={16} />
              </button>
              {widgetDropdownOpen && (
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
