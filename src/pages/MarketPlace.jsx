import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MarketPlace() {
    const navigate = useNavigate();
    function handleDetails(entry) {
    navigate(`/invoice/${entry.InvoiceAddress}`);
}

  const [entries] = useState([
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF001",
      seller: "ABC Pvt Ltd",
      buyer: "XYZ Ltd",
      collateral: 10000,
      invoiceAmount: 5000,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF002",
      seller: "TechNova Solutions",
      buyer: "Global Trade Corp",
      collateral: 12000,
      invoiceAmount: 6200,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF003",
      seller: "Green Agro Pvt Ltd",
      buyer: "FreshMart Retail",
      collateral: 9000,
      invoiceAmount: 4500,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF004",
      seller: "Skyline Builders",
      buyer: "Urban Infra Ltd",
      collateral: 15000,
      invoiceAmount: 8000,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF005",
      seller: "NextGen Electronics",
      buyer: "Smart Devices Inc",
      collateral: 11000,
      invoiceAmount: 5400,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF006",
      seller: "Rapid Logistics",
      buyer: "SupplyChain Ltd",
      collateral: 13000,
      invoiceAmount: 7200,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF007",
      seller: "FreshFarm Foods",
      buyer: "HealthyMart",
      collateral: 8000,
      invoiceAmount: 3900,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF008",
      seller: "SolarEdge Energy",
      buyer: "GreenGrid Ltd",
      collateral: 20000,
      invoiceAmount: 12000,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF009",
      seller: "Urban Clothing Co",
      buyer: "StyleHub",
      collateral: 7000,
      invoiceAmount: 3500,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF010",
      seller: "MediCare Supplies",
      buyer: "City Hospital",
      collateral: 14000,
      invoiceAmount: 9000,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF011",
      seller: "FutureTech Labs",
      buyer: "Innovate Corp",
      collateral: 17000,
      invoiceAmount: 10000,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF012",
      seller: "Speedy Delivery",
      buyer: "MegaStore Ltd",
      collateral: 6000,
      invoiceAmount: 2800,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF013",
      seller: "Oceanic Exports",
      buyer: "Global Foods",
      collateral: 12500,
      invoiceAmount: 6400,
      status: "active"
    },
    {
      InvoiceAddress: "0xA12F98E7T98WERGHJDF014",
      seller: "Prime Furniture",
      buyer: "InteriorWorld",
      collateral: 9500,
      invoiceAmount: 4700,
      status: "active"
    }
  ]);

  return (
    <div className="min-h-screen bg-gray-900 p-10">

      <h1 className="text-3xl text-white font-bold mb-8">
        Marketplace
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {entries.map((entry, index) => (
          <div
            key={index}
            className="bg-[#2a2b38] p-6 rounded-xl shadow-lg text-gray-200"
          >

            <p className="text-sm text-gray-400 mb-2">
              Invoice Address
            </p>
            <p className="text-yellow-200 break-all mb-4">
              {entry.InvoiceAddress}
            </p>

            <div className="space-y-2">

              <p>
                <span className="text-gray-400">Seller:</span> {entry.seller}
              </p>

              <p>
                <span className="text-gray-400">Buyer:</span> {entry.buyer}
              </p>

              <p>
                <span className="text-gray-400">Collateral:</span> ${entry.collateral}
              </p>

              <p>
                <span className="text-gray-400">Invoice Amount:</span> ${entry.invoiceAmount}
              </p>

              <p className="text-green-400 font-semibold">
                Status: {entry.status}
              </p>

                <div className="flex gap-3 mt-4">

            <button
                onClick={() => handleDetails(entry)}
                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded w-1/2"
            >
                Details
            </button>

            <button
                onClick={() => handleBuy(entry)}
                className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded w-1/2"
            >
                Buy
            </button>

            </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}