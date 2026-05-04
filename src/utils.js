/**
 * Recursively searches a tree of nodes to find the path (breadcrumbs) to a specific target node.
 * 
 * @param {Array<Object>} nodes - The array of tree nodes to search.
 * @param {string} targetId - The ID of the node to find.
 * @param {Array<string>} [currentPath=[]] - The accumulated path of node names during recursion.
 * @returns {Array<string>|null} An array of node names representing the path, or null if not found.
 */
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

/**
 * Recursively searches a tree of nodes to retrieve the content of a specific target node.
 * 
 * @param {Array<Object>} nodes - The array of tree nodes to search.
 * @param {string} targetId - The ID of the node whose content is being retrieved.
 * @returns {string|undefined} The content of the node, or undefined if the node is not found.
 */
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

/**
 * Filters a tree of nodes based on a search query, returning only matching nodes and their ancestors.
 * 
 * @param {Array<Object>} nodes - The array of tree nodes to filter.
 * @param {string} query - The search query string.
 * @returns {Array<Object>} A new array of filtered nodes.
 */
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
