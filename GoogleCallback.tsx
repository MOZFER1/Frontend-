// Google OAuth Callback Handler
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const GoogleCallback = () => {
  const navigate = useNavigate();
  const { setIsAuthenticated, setUser } = useAppContext();

  useEffect(() => {
    // Get user data from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const userParam = urlParams.get('user');

    if (userParam) {
      try {
        const user = JSON.parse(decodeURIComponent(userParam));
        
        // Set user in context
        setIsAuthenticated(true);
        setUser(user);

        // Redirect to dashboard
        navigate('/dashboard');
      } catch (error) {
        console.error('Failed to parse user data:', error);
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
  }, [navigate, setIsAuthenticated, setUser]);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h2>Completing Google Sign In...</h2>
        <p>Please wait while we log you in.</p>
      </div>
    </div>
  );
};

export default GoogleCallback;
