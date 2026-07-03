import { useContext } from 'react';
import AuthContext from '../AuthContext';

function Header() {
  const { user } = useContext(AuthContext);

  return (
    <div className="header">
      <h1>👤 Context Demo</h1>
      <p>Welcome: {user.name}</p>
    </div>
  );
}

export default Header;
