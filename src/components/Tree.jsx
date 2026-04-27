import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronDown, Plus, MoreVertical, Edit2 } from 'lucide-react';
import { useStore } from '../store';

export default function Tree({ node, level }) {
  const [expanded, setExpanded] = useState(true);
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
    setExpanded(!expanded);
  };

  const handleSelect = () => {
    if (!isContainer) {
      setActiveNode(node.id);
    }
  };

  const handleAddChild = (e, type) => {
    e.stopPropagation();
    if (!isContainer) return;
    
    const id = `node-${Date.now()}`;
    const newNode = {
      id,
      type,
      name: `New ${type === 'container' ? 'Collection' : 'Item'}`,
      ...(type === 'container' ? { children: [] } : { content: '<p>Start typing...</p>' })
    };
    
    addNode(node.id, newNode);
    setExpanded(true);
    setSearchQuery('');
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    removeNode(node.id);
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
            expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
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
              <MoreVertical size={14} />
            </button>
          </div>
        </div>
      </div>
      
      {isContainer && expanded && node.children && (
        <div className="children-container">
          {node.children.map(child => (
            <Tree key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
