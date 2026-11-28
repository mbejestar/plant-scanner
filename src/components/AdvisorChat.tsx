import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  RefreshCw, 
  User, 
  HelpCircle, 
  Globe2,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';
import { SouthAfricanProvince, AppLanguage } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface AdvisorChatProps {
  province: SouthAfricanProvince;
  language: AppLanguage;
  onOpenScopeModal: () => void;
  onOpenVetDirectory: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const AdvisorChat: React.FC<AdvisorChatProps> = ({
  province,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: t.advisor.welcomeMessage,
      timestamp: 'Just now',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === 'welcome' ? { ...m, text: TRANSLATIONS[language].advisor.welcomeMessage } : m
      )
    );
  }, [language]);

  const suggestedQuestions = [
    'How should we use AgriGuard: constantly or only when we spot a slight change?',
    'Can the app solve drought and heat wave crop damage?',
    'What should I do if my cattle have mouth blisters and excessive drool?',
    'How do I scout for Fall Armyworm in young maize?',
    'Best water-saving mulch for small vegetable beds during hot dry spells?',
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || inputText;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ask-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          language,
          province,
          farmingType: 'South African smallholder farmer or home gardener',
        }),
      });

      if (!res.ok) {
        throw new Error('Advisor response failed');
      }

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'No response available.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'assistant',
          text: 'AgriGuard SA offline advisory: For urgent animal health issues, phone the State Vet Hotline at 0800 029 999. For crop advice, contact your nearest DALRRD/ARC extension officer.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro Box */}
      <div className="bg-emerald-950 text-white p-5 rounded-2xl border border-emerald-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Bot className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
              {t.advisor.badge}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {t.advisor.title}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 max-w-xl">
            {t.advisor.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-emerald-900/60 px-3 py-1.5 rounded-xl border border-emerald-800">
          <Globe2 className="w-4 h-4 text-emerald-400" />
          <span>{t.advisor.languageLabel} <strong>{language}</strong></span>
        </div>
      </div>

      {/* Suggested Quick Questions */}
      <div className="bg-white p-4 rounded-xl border border-stone-200">
        <span className="text-xs font-bold text-stone-700 uppercase tracking-wide block mb-2">
          {t.advisor.faqLabel}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-left text-xs px-3 py-1.5 rounded-lg bg-stone-50 hover:bg-emerald-50 text-stone-700 hover:text-emerald-900 border border-stone-200 hover:border-emerald-300 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Container */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs flex flex-col h-[520px] overflow-hidden">
        {/* Messages Scroll Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 max-w-[85%] ${
                  isUser ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    isUser
                      ? 'bg-stone-800 text-white'
                      : 'bg-emerald-800 text-emerald-200'
                  }`}
                >
                  {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-emerald-800 text-white rounded-tr-xs'
                      : 'bg-stone-100 text-stone-800 rounded-tl-xs'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span
                    className={`text-[10px] block mt-1.5 text-right ${
                      isUser ? 'text-emerald-200' : 'text-stone-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2 text-stone-500 text-xs italic p-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-700" />
              <span>AgriGuard Advisor is analyzing your question...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-stone-50 border-t border-stone-200 flex items-center gap-2">
          <input
            type="text"
            placeholder={`${t.advisor.inputPlaceholder} (${language})`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSend();
              }
            }}
            className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
          />

          <button
            onClick={() => handleSend()}
            disabled={isLoading || !inputText.trim()}
            className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t.advisor.send}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
