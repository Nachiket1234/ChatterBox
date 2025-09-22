import { useState } from 'react';
import { SignIn } from '../auth/SignIn';
import { SignUp } from '../auth/SignUp';

export function AuthLayout() {
  const [isSignIn, setIsSignIn] = useState(true);

  const toggleMode = () => {
    setIsSignIn(!isSignIn);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        {isSignIn ? (
          <SignIn onToggleMode={toggleMode} />
        ) : (
          <SignUp onToggleMode={toggleMode} />
        )}
      </div>
    </div>
  );
}