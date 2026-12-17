
import { useState } from "react";
import CustomerForm from "../components/CustomerForm";
import { createCustomer } from "../services/customerService";

function AddCustomer() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAddCustomer(customerData) {
    setLoading(true);
    setMessage("");
    setError("");

    try {
      await createCustomer(customerData);

      setMessage("Customer added successfully!");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <CustomerForm onAddCustomer={handleAddCustomer} />

      {loading && <p>Adding customer...</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default AddCustomer;
