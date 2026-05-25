import { useStore } from "zustand";
import { WORKFLOW_NODE_TYPES, workflowStore } from "./workflow-store";

export function WorkflowSidebar(): JSX.Element {
  const addNode = useStore(workflowStore, (state) => state.addNode);

  return (
    <aside style={{ width: 220, padding: 12, borderRight: "1px solid #ddd" }}>
      <h3 style={{ marginTop: 0 }}>Add Node</h3>
      <div style={{ display: "grid", gap: 8 }}>
        {WORKFLOW_NODE_TYPES.map((type) => (
          <button key={type} type="button" onClick={() => addNode(type)}>
            {type}
          </button>
        ))}
      </div>
    </aside>
  );
}
