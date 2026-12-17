
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import CustomerList from "./pages/CustomerList";
import AddCustomer from "./pages/AddCustomer";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />

        <Routes>
          <Route path="/" element={<CustomerList />} />
          <Route path="/add-customer" element={<AddCustomer />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
