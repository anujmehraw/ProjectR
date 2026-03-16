import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import UserType from "./pages/UserType";
import Home from "./pages/Home";
import MarketPlace from "./pages/MarketPlace";
import TokenizeInvoice from "./pages/TokenizeInvoice";
import InvoiceDetails from "./pages/InvoiceDetails";
import Profile from "./pages/Profile";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/type" element={<UserType />} />
      <Route path="/home" element={<Home />} />
      <Route path="/marketplace" element={<MarketPlace />} />
      <Route path="/tokenize" element={<TokenizeInvoice />} />
      <Route path="/invoice/:id" element={<InvoiceDetails />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default App;