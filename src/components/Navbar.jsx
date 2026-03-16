import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();
  const userType = localStorage.getItem("userType");

  return (
    <div className="bg-[#1f2029] text-white flex justify-between items-center px-8 py-4">

      {/* Logo */}
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/home")}
      >
        networkrats
      </h1>

      {/* Navigation Links */}
      <div className="flex gap-6 items-center">

        <button
          className="hover:text-yellow-300"
          onClick={() => navigate("/home")}
        >
          Marketplace
        </button>

        {userType === "msme" && (
          <button
            className="hover:text-yellow-300"
            onClick={() => navigate("/tokenize")}
          >
            Tokenize Invoice
          </button>
        )}

        <button
          className="hover:text-yellow-300"
          onClick={() => navigate("/profile")}
        >
          Profile
        </button>

      </div>

    </div>
  );
}