import { useEffect } from 'react';
import { useUser, SignInButton, SignUpButton, UserButton } from '@clerk/clerk-react';
import posthog from 'posthog-js';
import Feed from './components/Feed';
import './App.css';

function App() {
  const { user, isLoaded } = useUser();

  useEffect(() => {
    // 跟踪用户行为
    if (user) {
      posthog.identify(user.id, {
        email: user.emailAddresses[0]?.emailAddress,
        name: user.firstName + ' ' + user.lastName,
      });
    }
  }, [user]);

  if (!isLoaded) {
    return <div className="loading">加载中...</div>;
  }

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">DramaScroll AI</h1>
          <div className="auth-buttons">
            {user ? (
              <UserButton />
            ) : (
              <>
                <SignInButton mode="modal" />
                <SignUpButton mode="modal" />
              </>
            )}
          </div>
        </div>
      </header>
      <Feed />
    </div>
  );
}

export default App;
