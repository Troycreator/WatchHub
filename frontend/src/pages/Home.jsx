import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useEffect } from "react";
import { apiRequest } from "../services/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Home() {
  const { currentUser } = useAuth();
  
  const navigate = useNavigate();

  useEffect(() => {

    async function testBackend() {

        if (!currentUser) return;

        const token = await currentUser.getIdToken();

        console.log(token);

        const data = await apiRequest(
            "/users/me",
            "GET",
            token
        );

        console.log(data);

    }

    testBackend();

}, [currentUser]);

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
          <Link to="/search">
              Go to Search
          </Link>

          <br />
          <br />
          <button onClick={handleSignOut}>Logout</button>
        </>
      ) : (
        <h2>Not logged in</h2>
      )}
    </div>
  );
}

export default Home;