# Workflow Designer Prototype

## 1. Project Overview
This project is a production-grade frontend prototype for a Workflow Designer web app, built with modular architecture and strict type safety.

Core goals achieved:
- Registry-driven node system
- Pure workflow engine separated from React UI
- Schema-driven node configuration forms
- Zustand state management without prop drilling
- Simulation execution with async behavior through service abstraction

## 2. Folder Structure Explanation
Required structure under src has been implemented and is active:

- src/app: Top-level app composition
- src/core: Reserved for app-agnostic core orchestration modules
- src/workflow: Pure workflow engine (validation, traversal, serialization)
- src/nodes: Node components and registry definitions
- src/simulation: Simulation engine, hooks, and UI panel
- src/features: Feature slices root
- src/features/simulation: Simulation feature placeholder slice
- src/canvas: React Flow canvas components and hooks
- src/node-config: Dynamic form renderer and node configuration panel
- src/sidebar: Registry-driven node palette and hooks
- src/services: API abstraction layer for automations and simulation
- src/store: Zustand workflow state store
- src/shared: Shared hooks/utilities
- src/types: Domain contracts (workflow, registry schema, simulation, automations)

## 3. Architecture Decisions
- Node Registry Pattern:
  - Centralized registry in src/nodes/nodeRegistry.ts.
  - Each node defines type, label, defaultData, schema, and UI component.
- State Management:
  - Single Zustand store (nodes, edges, selectedNodeId) with required actions:
    - addNode
    - updateNode
    - deleteNode
    - connectNodes
  - Additional setNodes/setEdges actions added to support React Flow change events.
- Dynamic Forms:
  - Generic form renderer in src/node-config/components/DynamicFormRenderer.tsx.
  - Supports input, select, and toggle via schema metadata.
- Pure Engine:
  - Validation, traversal, serialization live in src/workflow/engine and avoid React/runtime UI coupling.
- Service Layer:
  - Components do not call APIs directly.
  - automation.service.ts and simulation.service.ts mediate all data retrieval/execution.

## 4. Progress Log (Chronological Updates)
### 2026-04-19 - Phase 1: Project setup + folder structure + Zustand store
Implemented:
- Vite + React + TypeScript project scaffolded.
- strict mode enabled in tsconfig.app.json.
- Zustand installed and workflow store added in src/store/workflowStore.ts.
- Required folder structure created, including src/features/simulation.
- Baseline workflow types added.

### 2026-04-19 - Phase 2: Node registry + basic canvas
Implemented:
- React Flow installed and integrated.
- Central node registry created in src/nodes/nodeRegistry.ts.
- Reusable base node component added in src/nodes/components/BaseNode.tsx.
- Canvas component and interaction hook added:
  - src/canvas/components/WorkflowCanvas.tsx
  - src/canvas/hooks/useCanvasInteractions.ts

### 2026-04-19 - Phase 3: Dynamic node system + node creation
Implemented:
- Sidebar node palette reads available nodes from registry.
- Registry-based node creation hook and UI added:
  - src/sidebar/hooks/useNodePalette.ts
  - src/sidebar/components/NodeSidebar.tsx
- Node creation no longer depends on hardcoded per-node UI logic.

### 2026-04-19 - Phase 4: Node configuration panel (dynamic forms)
Implemented:
- Generic schema-driven form renderer:
  - src/node-config/components/DynamicFormRenderer.tsx
- Node selection config hook:
  - src/node-config/hooks/useSelectedNodeConfig.ts
- Config panel wired to selected node:
  - src/node-config/components/NodeConfigPanel.tsx

### 2026-04-19 - Phase 5: Workflow engine (validation + traversal)
Implemented:
- Pure validation engine with checks for:
  - start-node rule (incoming degree based)
  - missing/disconnected edges
  - cycle detection
- Pure traversal engine (topological order).
- Pure serialization module for JSON export.
- Files:
  - src/workflow/engine/validateGraph.ts
  - src/workflow/engine/traverseGraph.ts
  - src/workflow/engine/serializeWorkflow.ts

### 2026-04-19 - Phase 6: Simulation panel + execution logic
Implemented:
- Async simulation engine based on traversal order:
  - src/simulation/engine/simulateWorkflow.ts
- Simulation runner hook and UI panel:
  - src/simulation/hooks/useSimulationRunner.ts
  - src/simulation/components/SimulationPanel.tsx
- Step-by-step execution log and validation error display.

### 2026-04-19 - Phase 7: Service layer + mock APIs
Implemented:
- Mock automation service (GET automations):
  - src/services/automation.service.ts
- Mock simulation service (POST simulate abstraction):
  - src/services/simulation.service.ts
- Shared automation hook added for schema options:
  - src/shared/hooks/useAutomations.ts

### 2026-04-19 - Phase 8: Final cleanup + README completion
Implemented:
- App composition finalized in src/app/App.tsx.
- Styling consolidated for desktop/mobile layout in src/index.css.
- Type contracts refined for strict React Flow compatibility.
- Full production build validation completed successfully.

### 2026-04-19 - Post Phase 8: Runtime blank-screen fix
Implemented:
- Reproduced and fixed runtime blank screen caused by an infinite render loop.
- Root cause: Zustand v5 selectors returning new object snapshots without shallow memoization.
- Applied `useShallow` selector wrapping in:
  - src/app/App.tsx
  - src/canvas/hooks/useCanvasInteractions.ts
  - src/node-config/hooks/useSelectedNodeConfig.ts
  - src/sidebar/hooks/useNodePalette.ts
  - src/simulation/hooks/useSimulationRunner.ts
- Verified runtime behavior by launching app, adding a node, and running simulation successfully.

## 5. Pending Features
- Unit and integration tests for:
  - store actions
  - workflow engine modules
  - dynamic form rendering behavior
- Persistence strategy (local storage or backend save/load).
- Edge-case UX polish for large graphs and validation ergonomics.

## 6. Future Improvements
- Add plugin-style external node packs that register into nodeRegistry at runtime.
- Introduce command stack (undo/redo) in store layer.
- Add workflow import/export UI using serialized JSON.
- Add stronger graph diagnostics (unreachable subgraphs, branch convergence hints).

## 7. How to Run
1. Install dependencies:
   npm install
2. Start development server:
   npm run dev
3. Build production bundle:
   npm run build
4. Preview production build:
   npm run preview
