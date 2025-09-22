import { Bell, User, MessageSquare, Sparkles, LogOut, Settings } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { togglePanel } from '../../store/slices/notificationSlice';
import { logout } from '../../store/slices/authSlice';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

export function Header() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { credits } = useAppSelector((state) => state.chat);
  const { unreadCount } = useAppSelector((state) => state.notifications);

  const handleNotificationClick = () => {
    dispatch(togglePanel());
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-card border-b border-border shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <MessageSquare className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-medium text-foreground">ChatterBox</h1>
          <p className="text-xs text-muted-foreground">AI Assistant</p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        {/* Credits Display */}
        <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-md">
          <Sparkles className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">{credits.toLocaleString()}</span>
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleNotificationClick}
            className="relative h-10 w-10 rounded-md hover:bg-accent"
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-destructive text-destructive-foreground text-xs">
                {unreadCount > 9 ? '9+' : unreadCount}
              </Badge>
            )}
          </Button>
        </div>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="flex items-center gap-3 h-10 px-3 rounded-md hover:bg-accent">
              <div className="w-8 h-8 bg-secondary rounded-md flex items-center justify-center">
                <User className="h-4 w-4 text-secondary-foreground" />
              </div>
              <span className="text-sm font-medium text-foreground">{user?.username}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}