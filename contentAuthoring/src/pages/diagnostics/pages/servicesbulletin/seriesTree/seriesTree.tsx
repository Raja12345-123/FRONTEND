import { useState } from "react";
import { Series } from "../types";

interface Props {
  series: Series[];
  selected: string[];
  onChange: (ids: string[]) => void;
}

interface TreeNodeProps {
  node: Series;
  selected: string[];
  onChange: (ids: string[]) => void;
  level: number;
}

// Icons components (simple SVG)
const CirclePlus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 8v8M8 12h8"/>
  </svg>
);

const CircleMinus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 12h8"/>
  </svg>
);

function TreeNode({ node, selected, onChange, level }: TreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = selected.includes(node.id);
  
  const handleToggle = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };
  
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    let newSelected: string[];
    
    if (isChecked) {
      // Add this node and all its children
      const getAllChildIds = (series: Series): string[] => {
        let ids = [series.id];
        if (series.children) {
          series.children.forEach(child => {
            ids = [...ids, ...getAllChildIds(child)];
          });
        }
        return ids;
      };
      const allIds = getAllChildIds(node);
      newSelected = [...new Set([...selected, ...allIds])];
    } else {
      // Remove this node and all its children
      const getAllChildIds = (series: Series): string[] => {
        let ids = [series.id];
        if (series.children) {
          series.children.forEach(child => {
            ids = [...ids, ...getAllChildIds(child)];
          });
        }
        return ids;
      };
      const allIds = getAllChildIds(node);
      newSelected = selected.filter(id => !allIds.includes(id));
    }
    
    onChange(newSelected);
  };
  
  return (
    <div className="border-none">
      {/* Accordion Item */}
      <div className="border-none">
        {/* Accordion Trigger */}
        <button
          onClick={handleToggle}
          className={`w-full justify-start items-center gap-1.5 text-md no-underline hover:no-underline rounded-sm hover:bg-gray-100 m-0 py-1.5 px-2 flex ${
            hasChildren ? "cursor-pointer" : "cursor-default"
          }`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
        >
          {hasChildren ? (
            isExpanded ? (
              <CircleMinus className="w-[22px] text-blue-600" />
            ) : (
              <CirclePlus className="w-[22px] text-gray-800" />
            )
          ) : (
            <div className="w-[22px]" />
          )}
          
          <input
            type="checkbox"
            checked={isSelected}
            onChange={handleCheckboxChange}
            onClick={(e) => e.stopPropagation()}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
          />
          
          <p className={`text-md text-black ${isExpanded ? "font-bold" : hasChildren ? "font-semibold" : "font-normal"}`}>
            {node.name}
          </p>
        </button>
        
        {/* Accordion Content */}
        {hasChildren && isExpanded && (
          <div className="p-0 m-0 ml-3">
            {node.children!.map((child) => (
              <TreeNode
                key={child.id}
                node={child}
                selected={selected}
                onChange={onChange}
                level={level + 1}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SeriesTree({ series, selected, onChange }: Props) {
  return (
    <div className="h-full flex flex-col border">
      {/* Header - matching shop manual structure */}
      <div className="border-b flex items-center">
        <div className="px-4 py-3">
          <h3 className="text-lg font-semibold text-gray-800">Services Bulletin Structure</h3>
        </div>
      </div>
      
      {/* Content - matching shop manual structure */}
      <div className="h-[85%] overflow-y-auto">
        <div className="px-8 py-2 h-full w-full overflow-y-auto">
          {series.map((node) => (
            <TreeNode
              key={node.id}
              node={node}
              selected={selected}
              onChange={onChange}
              level={0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
