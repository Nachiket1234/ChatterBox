import { Header } from '../chat/Header';
import { Sidebar } from '../chat/Sidebar';
import { ChatArea } from '../chat/ChatArea';
import { NotificationPanel } from '../notifications/NotificationPanel';

export function ChatLayout() {
  return (
    <div className="h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <ChatArea />
      </div>
      <NotificationPanel />
    </div>
  );
}