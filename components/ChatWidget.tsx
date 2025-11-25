import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2, Sparkles, Terminal } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Connection established. I am Kila. Requesting input: Are you seeking AI knowledge protocols or development resources?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(userMessage.text);
      const botMessage: ChatMessage = {
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all duration-300 hover:scale-110 border border-kilat-primary/30 ${
          isOpen ? 'bg-kilat-accent rotate-90 text-white' : 'bg-kilat-card text-kilat-primary'
        }`}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Terminal className="h-6 w-6" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-[#030712]/95 backdrop-blur-xl border border-kilat-primary/30 rounded-lg shadow-2xl flex flex-col overflow-hidden animate-fade-in-up" style={{ height: '500px' }}>
          
          {/* Header */}
          <div className="bg-kilat-card/50 border-b border-kilat-primary/20 p-4 flex items-center gap-3">
            <div className="relative">
              <div className="h-2 w-2 rounded-full bg-kilat-primary animate-pulse"></div>
              <div className="absolute top-0 left-0 h-2 w-2 rounded-full bg-kilat-primary animate-ping opacity-50"></div>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-mono font-bold text-sm flex items-center gap-2">
                KILA_AI_INTERFACE <Sparkles className="h-3 w-3 text-kilat-primary" />
              </h3>
              <p className="text-[10px] text-kilat-primary/70 font-mono tracking-wider">SYSTEM ONLINE</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 border ${
                    msg.role === 'user'
                      ? 'bg-kilat-primary/10 border-kilat-primary/30 text-kilat-primary rounded-tr-none rounded-bl-xl rounded-tl-xl rounded-br-xl'
                      : 'bg-white/5 border-white/10 text-gray-300 rounded-tl-none rounded-tr-xl rounded-br-xl rounded-bl-xl'
                  }`}
                >
                  <span className="text-[10px] opacity-50 block mb-1">
                    {msg.role === 'user' ? '> USER_INPUT' : '> SYS_RESPONSE'}
                  </span>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 rounded-xl rounded-tl-none px-4 py-3">
                  <Loader2 className="h-4 w-4 text-kilat-primary animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-kilat-primary/20 bg-black/40">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Enter command..."
                className="flex-1 bg-transparent border-b border-white/20 px-2 py-2 text-sm text-white focus:outline-none focus:border-kilat-primary placeholder-gray-600 font-mono transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="text-kilat-primary hover:text-white transition-colors disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;