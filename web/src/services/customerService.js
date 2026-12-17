
const API_URL = "http://localhost:8080/api/customers";

export async function getCustomers() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to load customers");
  }

  return response.json();
}

export async function createCustomer(customerData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(customerData),
  });

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(errorMessage || "Unable to add customer");
  }

  return response.json();
}

