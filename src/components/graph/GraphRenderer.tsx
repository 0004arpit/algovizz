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

    const markerId = `arrow-${edge.state}`;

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
        {edge.weight !== undefined && (
          <g transform={`translate(${midX}, ${midY})`}>
            <rect x="-10" y="-10" width="20" height="20" fill="#1e1e1e" rx="4" />
            <text className="lc-graph-edge-weight">{edge.weight}</text>
          </g>
        )}
        {edge.label !== undefined && (
          <g transform={`translate(${midX}, ${midY})`}>
            <rect x="-10" y="-10" width="20" height="20" fill="#1e1e1e" rx="4" />
            <text className="lc-graph-edge-weight" fill="#9cdcfe">{edge.label}</text>
          </g>
        )}
      </g>
    );
  };

  if (!nodes || nodes.length === 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', color: '#858585' }}>
        No graph data
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 600 500"
      preserveAspectRatio="xMidYMid meet"
      style={{ width: '100%', height: '100%', minHeight: '300px' }}
    >
      <defs>
        {['default', 'active', 'relaxed', 'rejected', 'mst', 'back', 'thread'].map(state => {
          let color = '#3c3c3c';
          if (state === 'active') color = '#dcdcaa';
          if (state === 'relaxed') color = '#4ec9b0';
          if (state === 'rejected') color = '#858585';
          if (state === 'mst') color = '#d7ba7d';
          if (state === 'back') color = '#f14c4c';
          if (state === 'thread') color = '#c586c0';

          return (
            <marker
              key={state}
              id={`arrow-${state}`}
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
    </svg>
  );
};
