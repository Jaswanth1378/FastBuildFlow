import { useEffect, useRef } from 'react';
import { User, Bot, Loader2 } from 'lucide-react';
import type { Message } from '@/hooks/useConversations';
import { format } from 'date-fns';

interface ChatAreaProps {
  messages: Message[];
  isLoading: boolean;
  conversationTitle: string;
}

export function ChatArea({ messages, isLoading, conversationTitle }: ChatAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-2xl text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
            <Bot className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground">
            Welcome to Your AI Voice Assistant
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            I'm a professional AI assistant with expertise in Generative AI, NLP, and full-stack applications.
            I can help you with technical questions, problem-solving, and provide insightful guidance.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-8">
            {[
              { title: 'Technical Expertise', desc: 'Deep knowledge in AI, ML, and software development' },
              { title: 'Voice & Text', desc: 'Interact naturally using voice or text input' },
              { title: 'Context Aware', desc: 'Maintains conversation history for coherent dialogue' },
              { title: 'Best Practices', desc: 'Industry standards and production patterns' },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-lg bg-card border border-card-border text-left"
              >
                <h3 className="font-medium text-card-foreground text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-foreground">{conversationTitle}</h2>
          <p className="text-sm text-muted-foreground">
            {messages.length} {messages.length === 1 ? 'message' : 'messages'}
          </p>
        </div>

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-4 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            data-testid={`message-${message.role}-${message.id}`}
          >
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              message.role === 'user' ? 'bg-primary' : 'bg-muted'
            }`}>
              {message.role === 'user' ? (
                <User className="w-4 h-4 text-primary-foreground" />
              ) : (
                <Bot className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
            <div className={`flex-1 max-w-[80%] ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
              <div className={`inline-block p-4 rounded-2xl ${
                message.role === 'user'
                  ? 'bg-muted text-foreground'
                  : 'bg-background border border-border text-foreground'
              }`}>
                <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {format(message.timestamp, 'h:mm a')}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
              <Bot className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex items-center gap-2 p-4 rounded-2xl bg-background border border-border">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Thinking...</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
