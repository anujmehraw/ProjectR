import Navbar from "../components/Navbar";
import MarketPlace from "./MarketPlace";

export default function Home() {

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* Top Navigation */}
      <Navbar />

      {/* Main Content */}
      <div className="p-10">
        <MarketPlace />
      </div>

    </div>
  );
}