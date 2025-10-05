import { ChatArea } from '../ChatArea';

const mockMessages = [
  {
    id: '1',
    role: 'user' as const,
    content: 'Can you explain how to implement a real-time chat system using WebSockets?',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: '2',
    role: 'assistant' as const,
    content: 'I\'d be happy to explain real-time chat implementation using WebSockets! Here\'s a comprehensive overview:\n\n1. WebSocket Basics: WebSockets provide full-duplex communication channels over a single TCP connection, making them ideal for real-time applications.\n\n2. Server Setup: You\'ll need a WebSocket server (like ws in Node.js) that manages connections and broadcasts messages.\n\n3. Client Connection: Establish a WebSocket connection from the client and listen for incoming messages.\n\n4. Message Broadcasting: When a user sends a message, the server broadcasts it to all connected clients.\n\nWould you like me to dive deeper into any specific aspect?',
    timestamp: new Date(Date.now() - 1000 * 60 * 4),
  },
  {
    id: '3',
    role: 'user' as const,
    content: 'Yes, please show me the server setup code',
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
  },
];

export default function ChatAreaExample() {
  return (
    <div className="h-screen flex flex-col">
      <ChatArea
        messages={mockMessages}
        isLoading={false}
        conversationTitle="WebSocket Implementation"
      />
    </div>
  );
}
