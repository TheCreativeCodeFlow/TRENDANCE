import { useNodePalette } from '../hooks/useNodePalette';

const NodeSidebar = () => {
  const { definitions, addNodeFromRegistry } = useNodePalette();

  return (
    <aside className="sidebar-panel" aria-label="Node palette">
      <h2>Nodes</h2>
      <p>Registry-driven node types</p>
      <ul>
        {definitions.map((definition) => (
          <li key={definition.type}>
            <button type="button" onClick={() => addNodeFromRegistry(definition.type)}>
              {definition.label}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export { NodeSidebar };
