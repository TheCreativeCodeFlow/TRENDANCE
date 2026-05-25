import { useState } from "react";
import { useStore } from "zustand";
import { simulate, type Workflow } from "./workflow-engine";
import { WorkflowCanvas } from "./workflow-canvas";
import { WorkflowNodeConfigPanel } from "./workflow-node-config-panel";
import { WorkflowSidebar } from "./workflow-sidebar";
import { workflowStore } from "./workflow-store";

type SimulationStep = { step: number; nodeId: string };

export function WorkflowApp(): JSX.Element {
  const nodes = useStore(workflowStore, (state) => state.nodes);
  const edges = useStore(workflowStore, (state) => state.edges);

  const [simulationSteps, setSimulationSteps] = useState<SimulationStep[]>([]);
  const [simulationError, setSimulationError] = useState<string | null>(null);

  const runSimulation = (): void => {
    setSimulationError(null);

    try {
      const workflow: Workflow = {
        nodes,
        edges,
      };

      const result = simulate(workflow);
      setSimulationSteps(result);
    } catch (error) {
      setSimulationSteps([]);
      setSimulationError(error instanceof Error ? error.message : "Simulation failed.");
    }
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 280px", height: "100vh" }}>
      <WorkflowSidebar />

      <main style={{ display: "grid", gridTemplateRows: "1fr auto", minWidth: 0 }}>
        <WorkflowCanvas />

        <section style={{ borderTop: "1px solid #ddd", padding: 12 }}>
          <button type="button" onClick={runSimulation}>
            Run Simulation
          </button>

          {simulationError ? (
            <p style={{ color: "#b00020", marginBottom: 0 }}>Error: {simulationError}</p>
          ) : (
            <ol style={{ marginBottom: 0 }}>
              {simulationSteps.map((entry) => (
                <li key={`${entry.step}-${entry.nodeId}`}>
                  Step {entry.step}: {entry.nodeId}
                </li>
              ))}
            </ol>
          )}
        </section>
      </main>

      <WorkflowNodeConfigPanel />
    </div>
  );
}
