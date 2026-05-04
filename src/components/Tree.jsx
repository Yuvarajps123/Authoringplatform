import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronDown, Plus, Trash2, Edit2 } from 'lucide-react';
import { NEW_COLLECTION_NAME, NEW_ITEM_NAME, DEFAULT_LEAF_CONTENT } from '../constants';
import { useStore } from '../store';

export default function Tree({ node, level }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(node.name);
  const inputRef = useRef(null);

  const activeNodeId = useStore(state => state.activeNodeId);
  const setActiveNode = useStore(state => state.setActiveNode);
  const addNode = useStore(state => state.addNode);
  const removeNode = useStore(state => state.removeNode);
  const renameNode = useStore(state => state.renameNode);
  const setSearchQuery = useStore(state => state.setSearchQuery);

  const isContainer = node.type === 'container';
  const isActive = activeNodeId === node.id;

  const handleToggle = (e) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const handleSelect = () => {
    if (!isContainer) {
      setActiveNode(node.id);
    }
  };

  const handleAddChild = (e, type) => {
    e.stopPropagation();
    if (!isContainer) return;
    
    const id = `node-${crypto.randomUUID()}`;
    const newNode = {
      id,
      type,
      name: type === 'container' ? NEW_COLLECTION_NAME : NEW_ITEM_NAME,
      ...(type === 'container' ? { children: [] } : { content: DEFAULT_LEAF_CONTENT })
    };
    
    addNode(node.id, newNode);
    setIsExpanded(true);
    setSearchQuery('');
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete "${node.name}"? This action cannot be undone.`)) {
      removeNode(node.id);
    }
  };

  const startRename = (e) => {
    e.stopPropagation();
    setIsEditing(true);
    setEditName(node.name);
  };

  const commitRename = () => {
    if (editName.trim() && editName !== node.name) {
      renameNode(node.id, editName.trim());
    } else {
      setEditName(node.name);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') commitRename();
    if (e.key === 'Escape') {
      setEditName(node.name);
      setIsEditing(false);
    }
  };

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  return (
    <div className="tree-node-wrapper">
      <div 
        className={`tree-node-content ${isActive ? 'active' : ''}`}
        style={{ paddingLeft: `${level * 16 + 16}px` }}
        onClick={handleSelect}
      >
        <div className="node-toggle" onClick={handleToggle}>
          {isContainer ? (
            isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
          ) : (
            <span style={{ width: 14 }}></span> // Spacer for alignment
          )}
        </div>
        
        <div className="node-name">
          {isEditing ? (
            <input
              ref={inputRef}
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onBlur={commitRename}
              onKeyDown={handleKeyDown}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                borderRadius: '4px',
                padding: '2px 4px',
                outline: 'none',
                fontSize: '14px',
                fontFamily: 'inherit'
              }}
            />
          ) : (
            node.name
          )}
        </div>
        
        <div className="node-actions">
          <button className="node-action-btn" onClick={startRename} title="Rename">
            <Edit2 size={14} />
          </button>
          {isContainer && (
            <button 
              className="node-action-btn" 
              onClick={(e) => handleAddChild(e, 'leaf')}
              title="Add Item"
            >
              <Plus size={14} />
            </button>
          )}
          <div style={{position: 'relative'}}>
            <button className="node-action-btn" onClick={handleDelete} title="Delete">
              <Trash2 size={14} color="#d93025" />
            </button>
          </div>
        </div>
      </div>
      
      {isContainer && isExpanded && node.children && (
        <div className="children-container">
          {node.children.map(child => (
            <Tree key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
