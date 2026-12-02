import React from 'react';
import { GraphNode, GraphEdge } from './GraphTypes';

interface GraphRendererProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export const GraphRenderer: React.FC<GraphRendererProps> = ({
  nodes,
  edges,
}) => {
  const markerPrefix = React.useId().replace(/:/g, "");
  const NODE_RADIUS = 20;

  // Render edges
  const renderEdge = (edge: GraphEdge) => {
    const sourceNode = nodes.find(n => n.id === edge.source);
    const targetNode = nodes.find(n => n.id === edge.target);

    if (!sourceNode || !targetNode) return null;

    const dx = targetNode.x - sourceNode.x;
    const dy = targetNode.y - sourceNode.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance === 0) return null;

    const targetX = targetNode.x - (dx * NODE_RADIUS) / distance;
    const targetY = targetNode.y - (dy * NODE_RADIUS) / distance;
    const sourceX = sourceNode.x + (dx * NODE_RADIUS) / distance;
    const sourceY = sourceNode.y + (dy * NODE_RADIUS) / distance;

    const midX = (sourceX + targetX) / 2;
    const midY = (sourceY + targetY) / 2;

    const label = edge.label ?? edge.weight;
    const labelWidth = Math.max(24, String(label).length * 8 + 12);
    const markerId = `${markerPrefix}-${edge.state}`;

    return (
      <g key={edge.id} className={`lc-graph-edge-group ${edge.state}`}>
        <line
          x1={sourceX}
          y1={sourceY}
          x2={targetX}
          y2={targetY}
          className={`lc-graph-edge ${edge.state}`}
          markerEnd={edge.isDirected ? `url(#${markerId})` : undefined}
        />
        {label !== undefined && <g transform={`translate(${midX}, ${midY})`}>
          <rect x={-labelWidth/2} y="-10" width={labelWidth} height="20" fill="var(--paper)" stroke="var(--line)" rx="8"/>
          <text className="lc-graph-edge-weight">{label}</text>
        </g>}
      </g>
    );
  };

  if (!nodes || nodes.length === 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', color: 'var(--muted)' }}>
        No graph data
      </div>
    );
  }

  return (
    <div className="graph-figure"><svg role="img" aria-label="Graph execution state"
      viewBox={`${Math.min(...nodes.map(n=>n.x))-55} ${Math.min(...nodes.map(n=>n.y))-48} ${Math.max(...nodes.map(n=>n.x))-Math.min(...nodes.map(n=>n.x))+110} ${Math.max(...nodes.map(n=>n.y))-Math.min(...nodes.map(n=>n.y))+96}`}
      preserveAspectRatio="xMidYMid meet"

    >
      <defs>
        {['default', 'active', 'relaxed', 'rejected', 'mst', 'back', 'thread'].map(state => {
          let color = 'var(--line)';
          if (state === 'active') color = 'var(--amber)';
          if (state === 'relaxed') color = 'var(--green)';
          if (state === 'rejected') color = 'var(--muted)';
          if (state === 'mst') color = 'var(--amber)';
          if (state === 'back') color = 'var(--red)';
          if (state === 'thread') color = 'var(--blue)';

          return (
            <marker
              key={state}
              id={`${markerPrefix}-${state}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill={color} />
            </marker>
          );
        })}
      </defs>

      <g className="lc-graph-edges">
        {edges.map(renderEdge)}
      </g>

      <g className="lc-graph-nodes">
        {nodes.map(node => (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`} className={`lc-graph-node ${node.state}`}>
            <circle r={NODE_RADIUS} />
            <text>{node.label || node.id}</text>
            {node.distance !== undefined && (
              <text y={-30} className="lc-graph-extra-label">{node.distance}</text>
            )}
            {node.extraData !== undefined && (
              <text y={30} className="lc-graph-extra-label">{node.extraData}</text>
            )}
          </g>
        ))}
      </g>
    </svg><div className="graph-legend">{[["Unvisited","muted"],["In queue / stack","blue"],["Exploring","amber"],["Finalized / MST","green"]].map(([label,color])=><span key={label} style={{"--key":"var(--"+color+")"} as React.CSSProperties}>{label}</span>)}</div></div>
  );
};
