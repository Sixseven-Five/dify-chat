import React, { useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { BotIcon, SendIcon, SparklesIcon } from './Icons';
import ReactMarkdown from 'react-markdown';

interface ChatWindowProps {
  messages: ChatMessage[];
  loading: boolean;
  input: string;
  setInput: (val: string) => void;
  onSend: () => void;
  chatStarted: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ 
  messages, 
  loading, 
  input, 
  setInput, 
  onSend,
  chatStarted
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  if (!chatStarted) {
     return (
       <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50/50">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-md w-full text-center">
             <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <BotIcon className="w-8 h-8" />
             </div>
             <h2 className="text-lg font-semibold text-gray-900 mb-2">Start a New Conversation</h2>
             <p className="text-gray-500 text-sm mb-6">
               Configure the context on the left panel, then click "Start Chat" to begin interacting with the AI assistant tailored to your settings.
             </p>
             <button disabled className="px-4 py-2 bg-gray-100 text-gray-400 rounded-lg text-sm cursor-not-allowed">
                Waiting for setup...
             </button>
          </div>
       </div>
     );
  }

  return (
    <div className="w-full h-full flex flex-col bg-gray-50 relative">
      
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 p-4 z-10 flex items-center justify-between">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
               <BotIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900 text-sm">Assistant</h3>
              <p className="text-xs text-gray-500">Always here to help</p>
            </div>
         </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 pt-20 pb-24" ref={scrollRef}>
        <div className="max-w-3xl mx-auto space-y-6">
           {messages.length === 0 && (
             <div className="text-center py-20">
                <SparklesIcon className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">Say hello to your new assistant!</p>
             </div>
           )}

           {messages.map((msg) => (
             <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'model' && (
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600 mt-1">
                    <BotIcon className="w-5 h-5" />
                  </div>
                )}
                
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                }`}>
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-gray-600 mt-1">
                    <span className="text-xs font-bold">YOU</span>
                  </div>
                )}
             </div>
           ))}

           {loading && (
             <div className="flex gap-4 justify-start">
               <div className="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600 mt-1">
                  <BotIcon className="w-5 h-5" />
               </div>
               <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
                 <div className="flex gap-1">
                   <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></span>
                   <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                   <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                 </div>
               </div>
             </div>
           )}
        </div>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-6 left-0 right-0 px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 p-2 flex items-end gap-2">
           <textarea
             value={input}
             onChange={(e) => setInput(e.target.value)}
             onKeyDown={handleKeyDown}
             placeholder="Type a message..."
             rows={1}
             className="flex-1 max-h-32 p-3 bg-transparent border-none outline-none resize-none text-sm text-gray-800 placeholder-gray-400 focus:ring-0"
             style={{ minHeight: '44px' }}
           />
           <button 
             onClick={onSend}
             disabled={!input.trim() || loading}
             className="p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
           >
             <SendIcon className="w-4 h-4" />
           </button>
        </div>
        <div className="text-center mt-2">
           <p className="text-[10px] text-gray-400">Powered by Gemini 2.5 Flash</p>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
