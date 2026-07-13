import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";

function Home() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>WatchHub</h1>

      {currentUser ? (
        <>
          <h2>Welcome!</h2>
          <p>{currentUser.email}</p>
          <button onClick={handleSignOut}>Logout</button>
        </>
      ) : (
        <h2>Not logged in</h2>
      )}
    </div>
  );
}

export default Home;