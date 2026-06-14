import { useNavigate } from 'react-router-dom';

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear authentication state (e.g., remove token from localStorage)
    localStorage.removeItem('authToken'); 
    // Or update a global state/context indicating the user is logged out

    // Redirect to login or home page
    navigate('/login'); 
  };

  return (
    <button onClick={handleLogout}>Logout</button>
  );
}


export default LogoutButton