import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Virtual CAP Portal
        </h1>

        <ul className="flex gap-6">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/admission">Admission</Link>
          </li>

          <li>
            <Link to="/programs">Programs</Link>
          </li>

          <li>
            <Link to="/spot-round">Spot Round</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
               <Link to="/student-login">
          Student Login
            </Link>
           </li>
           <li>
  <Link to="/institute-login">Institute Login</Link>
</li>

<li>
  <Link to="/admin-login">Admin Login</Link>
</li>
        </ul>
      </div>
    </nav>
  );
}