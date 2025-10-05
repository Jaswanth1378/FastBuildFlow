import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  voiceEnabled: boolean;
  autoSpeak: boolean;
  onVoiceEnabledChange: (enabled: boolean) => void;
  onAutoSpeakChange: (enabled: boolean) => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  voiceEnabled,
  autoSpeak,
  onVoiceEnabledChange,
  onAutoSpeakChange,
}: SettingsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-settings">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Settings</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Voice Settings</h3>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="voice-enabled" className="text-sm font-medium">
                  Enable Voice Input
                </Label>
                <p className="text-xs text-muted-foreground">
                  Use microphone for voice commands
                </p>
              </div>
              <Switch
                id="voice-enabled"
                checked={voiceEnabled}
                onCheckedChange={onVoiceEnabledChange}
                data-testid="switch-voice-enabled"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="auto-speak" className="text-sm font-medium">
                  Auto-speak Responses
                </Label>
                <p className="text-xs text-muted-foreground">
                  Automatically read AI responses aloud
                </p>
              </div>
              <Switch
                id="auto-speak"
                checked={autoSpeak}
                onCheckedChange={onAutoSpeakChange}
                disabled={!voiceEnabled}
                data-testid="switch-auto-speak"
              />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-sm font-medium text-foreground">Appearance</h3>
            
            <div className="space-y-2">
              <Label className="text-sm font-medium">Theme</Label>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  data-testid="button-theme-light"
                >
                  Light
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 opacity-50"
                  disabled
                  data-testid="button-theme-dark"
                >
                  Dark (Coming Soon)
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-border">
          <Button onClick={onClose} data-testid="button-close-settings">
            Save & Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
