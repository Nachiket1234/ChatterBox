import { useState } from 'react';
import { Send, Bot, Zap, BookOpen, Code, HelpCircle, Sparkles } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { addMessage, addConversation } from '../../store/slices/chatSlice';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';

const suggestionCards = [
  {
    id: 1,
    text: "Explain quantum physics simply",
    icon: Zap,
    category: "Science"
  },
  {
    id: 2,
    text: "Write a creative short story",
    icon: BookOpen,
    category: "Creative"
  },
  {
    id: 3,
    text: "Debug my Python code",
    icon: Code,
    category: "Programming"
  },
  {
    id: 4,
    text: "Help me plan my day",
    icon: HelpCircle,
    category: "Productivity"
  }
];

export function ChatArea() {
  const [message, setMessage] = useState('');
  const dispatch = useAppDispatch();
  const { conversations, activeConversationId } = useAppSelector((state) => state.chat);
  
  const activeConversation = conversations.find(c => c.id === activeConversationId);

  const handleSendMessage = (messageText?: string) => {
    const textToSend = messageText || message;
    if (!textToSend.trim()) return;

    let conversationId = activeConversationId;

    // Create new conversation if none exists
    if (!conversationId) {
      const newConversation = {
        id: Date.now().toString(),
        title: textToSend.slice(0, 40) + (textToSend.length > 40 ? '...' : ''),
        messages: [],
        createdAt: new Date(),
      };
      dispatch(addConversation(newConversation));
      conversationId = newConversation.id;
    }

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      content: textToSend,
      sender: 'user' as const,
      timestamp: new Date(),
    };

    dispatch(addMessage({
      conversationId: conversationId!,
      message: userMessage,
    }));

    // Simulate AI response
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        content: `I understand you're asking about "${textToSend}". This is a simulated response to demonstrate the interface. In a production environment, this would connect to a real AI service to provide helpful, accurate responses.`,
        sender: 'ai' as const,
        timestamp: new Date(),
      };

      dispatch(addMessage({
        conversationId: conversationId!,
        message: aiMessage,
      }));
    }, 1200);

    setMessage('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto">
        {!activeConversation || activeConversation.messages.length === 0 ? (
          // Welcome Screen
          <div className="h-full flex flex-col items-center justify-center p-8">
            <div className="text-center mb-8 max-w-2xl">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Sparkles className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-medium text-foreground mb-3">Welcome to ChatterBox</h1>
              <p className="text-muted-foreground leading-relaxed">
                Your intelligent AI assistant is ready to help. Ask questions, explore ideas, 
                or get assistance with various tasks. Choose from the suggestions below or start typing your own message.
              </p>
            </div>

            {/* Suggestion Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl w-full">
              {suggestionCards.map((suggestion) => {
                const IconComponent = suggestion.icon;
                return (
                  <Card
                    key={suggestion.id}
                    className="p-6 cursor-pointer hover:shadow-lg hover:border-primary/20 transition-all group"
                    onClick={() => handleSuggestionClick(suggestion.text)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
                            {suggestion.category}
                          </span>
                        </div>
                        <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {suggestion.text}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        ) : (
          // Messages
          <div className="p-6 space-y-6 max-w-4xl mx-auto w-full">
            {activeConversation.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Bot className="h-5 w-5 text-primary-foreground" />
                  </div>
                )}
                <Card
                  className={`max-w-lg p-4 ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card'
                  }`}
                >
                  <p className="leading-relaxed">{msg.content}</p>
                  <p className={`text-xs mt-3 ${
                    msg.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                  }`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </Card>
                {msg.sender === 'user' && (
                  <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-secondary-foreground font-medium text-sm">
                      {msg.sender.toUpperCase().charAt(0)}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Message Input */}
      <div className="p-6 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Input
                placeholder="Ask me anything..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                className="h-12 bg-input-background border-border rounded-lg pr-12"
              />
            </div>
            <Button 
              onClick={() => handleSendMessage()} 
              disabled={!message.trim()}
              className="h-12 px-6 rounded-lg"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-3">
            Press Enter to send • Shift + Enter for a new line
          </p>
        </div>
      </div>
    </div>
  );
}