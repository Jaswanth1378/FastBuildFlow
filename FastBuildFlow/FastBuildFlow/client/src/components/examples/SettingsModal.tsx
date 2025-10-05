import { useState } from 'react';
import { SettingsModal } from '../SettingsModal';
import { Button } from '@/components/ui/button';

export default function SettingsModalExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(false);

  return (
    <div className="h-screen flex items-center justify-center p-8">
      <Button onClick={() => setIsOpen(true)}>Open Settings</Button>
      <SettingsModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        voiceEnabled={voiceEnabled}
        autoSpeak={autoSpeak}
        onVoiceEnabledChange={setVoiceEnabled}
        onAutoSpeakChange={setAutoSpeak}
      />
    </div>
  );
}
