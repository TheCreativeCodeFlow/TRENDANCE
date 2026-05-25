import { useStore } from "zustand";
import { workflowStore } from "./workflow-store";

function isEditablePrimitive(value: unknown): value is string | number | boolean | null {
  return (
    typeof value === "string"
    || typeof value === "number"
    || typeof value === "boolean"
    || value === null
  );
}

export function WorkflowNodeConfigPanel(): JSX.Element {
  const selectedNodeId = useStore(workflowStore, (state) => state.selectedNodeId);
  const nodes = useStore(workflowStore, (state) => state.nodes);
  const updateNode = useStore(workflowStore, (state) => state.updateNode);

  const selectedNode = nodes.find((node) => node.id === selectedNodeId) ?? null;

  if (!selectedNode) {
    return (
      <aside style={{ width: 280, padding: 12, borderLeft: "1px solid #ddd" }}>
        <h3 style={{ marginTop: 0 }}>Node Config</h3>
        <p style={{ margin: 0 }}>Select a node to edit its data.</p>
      </aside>
    );
  }

  const titleValue = typeof selectedNode.data.title === "string" ? selectedNode.data.title : "";
  const roleValue = typeof selectedNode.data.role === "string" ? selectedNode.data.role : "";

  const editableEntries = Object.entries(selectedNode.data).filter(([key, value]) => {
    if (key === "title" || key === "role" || key === "x" || key === "y") {
      return false;
    }

    return isEditablePrimitive(value);
  });

  return (
    <aside style={{ width: 280, padding: 12, borderLeft: "1px solid #ddd" }}>
      <h3 style={{ marginTop: 0 }}>Node Config</h3>
      <p style={{ marginTop: 0 }}>ID: {selectedNode.id}</p>

      <div style={{ display: "grid", gap: 8 }}>
        <label>
          Title
          <input
            type="text"
            value={titleValue}
            onChange={(event) => {
              updateNode(selectedNode.id, { title: event.target.value });
            }}
            style={{ width: "100%" }}
          />
        </label>

        <label>
          Role
          <input
            type="text"
            value={roleValue}
            onChange={(event) => {
              updateNode(selectedNode.id, { role: event.target.value });
            }}
            style={{ width: "100%" }}
          />
        </label>

        {editableEntries.map(([key, value]) => {
          if (typeof value === "boolean") {
            return (
              <label key={key}>
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(event) => {
                    updateNode(selectedNode.id, { [key]: event.target.checked });
                  }}
                />
                {" "}
                {key}
              </label>
            );
          }

          return (
            <label key={key}>
              {key}
              <input
                type="text"
                value={value === null ? "" : String(value)}
                onChange={(event) => {
                  updateNode(selectedNode.id, { [key]: event.target.value });
                }}
                style={{ width: "100%" }}
              />
            </label>
          );
        })}
      </div>
    </aside>
  );
}
