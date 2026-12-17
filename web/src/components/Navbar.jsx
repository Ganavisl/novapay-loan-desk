
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>NovaPay Customer Management</h2>

      <div>
        <Link to="/">Customer List</Link>
        {" | "}
        <Link to="/add-customer">Add Customer</Link>
      </div>
    </nav>
  );
}

export default Navbar;
