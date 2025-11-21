import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Profile = () => {
  const { userName } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Convert userName to ID for API call (you can modify this logic)
        const userId = userName === 'Arun' ? 1 : 
                      userName === 'Kabilash' ? 2 : 
                      userName === 'Velmurugan' ? 3 : 1;
        
        const response = await fetch(`http://localhost:5000/api/user/${userId}`);
        const userData = await response.json();
        setUser(userData);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userName]);

  if (loading) return <div>Loading user data...</div>;

  return (
    <div>
      <h2>Profile Page — User: {userName}</h2>
      {user && (
        <div>
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Experience:</strong> {user.exp} years</p>
        </div>
      )}
    </div>
  );
};

export default Profile;