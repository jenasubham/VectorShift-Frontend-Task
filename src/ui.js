import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { MathNode } from './nodes/mathNode';
import { FilterNode } from './nodes/filterNode';
import { DelayNode } from './nodes/delayNode';
import { ConditionalNode } from './nodes/conditionalNode';
import { TransformNode } from './nodes/transformNode';
import { theme } from './theme';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  math: MathNode,
  filter: FilterNode,
  delay: DelayNode,
  conditional: ConditionalNode,
  transform: TransformNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  deleteNode: state.deleteNode,
});

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect,
      deleteNode
    } = useStore(selector, shallow);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      
      if (type === 'text') {
        nodeData.text = `Hello {{name}}!\nWelcome to {{platform}}.`;
      }
      
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const canvasStyle = {
        flex: 1,
        backgroundColor: theme.colors.white,
        position: 'relative',
    };

    const connectionLineStyle = {
        stroke: theme.colors.primary,
        strokeWidth: 2,
    };

    const defaultEdgeOptions = {
        style: { 
            stroke: theme.colors.primary, 
            strokeWidth: 2 
        },
        type: 'smoothstep',
        animated: true,
    };

    return (
        <div ref={reactFlowWrapper} style={canvasStyle}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                connectionLineStyle={connectionLineStyle}
                defaultEdgeOptions={defaultEdgeOptions}
            >
                <Background 
                    color={theme.colors.gray[300]} 
                    gap={gridSize} 
                    size={1}
                    variant="dots"
                />
                
                {/* Grouped controls at bottom-right in horizontal layout */}
                <div style={{
                    position: 'absolute',
                    bottom: '20px',
                    right: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0px',
                    zIndex: 10,
                }}>
                    {/* Horizontal Controls */}
                    <Controls 
                        style={{
                            position: 'static',
                            backgroundColor: theme.colors.white,
                            border: `1px solid ${theme.colors.gray[200]}`,
                            borderRadius: theme.borderRadius.lg,
                            boxShadow: theme.shadows.md,
                            display: 'flex',
                            flexDirection: 'row',
                            padding: '4px',
                            gap: '2px',
                        }}
                        showZoom={true}
                        showFitView={true}
                        showInteractive={true}
                    />
                    {/* MiniMap */}
                    <MiniMap 
                        nodeColor={(node) => {
                            return theme.colors.indigo[100];
                        }}
                        nodeStrokeWidth={2}
                        nodeStrokeColor={theme.colors.primary}
                        style={{
                            position: 'static',
                            backgroundColor: theme.colors.white,
                            border: `1px solid ${theme.colors.gray[200]}`,
                            borderRadius: theme.borderRadius.lg,
                            boxShadow: theme.shadows.md,
                            width: '200px',
                            height: '150px',
                        }}
                    />
                </div>
            </ReactFlow>
        </div>
    );
};