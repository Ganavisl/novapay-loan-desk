
import { useEffect, useState } from "react";
import { getCustomers } from "../services/customerService";

function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  async function loadCustomers() {
    try {
      setLoading(true);
      setError("");

      const data = await getCustomers();
      setCustomers(data);
    } catch (err) {
      setError(err.message || "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <p>Loading customers...</p>;
  }

  if (error) {
    return (
      <div>
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={loadCustomers}>Try Again</button>
      </div>
    );
  }

  if (customers.length === 0) {
    return <p>No customers found. Please add a customer.</p>;
  }

  return (
    <div>
      <h2>Customer List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Full Name</th>
            <th>Phone</th>
            <th>Address</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr key={customer.customerId}>
              <td>{customer.userId}</td>
              <td>{customer.fullName}</td>
              <td>{customer.phone}</td>
              <td>{customer.address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerList;
