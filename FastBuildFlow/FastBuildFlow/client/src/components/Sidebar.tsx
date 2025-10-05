import { Plus, Settings, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Conversation } from '@/hooks/useConversations';
import { formatDistanceToNow } from 'date-fns';

interface SidebarProps {
  conversations: Conversation[];
  currentConversationId: string;
  onConversationSelect: (id: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (id: string) => void;
  onSettingsClick: () => void;
}

export function Sidebar({
  conversations,
  currentConversationId,
  onConversationSelect,
  onNewConversation,
  onDeleteConversation,
  onSettingsClick,
}: SidebarProps) {
  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    
    if (conversations.length === 1) {
      alert('Cannot delete the last conversation');
      return;
    }
    
    if (confirm('Delete this conversation?')) {
      onDeleteConversation(id);
    }
  };

  return (
    <div className="w-[280px] h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-4">
        <Button
          onClick={onNewConversation}
          className="w-full"
          variant="default"
          data-testid="button-new-conversation"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Conversation
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-2">
        {conversations.map((conv) => (
          <div
            key={conv.id}
            onClick={() => onConversationSelect(conv.id)}
            className={`group relative p-3 mb-1 rounded-md cursor-pointer hover-elevate ${
              conv.id === currentConversationId
                ? 'bg-sidebar-accent'
                : ''
            }`}
            data-testid={`conversation-item-${conv.id}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-sidebar-foreground truncate">
                  {conv.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDistanceToNow(conv.updatedAt, { addSuffix: true })}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 flex-shrink-0"
                onClick={(e) => handleDelete(e, conv.id)}
                data-testid={`button-delete-${conv.id}`}
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <Button
          onClick={onSettingsClick}
          variant="ghost"
          className="w-full justify-start"
          data-testid="button-settings"
        >
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>
      </div>
    </div>
  );
}
