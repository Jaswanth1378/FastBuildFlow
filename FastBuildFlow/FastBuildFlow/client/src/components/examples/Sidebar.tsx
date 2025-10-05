import { Sidebar } from '../Sidebar';

const mockConversations = [
  {
    id: '1',
    title: 'How to implement microservices architecture',
    messages: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: '2',
    title: 'Optimizing React performance',
    messages: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: '3',
    title: 'Understanding LangChain and RAG systems',
    messages: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
];

export default function SidebarExample() {
  return (
    <Sidebar
      conversations={mockConversations}
      currentConversationId="1"
      onConversationSelect={(id) => console.log('Select conversation:', id)}
      onNewConversation={() => console.log('New conversation')}
      onDeleteConversation={(id) => console.log('Delete conversation:', id)}
      onSettingsClick={() => console.log('Settings clicked')}
    />
  );
}
