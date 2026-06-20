import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, Smile, HelpCircle, CornerDownLeft, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";

export default function AiChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "g-1",
      role: "model",
      content: "Hello! I am **Ikhtiar's virtual career representative**. I am powered by Gemini models and trained directly on his complete professional resume, n8n metrics, and software architecture background. \n\nAsk me anything! For example, you can query: \n- *'Why should we hire Ikhtiar as an AI Developer?'* \n- *'What zero-touch flowcharts has he designed?'*\n- *'Tell me about his e-commerce skills.'*",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const isFirstMount = useRef(true);

  // Auto scroll to bottom of messages
  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Suggested interview chips
  const suggestedPrompts = [
    "Why hire Ikhtiar?",
    "Show his technical skills",
    "How did he cut content time to 15 mins?",
    "Explain his YouTube project"
  ];

  // Helper Custom Text Parser to convert basic markdown-like structures (**bold**, - bullets, newlines) safely without dependencies
  const parseMarkdownCustom = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let trimmed = line.trim();
      
      // Check for bullet point
      const isBullet = trimmed.startsWith("- ") || trimmed.startsWith("* ");
      if (isBullet) {
        trimmed = trimmed.substring(2);
      }

      // Convert **bold** to strongly emphasized tags
      const boldRegex = /\*\*(.*?)\*\*/g;
      let matchedLine = trimmed;
      let match;
      const parsedParts: React.ReactNode[] = [];
      let lastIndex = 0;

      while ((match = boldRegex.exec(trimmed)) !== null) {
        const textBefore = trimmed.substring(lastIndex, match.index);
        const boldText = match[1];
        
        if (textBefore) parsedParts.push(textBefore);
        parsedParts.push(<strong key={match.index} className="font-semibold text-black font-display">{boldText}</strong>);
        lastIndex = boldRegex.lastIndex;
      }

      const remainingText = trimmed.substring(lastIndex);
      if (remainingText) parsedParts.push(remainingText);

      // Return bullet element or normal paragraph
      if (isBullet) {
        return (
          <li key={idx} className="flex items-start gap-2 text-gray-600 my-1 font-sans text-xs">
            <span className="h-[5px] w-[5px] bg-black shrink-0 mt-1.5" />
            <span>{parsedParts.length > 0 ? parsedParts : trimmed}</span>
          </li>
        );
      } else {
        return (
          <p key={idx} className="text-gray-600 text-xs min-h-[0.5rem] font-sans leading-relaxed my-1">
            {parsedParts.length > 0 ? parsedParts : trimmed}
          </p>
        );
      }
    });
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;

    setApiError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to communicate with portfolio assistant server.");
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: `g-${Date.now()}`,
          role: "model",
          content: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setApiError(err.message || "Something went wrong. Please check that GEMINI_API_KEY is defined in Settings > Secrets.");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <section id="chatbot-section" className="bg-white py-16 scroll-mt-6">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Section Header */}
        <div id="chatbot-info-header" className="mb-10 text-left border-b border-gray-200 pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-1">Interactive Assistant</p>
          <h2 className="font-serif text-3xl italic font-light text-black">
            Converse with Ikhtiar's AI
          </h2>
          <p className="font-sans text-xs text-gray-500 mt-2 max-w-2xl">
            Interrogate his resume directly. Get answers regarding project code architectures, detailed timelines, and pipeline designs from his automated assistant.
          </p>
        </div>

        {/* Chat window container */}
        <div className="rounded border border-gray-200 bg-white overflow-hidden flex flex-col h-[520px]">
          
          {/* Top Info Bar */}
          <div className="border-b border-gray-200 bg-white text-black px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <Sparkles className="h-4.5 w-4.5 text-black" />
                <span className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-black" />
              </div>
              <div>
                <h4 className="font-serif italic text-xs font-semibold text-black">Virtuoso Resume Agent</h4>
                <div className="font-mono text-[9px] uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-black animate-pulse" />
                  <span>Interactive Server Active</span>
                </div>
              </div>
            </div>
            
            <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">Model: gemini-2.5-flash</span>
          </div>

          {/* Messages Display Board */}
          <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar bg-gray-50/30">
            <AnimatePresence initial={false}>
              {messages.map((msg) => {
                const isModel = msg.role === "model";
                
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${isModel ? "justify-start" : "justify-end"}`}
                  >
                    <div 
                      className={`max-w-[85%] rounded p-4 ${
                        isModel 
                          ? "bg-white border border-gray-200 text-black" 
                          : "bg-black text-white border border-black"
                      }`}
                    >
                      {/* Message Origin */}
                      <div className="flex items-center justify-between gap-6 mb-1.5 font-mono text-[9px] uppercase tracking-wider font-semibold text-gray-455">
                        <span>{isModel ? "Ikhtiar's AI Agent" : "Your Query"}</span>
                        <span>{msg.timestamp}</span>
                      </div>

                      {/* Line/Bullet rendering style */}
                      <div className={`space-y-1 ${isModel ? "text-gray-850" : "text-white"}`}>
                        {isModel ? (
                          <div className="space-y-1">
                            {parseMarkdownCustom(msg.content)}
                          </div>
                        ) : (
                          <p className="text-xs font-sans leading-relaxed">{msg.content}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* API error visual block */}
              {apiError && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded border border-gray-200 bg-gray-50 p-4 text-xs text-black flex items-start gap-3 animate-fade-in"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-black" />
                  <div>
                    <h5 className="font-mono text-[9px] uppercase tracking-widest font-bold text-black pb-1 mb-1 border-b border-gray-100">Portfolio Agent Communication Interrupted</h5>
                    <p className="mt-1 leading-relaxed text-gray-500">{apiError}</p>
                  </div>
                </motion.div>
              )}

              {/* Thinking loader */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white border border-gray-200 rounded p-4 flex items-center gap-2">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-gray-400 font-bold shrink-0">Formulating Response</span>
                    <div className="flex gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-black animate-bounce [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-black animate-bounce [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-black animate-bounce" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Preset Suggested Questions list */}
          <div className="px-5 py-2.5 border-t border-gray-150 flex flex-wrap items-center gap-2 bg-white">
            <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">Suggested Questions:</span>
            {suggestedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                id={`btn-suggest-${idx}`}
                onClick={() => sendMessage(prompt)}
                disabled={isTyping}
                className="border bg-white border-gray-200 hover:border-black text-gray-500 hover:text-black px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider font-semibold transition-all rounded"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Typing area */}
          <form 
            id="chat-send-form"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(inputValue);
            }}
            className="border-t border-gray-200 p-4 bg-white flex gap-2 items-center"
          >
            <input
              id="input-chat"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTyping}
              placeholder="Ask me something about Ikhtiar, e.g., 'What n8n tools has he built?'"
              className="flex-1 rounded border border-gray-200 px-4 py-2.5 text-xs font-sans text-black placeholder-gray-400 focus:outline-none focus:border-black"
            />
            <button
              id="btn-chat-send"
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="rounded border border-black bg-black hover:bg-white hover:text-black text-white p-2.5 transition-all shrink-0"
              title="Send prompt to Gemini"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}
