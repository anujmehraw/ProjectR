import { useParams } from "react-router-dom";

export default function InvoiceDetails() {

  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gray-900 p-10 text-white">

      <h1 className="text-3xl mb-6">
        Invoice Details
      </h1>

      <p className="text-yellow-300">
        Invoice Address: {id}
      </p>

      <div className="mt-6 bg-[#2a2b38] p-6 rounded-lg">

        <p>Seller: Example Seller</p>
        <p>Buyer: Example Buyer</p>
        <p>Amount: ₹5000</p>
        <p>Status: ACTIVE</p>

      </div>

    </div>
  );
}