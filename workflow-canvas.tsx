import { useCallback, useEffect, useMemo } from "react";
import ReactFlow, {
  type Connection,
  type Edge,
  type Node,
  type NodeMouseHandler,
  useNodesState,
  Background,
  Controls,
  MiniMap,
} from "reactflow";
import "reactflow/dist/style.css";
import { useStore } from "zustand";
import { workflowStore } from "./workflow-store";

function buildCanvasNodes(
  storeNodes: ReturnType<typeof workflowStore.getState>["nodes"],
  selectedNodeId: string | null,
): Node[] {
  return storeNodes.map((node) => ({
    id: node.id,
    type: "default",
    position: {
      x: node.data.x,
      y: node.data.y,
    },
    data: {
      label: node.data.title ?? node.data.label ?? node.type,
    },
    selected: node.id === selectedNodeId,
  }));
}

function buildCanvasEdges(
  storeEdges: ReturnType<typeof workflowStore.getState>["edges"],
): Edge[] {
  return storeEdges.map((edge) => ({
    id: `${edge.source}-${edge.target}`,
    source: edge.source,
    target: edge.target,
  }));
}

export function WorkflowCanvas(): JSX.Element {
  const nodes = useStore(workflowStore, (state) => state.nodes);
  const edges = useStore(workflowStore, (state) => state.edges);
  const selectedNodeId = useStore(workflowStore, (state) => state.selectedNodeId);
  const connectNodes = useStore(workflowStore, (state) => state.connectNodes);
  const setSelectedNode = useStore(workflowStore, (state) => state.setSelectedNode);
  const updateNode = useStore(workflowStore, (state) => state.updateNode);

  const canvasNodes = useMemo(
    () => buildCanvasNodes(nodes, selectedNodeId),
    [nodes, selectedNodeId],
  );
  const canvasEdges = useMemo(() => buildCanvasEdges(edges), [edges]);

  const [localNodes, setLocalNodes, onNodesChange] = useNodesState(canvasNodes);

  useEffect(() => {
    setLocalNodes(canvasNodes);
  }, [canvasNodes, setLocalNodes]);

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) {
        return;
      }

      connectNodes({ source: connection.source, target: connection.target });
    },
    [connectNodes],
  );

  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode],
  );

  const onNodeDragStop: NodeMouseHandler = useCallback(
    (_event, node) => {
      updateNode(node.id, { x: node.position.x, y: node.position.y });
    },
    [updateNode],
  );

  return (
    <div style={{ width: "100%", height: "100%", minHeight: 500 }}>
      <ReactFlow
        nodes={localNodes}
        edges={canvasEdges}
        onNodesChange={onNodesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onNodeDragStop={onNodeDragStop}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}
