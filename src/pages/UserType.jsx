import { useNavigate } from "react-router-dom";

function UserType() {

  const navigate = useNavigate();

  function chooseType(type) {
    localStorage.setItem("userType", type);
    navigate("/home");
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">

      <div className="bg-[#2a2b38] p-8 rounded-xl text-center">

        <h2 className="text-white text-2xl mb-6">
          Select User Type
        </h2>

        <button
          onClick={() => chooseType("msme")}
          className="bg-yellow-200 px-6 py-3 rounded m-2"
        >
          MSME
        </button>

        <button
          onClick={() => chooseType("nonmsme")}
          className="bg-yellow-200 px-6 py-3 rounded m-2"
        >
          Non-MSME
        </button>

      </div>
    </div>
  );
}

export default UserType;