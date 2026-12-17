
import { useState } from "react";

function CustomerForm({ onAddCustomer }) {
  const [formData, setFormData] = useState({
    userId: "",
    fullName: "",
    phone: "",
    address: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const customerData = {
      userId: formData.userId ? Number(formData.userId) : null,
      fullName: formData.fullName,
      phone: formData.phone,
      address: formData.address,
    };

    onAddCustomer(customerData);
  }

  return (
    <div>
      <h2>Add New Customer</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>User ID:</label>
          <input
            type="number"
            name="userId"
            value={formData.userId}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Full Name:</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            maxLength="100"
            required
          />
        </div>

        <div>
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            pattern="[0-9]{10,15}"
            title="Enter 10 to 15 digits"
          />
        </div>

        <div>
          <label>Address:</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            maxLength="255"
          />
        </div>

        <button type="submit">Add Customer</button>
      </form>
    </div>
  );
}

export default CustomerForm;

