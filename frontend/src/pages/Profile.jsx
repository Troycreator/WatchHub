import Navbar from "../components/layout/Navbar";

function Profile() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="p-8 text-white">
        <h1 className="text-3xl font-bold">Profile</h1>
      </div>
    </div>
  );
}

export default Profile;