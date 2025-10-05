import { ChatInput } from '../ChatInput';

export default function ChatInputExample() {
  return (
    <div className="h-screen flex items-end">
      <div className="w-full">
        <ChatInput
          onSendMessage={(msg) => console.log('Send message:', msg)}
          isLoading={false}
          isListening={false}
          isSpeaking={false}
          transcript=""
          voiceEnabled={true}
          isVoiceSupported={true}
          onStartListening={() => console.log('Start listening')}
          onStopListening={() => console.log('Stop listening')}
          onStopSpeaking={() => console.log('Stop speaking')}
        />
      </div>
    </div>
  );
}
