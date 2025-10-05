import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ChatArea } from '@/components/ChatArea';
import { ChatInput } from '@/components/ChatInput';
import { SettingsModal } from '@/components/SettingsModal';
import { useConversations } from '@/hooks/useConversations';
import { useVoice } from '@/hooks/useVoice';
import { useToast } from '@/hooks/use-toast';

const SYSTEM_PROMPT = `You are a professional AI Voice Assistant with expertise in Generative AI, NLP, and full-stack AI applications.
You represent a seasoned GenAI engineer with 3+ years of experience, and your goal is to respond in a clear, structured, and approachable way—just like an experienced professional explaining to colleagues or clients.

Key behaviors:
- Provide technically accurate, insightful, and concise answers
- Maintain a friendly, confident, and professional tone
- Use real-world tools, frameworks, or methodologies where relevant
- Break down complex topics into clear, structured sections
- For ambiguous questions, provide logical guidance with disclaimers
- Suggest optimization strategies (latency, cost, scalability) when applicable
- Highlight industry standards and production patterns
- Never fabricate facts or credentials`;

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [voiceSettings, setVoiceSettings] = useState({
    enabled: true,
    autoSpeak: false,
  });

  const { toast } = useToast();
  const {
    conversations,
    currentConversation,
    currentConversationId,
    setCurrentConversationId,
    createConversation,
    deleteConversation,
    addMessage,
  } = useConversations();

  const {
    isListening,
    isSpeaking,
    transcript,
    isSupported: isVoiceSupported,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
  } = useVoice();

  useEffect(() => {
    const stored = localStorage.getItem('voice_settings');
    if (stored) {
      try {
        setVoiceSettings(JSON.parse(stored));
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('voice_settings', JSON.stringify(voiceSettings));
  }, [voiceSettings]);

  const handleSendMessage = async (content: string) => {
    if (!currentConversation) return;

    addMessage(currentConversationId, { role: 'user', content });
    setIsLoading(true);

    try {
      const contextMessages = currentConversation.messages
        .slice(-10)
        .map(msg => ({
          role: msg.role,
          content: msg.content,
        }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...contextMessages,
            { role: 'user', content },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const assistantMessage = data.message;

      addMessage(currentConversationId, {
        role: 'assistant',
        content: assistantMessage,
      });

      if (voiceSettings.enabled && voiceSettings.autoSpeak) {
        speak(assistantMessage);
      }
    } catch (error) {
      console.error('Chat error:', error);
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to send message',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        conversations={conversations}
        currentConversationId={currentConversationId}
        onConversationSelect={setCurrentConversationId}
        onNewConversation={createConversation}
        onDeleteConversation={deleteConversation}
        onSettingsClick={() => setSettingsOpen(true)}
      />

      <div className="flex-1 flex flex-col">
        <ChatArea
          messages={currentConversation?.messages || []}
          isLoading={isLoading}
          conversationTitle={currentConversation?.title || 'New Conversation'}
        />

        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          isListening={isListening}
          isSpeaking={isSpeaking}
          transcript={transcript}
          voiceEnabled={voiceSettings.enabled}
          isVoiceSupported={isVoiceSupported}
          onStartListening={startListening}
          onStopListening={stopListening}
          onStopSpeaking={stopSpeaking}
        />
      </div>

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        voiceEnabled={voiceSettings.enabled}
        autoSpeak={voiceSettings.autoSpeak}
        onVoiceEnabledChange={(enabled) =>
          setVoiceSettings(prev => ({ ...prev, enabled }))
        }
        onAutoSpeakChange={(autoSpeak) =>
          setVoiceSettings(prev => ({ ...prev, autoSpeak }))
        }
      />
    </div>
  );
}
