import { useState } from 'react';
import './App.css';
import AuthContext from './AuthContext';
import Header from './components/Header';
import Profile from './components/Profile';

function App() {
  const [user, setUser] = useState({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
  });

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <div className="app">
        <Header />
        <Profile />
      </div>
    </AuthContext.Provider>
  );
}

export default App;
