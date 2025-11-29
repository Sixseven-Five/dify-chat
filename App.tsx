import React, { useState } from 'react';
import { AppMode, FormDataState, WorkflowResult as WorkflowResultType, ChatMessage } from './types';
import Sidebar from './components/Sidebar';
import WorkflowResult from './components/WorkflowResult';
import ChatWindow from './components/ChatWindow';
import { runWorkflow, createChatSession } from './services/geminiService';
import { BotIcon, SettingsIcon } from './components/Icons';
import { Chat, GenerateContentResponse } from "@google/genai";

const INITIAL_FORM_STATE: FormDataState = {
  textInput: '',
  paragraphInput: '',
  selectInput: 'Option 1',
  numberInput: 0,
  singleFile: null,
  fileList: [],
};

export default function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.WORKFLOW);
  const [formData, setFormData] = useState<FormDataState>(INITIAL_FORM_STATE);
  
  // Workflow State
  const [workflowLoading, setWorkflowLoading] = useState(false);
  const [workflowResult, setWorkflowResult] = useState<WorkflowResultType | null>(null);

  // Chat State
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [chatStarted, setChatStarted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Handlers
  const handleClear = () => {
    setFormData(INITIAL_FORM_STATE);
    setWorkflowResult(null);
    setChatSession(null);
    setChatStarted(false);
    setMessages([]);
  };

  const handleRunWorkflow = async () => {
    setWorkflowLoading(true);
    setWorkflowResult(null);
    try {
      const resultText = await runWorkflow(formData);
      setWorkflowResult({
        raw: resultText,
        timestamp: Date.now()
      });
    } catch (error) {
      console.error("Workflow failed", error);
      alert("Failed to run workflow. Check console for details.");
    } finally {
      setWorkflowLoading(false);
    }
  };

  const handleStartChat = () => {
    try {
      const session = createChatSession(formData);
      setChatSession(session);
      setChatStarted(true);
      setMessages([]);
      
      // Optional: Add an initial greeting from the system based on context
      const initialGreeting: ChatMessage = {
        id: 'init',
        role: 'model',
        content: `Hello! I've reviewed your context regarding "${formData.textInput || 'your request'}". How can I help you proceed?`,
        timestamp: Date.now()
      };
      setMessages([initialGreeting]);

    } catch (error) {
       console.error("Chat init failed", error);
    }
  };

  const handleSendChatMessage = async () => {
    if (!chatSession || !chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: chatInput,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setChatLoading(true);

    try {
      const result = await chatSession.sendMessageStream({ message: userMsg.content });
      
      let fullResponseText = '';
      const modelMsgId = (Date.now() + 1).toString();
      
      // Initialize empty model message
      setMessages(prev => [...prev, {
        id: modelMsgId,
        role: 'model',
        content: '',
        timestamp: Date.now()
      }]);

      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        const text = c.text;
        if (text) {
          fullResponseText += text;
          setMessages(prev => 
            prev.map(msg => 
              msg.id === modelMsgId ? { ...msg, content: fullResponseText } : msg
            )
          );
        }
      }
    } catch (error) {
      console.error("Message failed", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        content: "Sorry, I encountered an error processing your request.",
        timestamp: Date.now()
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-gray-50 overflow-hidden">
      
      {/* Top Navigation Bar */}
      <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0 z-20">
         <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${mode === AppMode.WORKFLOW ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
               {mode === AppMode.WORKFLOW ? <SettingsIcon className="w-5 h-5"/> : <BotIcon className="w-5 h-5"/>}
            </div>
            <h1 className="font-bold text-gray-800 text-lg">
              {mode === AppMode.WORKFLOW ? 'Workflow Studio' : 'Chatflow Studio'}
            </h1>
         </div>

         <div className="flex bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setMode(AppMode.WORKFLOW)}
              className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${
                mode === AppMode.WORKFLOW ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Workflow
            </button>
            <button 
               onClick={() => setMode(AppMode.CHAT)}
               className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${
                 mode === AppMode.CHAT ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
               }`}
            >
              Chatflow
            </button>
         </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 h-full overflow-hidden">
        
        {/* Left Panel: Sidebar */}
        <aside className="w-[400px] flex-shrink-0 h-full z-10 shadow-[1px_0_5px_rgba(0,0,0,0.02)]">
          <Sidebar 
            mode={mode} 
            formData={formData} 
            setFormData={setFormData}
            onRun={mode === AppMode.WORKFLOW ? handleRunWorkflow : handleStartChat}
            isRunning={mode === AppMode.WORKFLOW ? workflowLoading : false} // Chat doesn't have a "running" state for the sidebar button in the same way
            onClear={handleClear}
          />
        </aside>

        {/* Right Panel: Output or Chat */}
        <main className="flex-1 h-full overflow-hidden relative">
          {mode === AppMode.WORKFLOW ? (
            <WorkflowResult result={workflowResult} loading={workflowLoading} />
          ) : (
            <ChatWindow 
              messages={messages} 
              loading={chatLoading} 
              input={chatInput} 
              setInput={setChatInput} 
              onSend={handleSendChatMessage}
              chatStarted={chatStarted}
            />
          )}
        </main>

      </div>
    </div>
  );
}
