export const MODULE_TABS = ['Dashboard', 'Authoring', 'Analytics', 'Settings'];

export const DEFAULT_WYSIWYG_CONTENT = '<h2>WYSIWYG Editor</h2><p>This is the default content.</p>';

export const DEFAULT_LEAF_CONTENT = '<p>Start typing...</p>';

export const NEW_COLLECTION_NAME = 'New Collection';

export const NEW_ITEM_NAME = 'New Item';

export const INITIAL_TREE_DATA = [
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
          { id: 'leaf-editor', type: 'leaf', name: 'WYSIWYG Editor', content: DEFAULT_WYSIWYG_CONTENT }
        ]
      },
      { id: 'col-1-2', type: 'container', name: 'collection.1.2', children: [] }
    ]
  },
  { id: 'root-2', type: 'container', name: 'collection.2', children: [] }
];
