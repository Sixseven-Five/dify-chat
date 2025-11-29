import React from 'react';
import { FormDataState, AppMode, UploadedFile, FileType } from '../types';
import { CloudUploadIcon, LinkIcon, TrashIcon, PlayIcon, FileIcon } from './Icons';

interface SidebarProps {
  mode: AppMode;
  formData: FormDataState;
  setFormData: React.Dispatch<React.SetStateAction<FormDataState>>;
  onRun: () => void;
  isRunning: boolean;
  onClear: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  mode, 
  formData, 
  setFormData, 
  onRun, 
  isRunning,
  onClear
}) => {
  
  const handleInputChange = (field: keyof FormDataState, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isList: boolean) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newFile: UploadedFile = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + 'MB',
        type: file.type.startsWith('image/') ? FileType.IMAGE : FileType.DOCUMENT
      };

      if (isList) {
        setFormData(prev => ({ ...prev, fileList: [...prev.fileList, newFile] }));
      } else {
        setFormData(prev => ({ ...prev, singleFile: newFile }));
      }
    }
  };

  const removeFile = (isList: boolean, id?: string) => {
    if (isList && id) {
      setFormData(prev => ({ ...prev, fileList: prev.fileList.filter(f => f.id !== id) }));
    } else {
      setFormData(prev => ({ ...prev, singleFile: null }));
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-white border-r border-gray-200">
      
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
           {/* Run Once / Batch Run Tabs */}
           <div className="flex gap-4 text-sm font-medium">
             <button className="text-blue-600 border-b-2 border-blue-600 pb-1">Run Once</button>
             <button className="text-gray-500 hover:text-gray-700 pb-1">Batch Run</button>
           </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* Text Input */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800">Text</label>
          <input 
            type="text" 
            value={formData.textInput}
            onChange={(e) => handleInputChange('textInput', e.target.value)}
            placeholder="Text" 
            className="w-full p-2 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm"
          />
        </div>

        {/* Paragraph Input */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800">Paragraph</label>
          <textarea 
            value={formData.paragraphInput}
            onChange={(e) => handleInputChange('paragraphInput', e.target.value)}
            placeholder="Paragraph" 
            rows={4}
            className="w-full p-2 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm resize-none"
          />
        </div>

        {/* Select Input */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800">Select Options</label>
          <div className="relative">
            <select 
              value={formData.selectInput}
              onChange={(e) => handleInputChange('selectInput', e.target.value)}
              className="w-full p-2 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm appearance-none"
            >
              <option value="Option 1">Option 1</option>
              <option value="Option 2">Option 2</option>
              <option value="Option 3">Option 3</option>
            </select>
            <div className="absolute right-3 top-2.5 pointer-events-none text-gray-500">
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Number Input */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800">Number</label>
          <input 
            type="number" 
            value={formData.numberInput}
            onChange={(e) => handleInputChange('numberInput', Number(e.target.value))}
            placeholder="Number" 
            className="w-full p-2 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm"
          />
        </div>

        {/* Single File Upload */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800">Single File</label>
          
          <div className="flex gap-2 mb-2">
            <label className="flex-1 cursor-pointer flex items-center justify-center gap-2 py-1.5 px-3 bg-gray-50 hover:bg-gray-100 rounded text-xs text-gray-600 transition-colors">
              <CloudUploadIcon className="w-3 h-3" />
              Upload Local
              <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, false)} />
            </label>
            <button className="flex-1 flex items-center justify-center gap-2 py-1.5 px-3 bg-gray-50 hover:bg-gray-100 rounded text-xs text-gray-600 transition-colors">
              <LinkIcon className="w-3 h-3" />
              Paste Link
            </button>
          </div>

          {formData.singleFile && (
            <div className="flex items-center justify-between p-2 border border-gray-100 rounded-lg bg-white">
               <div className="flex items-center gap-2 overflow-hidden">
                 {formData.singleFile.type === FileType.IMAGE ? (
                   <div className="w-8 h-8 rounded bg-gray-100 flex-shrink-0 flex items-center justify-center text-xs">IMG</div>
                 ) : (
                   <FileIcon className="w-8 h-8 text-gray-400" />
                 )}
                 <div className="flex flex-col min-w-0">
                   <span className="text-xs font-medium text-gray-700 truncate">{formData.singleFile.name}</span>
                   <span className="text-[10px] text-gray-400">{formData.singleFile.type} • {formData.singleFile.size}</span>
                 </div>
               </div>
               <button onClick={() => removeFile(false)} className="text-gray-400 hover:text-red-500">
                 <TrashIcon className="w-4 h-4" />
               </button>
            </div>
          )}
        </div>

        {/* File List Upload */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800">File List</label>
           <div className="flex gap-2 mb-2">
            <label className="flex-1 cursor-pointer flex items-center justify-center gap-2 py-1.5 px-3 bg-gray-50 hover:bg-gray-100 rounded text-xs text-gray-600 transition-colors">
              <CloudUploadIcon className="w-3 h-3" />
              Upload Local
              <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, true)} />
            </label>
            <button className="flex-1 flex items-center justify-center gap-2 py-1.5 px-3 bg-gray-50 hover:bg-gray-100 rounded text-xs text-gray-600 transition-colors">
              <LinkIcon className="w-3 h-3" />
              Paste Link
            </button>
          </div>

          <div className="space-y-2">
            {formData.fileList.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-2 border border-gray-100 rounded-lg bg-white">
                <div className="flex items-center gap-2 overflow-hidden">
                   {file.type === FileType.IMAGE ? (
                     <div className="w-8 h-8 rounded bg-gray-100 flex-shrink-0 flex items-center justify-center text-xs">IMG</div>
                   ) : (
                     <FileIcon className="w-8 h-8 text-gray-400" />
                   )}
                   <div className="flex flex-col min-w-0">
                     <span className="text-xs font-medium text-gray-700 truncate">{file.name}</span>
                     <span className="text-[10px] text-gray-400">{file.type} • {file.size}</span>
                   </div>
                 </div>
                 <button onClick={() => removeFile(true, file.id)} className="text-gray-400 hover:text-red-500">
                   <TrashIcon className="w-4 h-4" />
                 </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Footer Actions */}
      <div className="p-5 border-t border-gray-100 flex items-center justify-between">
        <button 
          onClick={onClear}
          className="px-4 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Clear
        </button>
        <button 
          onClick={onRun}
          disabled={isRunning}
          className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors shadow-sm shadow-blue-200"
        >
          {isRunning ? (
            <>Running...</>
          ) : (
             <>
               <PlayIcon className="w-4 h-4 fill-current" />
               {mode === AppMode.WORKFLOW ? 'Run' : 'Start Chat'}
             </>
          )}
        </button>
      </div>

    </div>
  );
};

export default Sidebar;
