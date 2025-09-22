import { Plus, MessageCircle, Clock, MoreHorizontal, Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { addConversation, setActiveConversation } from '../../store/slices/chatSlice';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';

export function Sidebar() {
  const dispatch = useAppDispatch();
  const { conversations, activeConversationId } = useAppSelector((state) => state.chat);

  const handleNewChat = () => {
    const newConversation = {
      id: Date.now().toString(),
      title: `New Conversation`,
      messages: [],
      createdAt: new Date(),
    };
    dispatch(addConversation(newConversation));
  };

  const handleSelectConversation = (id: string) => {
    dispatch(setActiveConversation(id));
  };

  return (
    <div className="w-80 bg-background border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-medium text-foreground">Conversations</h2>
          <Button onClick={handleNewChat} size="sm" className="h-8">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search conversations..." 
            className="pl-10 h-9 bg-input-background"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {conversations.length === 0 ? (
          <Card className="p-6 text-center border-dashed">
            <MessageCircle className="mx-auto h-8 w-8 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground">No conversations yet</p>
            <p className="text-xs text-muted-foreground mt-1">Start a new chat to begin</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {conversations.map((conversation) => (
              <Card
                key={conversation.id}
                onClick={() => handleSelectConversation(conversation.id)}
                className={`p-4 cursor-pointer transition-all hover:shadow-md group ${
                  activeConversationId === conversation.id
                    ? 'ring-2 ring-primary bg-accent'
                    : 'hover:bg-accent/50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      <h3 className="font-medium text-sm text-foreground truncate">
                        {conversation.title}
                      </h3>
                    </div>
                    
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MessageCircle className="h-3 w-3" />
                        <span>{conversation.messages.length}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(conversation.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    {conversation.messages.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-2 truncate">
                        {conversation.messages[conversation.messages.length - 1].content}
                      </p>
                    )}
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0"
                  >
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Built with ❤️ using ChatterBox
          </p>
        </div>
      </div>
    </div>
  );
}