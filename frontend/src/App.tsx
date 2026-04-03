import Feed from './components/Feed';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">DramaScroll AI</h1>
          <div className="auth-buttons">
            {/* 暂时移除认证按钮，避免依赖Clerk */}
          </div>
        </div>
      </header>
      <Feed />
    </div>
  );
}

export default App;
