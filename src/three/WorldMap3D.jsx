import React, { useRef, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GLOBAL_NODES } from '../utils/constants';

// ─────────────────────────────────────────────
//  WORLD MAP — CSS/SVG-based (no Three.js overhead)
//  Highly optimized with animated connection lines and glowing nodes
// ─────────────────────────────────────────────

// ─────────────────────────────────────────────
//  CONNECTION LINE BETWEEN TWO NODES
// ─────────────────────────────────────────────
function ConnectionLine({ from, to, delay = 0, color = '#00D4FF' }) {
  const x1 = `${from.x}%`;
  const y1 = `${from.y}%`;
  const x2 = `${to.x}%`;
  const y2 = `${to.y}%`;

  // Bezier control point (arc upward)
  const midX = (from.x + to.x) / 2;
  const midY = Math.min(from.y, to.y) - 10;
  const d = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;

  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="0.3"
      strokeOpacity="0.4"
      strokeDasharray="4 2"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.4 }}
      transition={{ duration: 1.5, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

// ─────────────────────────────────────────────
//  GLOBE NODE
// ─────────────────────────────────────────────
function GlobeNode({ node, delay = 0, isHQ = false, onClick }) {
  const [hovered, setHovered] = useState(false);

  const sizeMap = { large: 10, medium: 7, small: 5 };
  const size = sizeMap[node.size] || 6;
  const color = isHQ ? '#00D4FF' : '#38BDF8';

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, type: 'spring', damping: 15 }}
      style={{ cursor: 'pointer' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick && onClick(node)}
    >
      {/* Pulsing ring 1 */}
      <motion.circle
        cx={`${node.x}%`}
        cy={`${node.y}%`}
        r={size * 2.5}
        fill="none"
        stroke={color}
        strokeWidth="0.5"
        opacity={0.3}
        animate={{ r: [size * 2, size * 4], opacity: [0.4, 0] }}
        transition={{ duration: 2, delay, repeat: Infinity, ease: 'easeOut' }}
      />

      {/* Pulsing ring 2 */}
      <motion.circle
        cx={`${node.x}%`}
        cy={`${node.y}%`}
        r={size * 2}
        fill="none"
        stroke={color}
        strokeWidth="0.8"
        opacity={0.2}
        animate={{ r: [size * 1.5, size * 3.5], opacity: [0.3, 0] }}
        transition={{ duration: 2, delay: delay + 0.5, repeat: Infinity, ease: 'easeOut' }}
      />

      {/* Outer glow */}
      <motion.circle
        cx={`${node.x}%`}
        cy={`${node.y}%`}
        r={size * 1.8}
        fill={color}
        opacity={hovered ? 0.2 : 0.08}
        style={{ transition: 'opacity 0.3s' }}
        filter="url(#glow)"
      />

      {/* Main dot */}
      <motion.circle
        cx={`${node.x}%`}
        cy={`${node.y}%`}
        r={hovered ? size * 1.3 : size}
        fill={color}
        opacity={0.9}
        style={{ transition: 'all 0.3s ease', filter: 'url(#glow)' }}
      />

      {/* HQ crown ring */}
      {isHQ && (
        <circle
          cx={`${node.x}%`}
          cy={`${node.y}%`}
          r={size * 1.6}
          fill="none"
          stroke={color}
          strokeWidth="1"
          opacity={0.6}
          strokeDasharray="3 2"
        />
      )}

      {/* Label */}
      <motion.text
        x={`${node.x}%`}
        y={`${node.y + 3.5}%`}
        textAnchor="middle"
        fill={hovered ? '#ffffff' : color}
        fontSize={hovered ? '3.5' : '3'}
        fontFamily="Inter, sans-serif"
        fontWeight="600"
        opacity={hovered ? 1 : 0.8}
        style={{ transition: 'all 0.3s ease', pointerEvents: 'none' }}
      >
        {node.name}
      </motion.text>
    </motion.g>
  );
}

// ─────────────────────────────────────────────
//  WORLD MAP PATHS (simplified continent outlines)
// ─────────────────────────────────────────────
const MAP_PATHS = {
  // North America
  northAmerica: "M 8 18 L 16 15 L 22 14 L 30 18 L 32 22 L 30 28 L 26 32 L 22 30 L 18 35 L 14 33 L 10 28 L 8 22 Z",
  // South America
  southAmerica: "M 20 38 L 28 36 L 32 40 L 34 48 L 32 58 L 28 64 L 22 62 L 18 54 L 18 44 Z",
  // Europe
  europe: "M 44 20 L 52 18 L 56 20 L 58 24 L 54 28 L 50 28 L 46 26 Z",
  // Africa
  africa: "M 46 30 L 56 28 L 60 34 L 62 46 L 58 60 L 52 66 L 46 62 L 44 50 L 42 38 Z",
  // Asia
  asia: "M 58 14 L 80 12 L 88 16 L 86 24 L 80 28 L 72 26 L 64 22 L 58 22 Z",
  // Australia
  australia: "M 76 54 L 86 52 L 90 58 L 88 64 L 80 66 L 74 62 Z",
};

// ─────────────────────────────────────────────
//  MAIN EXPORT: WorldMap3D (SVG-based)
// ─────────────────────────────────────────────
export default function WorldMap3D({ className = '' }) {
  const [activeNode, setActiveNode] = useState(null);

  // HQ is India
  const hqNode = GLOBAL_NODES.find((n) => n.type === 'hq');
  const otherNodes = GLOBAL_NODES.filter((n) => n.type !== 'hq');

  // Connections from HQ to other nodes
  const connections = useMemo(() => {
    if (!hqNode) return [];
    return otherNodes.map((node, i) => ({
      from: hqNode,
      to: node,
      delay: i * 0.15 + 0.5,
    }));
  }, [hqNode, otherNodes]);

  // Some cross-connections for visual richness
  const crossConnections = useMemo(() => [
    { from: GLOBAL_NODES[2], to: GLOBAL_NODES[6], delay: 2.0 }, // USA ↔ UK
    { from: GLOBAL_NODES[3], to: GLOBAL_NODES[6], delay: 2.2 }, // Germany ↔ UK
    { from: GLOBAL_NODES[1], to: GLOBAL_NODES[10], delay: 2.4 }, // China ↔ Japan
    { from: GLOBAL_NODES[4], to: GLOBAL_NODES[0], delay: 2.6 }, // UAE ↔ India
  ].filter((c) => c.from && c.to), []);

  return (
    <div className={`relative w-full ${className}`} style={{ aspectRatio: '2/1' }}>
      {/* Background grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,212,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.1) 1px, transparent 1px)',
          backgroundSize: '8% 8%',
        }}
      />

      <svg
        viewBox="0 0 100 50"
        className="w-full h-full"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="0.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Continent fills (simplified) */}
        {Object.values(MAP_PATHS).map((path, i) => (
          <motion.path
            key={i}
            d={path}
            fill="rgba(0, 212, 255, 0.06)"
            stroke="rgba(0, 212, 255, 0.2)"
            strokeWidth="0.3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.1 }}
          />
        ))}

        {/* HQ connections */}
        {connections.map((conn, i) => (
          <ConnectionLine
            key={`hq-${i}`}
            from={conn.from}
            to={conn.to}
            delay={conn.delay}
            color="#00D4FF"
          />
        ))}

        {/* Cross connections */}
        {crossConnections.map((conn, i) => (
          <ConnectionLine
            key={`cross-${i}`}
            from={conn.from}
            to={conn.to}
            delay={conn.delay}
            color="#38BDF8"
          />
        ))}

        {/* Other nodes */}
        {otherNodes.map((node, i) => (
          <GlobeNode
            key={node.id}
            node={node}
            delay={0.3 + i * 0.1}
            isHQ={false}
            onClick={setActiveNode}
          />
        ))}

        {/* HQ Node (rendered last to be on top) */}
        {hqNode && (
          <GlobeNode
            node={hqNode}
            delay={0}
            isHQ={true}
            onClick={setActiveNode}
          />
        )}
      </svg>

      {/* Tooltip for active node */}
      <AnimatePresence>
        {activeNode && (
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-2 rounded-xl text-sm font-semibold text-white"
            style={{
              background: 'rgba(11, 17, 32, 0.95)',
              border: '1px solid rgba(0, 212, 255, 0.3)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 0 20px rgba(0, 212, 255, 0.2)',
            }}
            onClick={() => setActiveNode(null)}
          >
            <span className="text-primary mr-2">●</span>
            {activeNode.name}
            {activeNode.type === 'hq' && (
              <span className="ml-2 text-xs text-primary/70">Headquarters</span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2 text-xs text-white/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span>Headquarters</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent" />
          <span>Global Presence</span>
        </div>
      </div>
    </div>
  );
}
