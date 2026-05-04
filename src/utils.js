// Helper function to find a node recursively to get its name/breadcrumbs
export const findNodePath = (nodes, targetId, currentPath = []) => {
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
export const getActiveNodeContent = (nodes, targetId) => {
  for (const node of nodes) {
    if (node.id === targetId) return node.content;
    if (node.children) {
      const result = getActiveNodeContent(node.children, targetId);
      if (result !== undefined) return result;
    }
  }
  return undefined;
};

// Helper to filter tree by search query
export const filterTree = (nodes, query) => {
  if (!query) return nodes;
  const lowerQuery = query.toLowerCase();

  return nodes.reduce((acc, node) => {
    const matches = node.name.toLowerCase().includes(lowerQuery);
    
    if (node.children) {
      const filteredChildren = filterTree(node.children, query);
      if (matches || filteredChildren.length > 0) {
        acc.push({ ...node, children: filteredChildren });
      }
    } else if (matches) {
      acc.push(node);
    }
    
    return acc;
  }, []);
};
