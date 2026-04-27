import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Helper function to recursively find and add a child
const recursivelyAddChild = (nodes, parentId, newNode) => {
  return nodes.map((node) => {
    if (node.id === parentId) {
      if (node.type !== 'container') return node;
      return { ...node, children: [...(node.children || []), newNode] };
    }
    if (node.children) {
      return { ...node, children: recursivelyAddChild(node.children, parentId, newNode) };
    }
    return node;
  });
};

// Helper function to recursively update content
const recursivelyUpdateContent = (nodes, nodeId, content) => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return { ...node, content };
    }
    if (node.children) {
      return { ...node, children: recursivelyUpdateContent(node.children, nodeId, content) };
    }
    return node;
  });
};

// Helper function to recursively remove a node
const recursivelyRemoveNode = (nodes, nodeId) => {
  return nodes.filter(node => node.id !== nodeId).map(node => {
    if (node.children) {
      return { ...node, children: recursivelyRemoveNode(node.children, nodeId) };
    }
    return node;
  });
};

// Helper function to recursively rename a node
const recursivelyRenameNode = (nodes, nodeId, newName) => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return { ...node, name: newName };
    }
    if (node.children) {
      return { ...node, children: recursivelyRenameNode(node.children, nodeId, newName) };
    }
    return node;
  });
};

export const useStore = create(
  persist(
    (set) => ({
      tree: [
        {
          id: 'root-1',
          type: 'container',
          name: 'collection.1',
          children: [
            {
              id: 'col-1-1',
              type: 'container',
              name: 'collection.1.1',
              children: [
                {
                  id: 'col-1-1-1',
                  type: 'container',
                  name: 'collection.1.1.1',
                  children: [
                    { id: 'leaf-1', type: 'leaf', name: 'Content Page 1.1.1.1', content: '' },
                    { id: 'leaf-2', type: 'leaf', name: 'Quiz', content: '' },
                    { id: 'leaf-3', type: 'leaf', name: 'Videos', content: '' }
                  ]
                },
                { id: 'leaf-editor', type: 'leaf', name: 'WYSIWYG Editor', content: '<h2>WYSIWYG Editor</h2><p>This is the default content.</p>' }
              ]
            },
            { id: 'col-1-2', type: 'container', name: 'collection.1.2', children: [] }
          ]
        },
        { id: 'root-2', type: 'container', name: 'collection.2', children: [] }
      ],
      activeNodeId: 'leaf-editor',
      searchQuery: '',
      activeModule: 'Authoring',
      
      setActiveModule: (module) => set({ activeModule: module }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      setActiveNode: (id) => set({ activeNodeId: id }),
      
      setTree: (newTree) => set({ tree: newTree }),
      
      addNode: (parentId, newNode) => set((state) => {
        if (!parentId) {
          // Add to root
          return { tree: [...state.tree, newNode] };
        }
        return { tree: recursivelyAddChild(state.tree, parentId, newNode) };
      }),
      
      removeNode: (nodeId) => set((state) => ({
        tree: recursivelyRemoveNode(state.tree, nodeId),
        activeNodeId: state.activeNodeId === nodeId ? null : state.activeNodeId
      })),

      renameNode: (nodeId, newName) => set((state) => ({
        tree: recursivelyRenameNode(state.tree, nodeId, newName)
      })),

      updateNodeContent: (nodeId, content) => set((state) => ({
        tree: recursivelyUpdateContent(state.tree, nodeId, content)
      }))
    }),
    {
      name: 'authoring-tree-storage',
    }
  )
);
