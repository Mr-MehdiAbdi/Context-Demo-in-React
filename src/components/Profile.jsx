import { useContext } from 'react';
import AuthContext from '../AuthContext';

function Profile() {
  const { user, setUser } = useContext(AuthContext);

  const updateName = () => {
    setUser({ ...user, name: 'Jane Smith' });
  };

  return (
    <div className="profile">
      <div className="profile-card">
        <h2>User Information</h2>
        <p>
          <strong>ID:</strong> {user.id}
        </p>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
        <button onClick={updateName}>Change Name</button>
      </div>
    </div>
  );
}

export default Profile;
