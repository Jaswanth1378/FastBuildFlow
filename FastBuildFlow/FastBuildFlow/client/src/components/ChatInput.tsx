import { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  transcript: string;
  voiceEnabled: boolean;
  isVoiceSupported: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  onStopSpeaking: () => void;
}

export function ChatInput({
  onSendMessage,
  isLoading,
  isListening,
  isSpeaking,
  transcript,
  voiceEnabled,
  isVoiceSupported,
  onStartListening,
  onStopListening,
  onStopSpeaking,
}: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (transcript && isListening) {
      setInput(transcript);
    }
  }, [transcript, isListening]);

  useEffect(() => {
    if (!isListening && transcript) {
      setInput(transcript);
    }
  }, [isListening, transcript]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    
    onSendMessage(input.trim());
    setInput('');
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      onStopListening();
    } else {
      onStartListening();
    }
  };

  return (
    <div className="border-t border-border bg-background">
      {voiceEnabled && !isVoiceSupported && (
        <div className="px-6 py-2 bg-destructive/10 border-b border-destructive/20">
          <div className="flex items-center gap-2 text-sm text-destructive">
            <AlertCircle className="w-4 h-4" />
            <span>Voice features require Chrome, Edge, or Safari</span>
          </div>
        </div>
      )}
      
      <div className="p-4">
        <div className="max-w-4xl mx-auto relative">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? 'Listening...' : 'Type your message...'}
            disabled={isLoading || isListening}
            className="min-h-[56px] max-h-[200px] pr-32 resize-none"
            data-testid="input-message"
          />
          
          <div className="absolute right-2 bottom-2 flex items-center gap-1">
            {voiceEnabled && isVoiceSupported && (
              <>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleMicClick}
                  disabled={isLoading}
                  className={`rounded-full ${isListening ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90' : ''}`}
                  data-testid="button-microphone"
                >
                  {isListening ? (
                    <>
                      <MicOff className="w-5 h-5" />
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full animate-pulse" />
                    </>
                  ) : (
                    <Mic className="w-5 h-5" />
                  )}
                </Button>
                
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={onStopSpeaking}
                  disabled={!isSpeaking}
                  className="rounded-full"
                  data-testid="button-stop-speaking"
                >
                  {isSpeaking ? (
                    <Volume2 className="w-5 h-5 text-primary" />
                  ) : (
                    <VolumeX className="w-5 h-5" />
                  )}
                </Button>
              </>
            )}
            
            <Button
              size="icon"
              onClick={handleSend}
              disabled={!input.trim() || isLoading || isListening}
              className="rounded-full"
              data-testid="button-send"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
