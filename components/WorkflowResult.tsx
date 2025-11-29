import React from 'react';
import { WorkflowResult as WorkflowResultType } from '../types';
import { CopyIcon, ExpandIcon, SparklesIcon } from './Icons';

interface WorkflowResultProps {
  result: WorkflowResultType | null;
  loading: boolean;
}

const WorkflowResult: React.FC<WorkflowResultProps> = ({ result, loading }) => {
  if (loading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50/50">
        <div className="animate-pulse flex flex-col items-center">
            <SparklesIcon className="w-12 h-12 text-gray-300 mb-4" />
            <p className="text-gray-400 font-medium">AI is generating your workflow output...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50/50">
         <SparklesIcon className="w-12 h-12 text-gray-300 mb-4" />
         <p className="text-gray-400 font-medium">AI will verify your surprise here.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-6 overflow-y-auto bg-gray-50">
      
      {/* Breadcrumb / Title */}
      <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
         <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
            <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
         </div>
         <span>Workflow {'>'} </span>
      </div>

      {/* Result Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">JSON OUTPUT</span>
          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-gray-200 rounded text-gray-400 transition-colors">
              <CopyIcon className="w-4 h-4" />
            </button>
            <button className="p-1 hover:bg-gray-200 rounded text-gray-400 transition-colors">
              <ExpandIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* JSON Content */}
        <div className="p-4 overflow-x-auto">
          <pre className="text-sm font-mono text-gray-800 leading-relaxed">
            {result.raw}
          </pre>
        </div>

      </div>
    </div>
  );
};

export default WorkflowResult;
