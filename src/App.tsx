import { Provider } from 'react-redux';
import { store } from './store/store';
import { useAppSelector } from './hooks/redux';
import { AuthLayout } from './components/layout/AuthLayout';
import { ChatLayout } from './components/layout/ChatLayout';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return (
    <>
      {isAuthenticated ? <ChatLayout /> : <AuthLayout />}
      <Toaster />
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}