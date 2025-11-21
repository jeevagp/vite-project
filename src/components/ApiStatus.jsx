import { useState, useEffect } from 'react';

const ApiStatus = () => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/status');
        const data = await response.json();
        setStatus(data.status);
      } catch (error) {
        setStatus('Server not reachable');
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h3>Server Status: {status}</h3>
    </div>
  );
};

export default ApiStatus;