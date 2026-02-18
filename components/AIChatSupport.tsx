
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiChat } from '../services/geminiService';
import { ChatMessage } from '../types';

interface AIChatSupportProps {
  onClose: () => void;
}

// Simple markdown renderer for chat messages
const renderMarkdown = (text: string) => {
  if (!text) return null;

  // Split into lines
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];
  let listType: 'ol' | 'ul' | null = null;
  let key = 0;

  const flushList = () => {
    if (listItems.length > 0 && listType) {
      const Tag = listType;
      elements.push(
        <Tag key={key++} className={`${listType === 'ol' ? 'list-decimal' : 'list-disc'} pl-4 my-1.5 space-y-0.5`}>
          {listItems.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />)}
        </Tag>
      );
      listItems = [];
      listType = null;
    }
  };

  const formatInline = (line: string): string => {
    // Bold: **text** or __text__
    return line
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/__(.+?)__/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
  };

  for (const line of lines) {
    const trimmed = line.trim();

    // Numbered list: "1. item"
    const olMatch = trimmed.match(/^(\d+)\.\s+(.+)/);
    if (olMatch) {
      if (listType !== 'ol') flushList();
      listType = 'ol';
      listItems.push(olMatch[2]);
      continue;
    }

    // Bullet list: "- item" or "• item"
    const ulMatch = trimmed.match(/^[-•]\s+(.+)/);
    if (ulMatch) {
      if (listType !== 'ul') flushList();
      listType = 'ul';
      listItems.push(ulMatch[1]);
      continue;
    }

    // Regular line — flush any pending list
    flushList();

    if (trimmed === '') {
      elements.push(<div key={key++} className="h-1.5" />);
    } else {
      elements.push(
        <p key={key++} className="my-0.5" dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }} />
      );
    }
  }
  flushList();
  return <>{elements}</>;
};

const WHATSAPP_PHONE = '5493816719988';
const DERIVAR_REGEX = /\[DERIVAR_WHATSAPP(?::\s*(.+?))?\]/s;

const buildWhatsAppUrl = (summary: string) => {
  const text = `Hola, vengo del chat de soporte de ImprimaFácil.\n\n${summary}\n\n¿Podrían ayudarme?`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
};

const AIChatSupport: React.FC<AIChatSupportProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '¡Hola! Soy ImprimaBot. ¿Qué problema técnico estás teniendo con tu impresora o plotter?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<any>(null);

  // Inicializar chat una sola vez
  useEffect(() => {
    chatInstance.current = getGeminiChat();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMsg = inputValue.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');
    setIsLoading(true);

    try {
      if (!chatInstance.current) {
        chatInstance.current = getGeminiChat();
      }

      const result = await chatInstance.current.sendMessageStream(userMsg);

      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      let fullText = "";
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullText += chunkText;

        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: fullText };
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Chat Error:", error);
      chatInstance.current = null; // Reset for next user attempt
      setMessages(prev => [...prev, {
        role: 'model',
        text: 'Disculpame, tuve un problema de conexión. ¿Podrías intentar de nuevo o escribirnos directo al WhatsApp +54 9 3816 71-9988?'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 w-[350px] md:w-[420px] h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200 overflow-hidden animate-in fade-in zoom-in slide-in-from-bottom-10 duration-300">
      {/* Header */}
      <div className="bg-brand-red p-4 flex items-center justify-between text-white shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">print_connect</span>
          </div>
          <div>
            <p className="font-bold text-sm leading-none">ImprimaBot</p>
            <p className="text-[10px] opacity-90 mt-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
              Soporte Técnico Especializado
            </p>
          </div>
        </div>
        <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-full transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {/* Chat History */}
      <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4 bg-[#F8F9FA] scroll-smooth">
        {messages.map((msg, idx) => {
          const derivarMatch = msg.role === 'model' ? msg.text.match(DERIVAR_REGEX) : null;
          const hasWhatsAppTag = !!derivarMatch;
          const whatsAppSummary = derivarMatch?.[1] || 'Consulta desde el chat de soporte';
          const displayText = hasWhatsAppTag ? msg.text.replace(DERIVAR_REGEX, '').trim() : msg.text;

          return (
            <div key={idx}>
              <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                  ? 'bg-brand-red text-white rounded-tr-none'
                  : 'bg-white text-brand-dark border border-gray-100 rounded-tl-none'
                  }`}>
                  {msg.role === 'model'
                    ? (displayText ? renderMarkdown(displayText) : <span className="inline-block w-1.5 h-4 bg-gray-300 animate-pulse"></span>)
                    : msg.text
                  }
                </div>
              </div>
              {hasWhatsAppTag && (
                <div className="flex justify-start mt-2">
                  <a
                    href={buildWhatsAppUrl(whatsAppSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-bold py-3 px-5 rounded-2xl shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Coordinar por WhatsApp
                  </a>
                </div>
              )}
            </div>
          );
        })}
        {isLoading && messages[messages.length - 1].role !== 'model' && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none shadow-sm">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 bg-brand-red/40 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-brand-red/40 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-brand-red/40 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100 shrink-0">
        <div className="flex gap-2 items-center bg-gray-100 rounded-full px-4 py-1.5 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-red/20 transition-all">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ej: Mi plotter HP tiene rayas blancas..."
            className="flex-grow bg-transparent border-none focus:ring-0 text-sm py-2"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="text-brand-red disabled:text-gray-400 transition-colors p-1"
          >
            <span className="material-symbols-outlined text-2xl font-bold">send</span>
          </button>
        </div>
        <p className="text-[10px] text-center text-gray-400 mt-3">
          Respuestas generadas por IA. Para emergencias llame al +54 9 3816 71-9988
        </p>
      </form>
    </div>
  );
};

export default AIChatSupport;
