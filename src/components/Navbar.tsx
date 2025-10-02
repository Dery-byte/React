import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex gap-4 p-4 bg-gray-800 text-white">
      <Link to="/">🏠 Home</Link>
      <Link to="/user">👤 User Dashboard</Link>
      <Link to="/admin">🛠️ Admin Dashboard</Link>
    </nav>
  );
}

export default Navbar;
