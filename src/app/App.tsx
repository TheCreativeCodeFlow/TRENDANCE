import { WorkflowCanvas } from '../canvas/components/WorkflowCanvas';
import { NodeConfigPanel } from '../node-config/components/NodeConfigPanel';
import { NodeSidebar } from '../sidebar/components/NodeSidebar';
import { SimulationPanel } from '../simulation/components/SimulationPanel';
import { useWorkflowStore } from '../store/workflowStore';
import { useShallow } from 'zustand/react/shallow';

const App = () => {
  const { nodes, edges, selectedNodeId } = useWorkflowStore(
    useShallow((state) => ({
      nodes: state.nodes,
      edges: state.edges,
      selectedNodeId: state.selectedNodeId,
    })),
  );

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Workflow Designer</h1>
        <p>Registry-driven workflow canvas with schema-based node configuration.</p>
      </header>

      <section className="status-grid" aria-label="Workflow state summary">
        <article>
          <h2>Nodes</h2>
          <p>{nodes.length}</p>
        </article>
        <article>
          <h2>Edges</h2>
          <p>{edges.length}</p>
        </article>
        <article>
          <h2>Selection</h2>
          <p>{selectedNodeId ?? 'None'}</p>
        </article>
      </section>

      <section className="workspace-layout" aria-label="Workflow workspace">
        <NodeSidebar />
        <WorkflowCanvas />
        <NodeConfigPanel />
      </section>

      <SimulationPanel />
    </main>
  );
};

export { App };
