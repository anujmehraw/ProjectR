export default function Profile() {

  const userType = localStorage.getItem("userType");

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">

      <h1 className="text-3xl mb-6">Profile</h1>

      <div className="bg-[#2a2b38] p-6 rounded-xl w-[400px]">

        <p>User Type: {userType}</p>
        <p>Email: demo@gmail.com</p>

      </div>

    </div>
  );
}