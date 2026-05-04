import React, { useCallback, useRef } from 'react';
import { useStore } from '../store';
import { findNodePath, getActiveNodeContent } from '../utils';
import Editor from './Editor';

/**
 * A custom hook that returns a memoized, debounced version of the provided callback.
 * 
 * @param {Function} callback - The function to debounce.
 * @param {number} delay - The delay in milliseconds.
 * @returns {Function} A debounced version of the callback.
 */
function useDebounceCallback(callback, delay) {
  const timeoutRef = useRef(null);
  const callbackRef = useRef(callback);

  React.useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback((...args) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      callbackRef.current(...args);
    }, delay);
  }, [delay]);
}

export default function EditorContainer() {
  const tree = useStore(state => state.tree);
  const activeNodeId = useStore(state => state.activeNodeId);
  const updateNodeContent = useStore(state => state.updateNodeContent);

  const debouncedUpdateContent = useDebounceCallback((id, content) => {
    updateNodeContent(id, content);
  }, 300);

  if (!activeNodeId) {
    return (
      <div className="editor-area" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Select an item from the sidebar to edit.</p>
      </div>
    );
  }

  const nodePath = findNodePath(tree, activeNodeId);
  const title = nodePath ? nodePath[nodePath.length - 1] : 'WYSIWYG Editor';
  const initialContent = getActiveNodeContent(tree, activeNodeId) || '';

  return (
    <Editor 
      activeNodeId={activeNodeId}
      title={title}
      nodePath={nodePath}
      initialContent={initialContent}
      onUpdateContent={debouncedUpdateContent}
    />
  );
}
