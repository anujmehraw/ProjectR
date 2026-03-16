import { useState } from "react";

export default function TokenizeInvoice() {

  const [invoiceAmount, setInvoiceAmount] = useState("");
  const [buyer, setBuyer] = useState("");
  const [collateral, setCollateral] = useState("");
  const [file, setFile] = useState(null);

  function handleFileUpload(e) {
    setFile(e.target.files[0]);
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log("Invoice Amount:", invoiceAmount);
    console.log("Buyer:", buyer);
    console.log("Collateral:", collateral);
    console.log("File:", file);

    alert("Invoice Tokenized (Demo)");
  }

  return (
    <div className="min-h-screen bg-gray-900 flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="bg-[#2a2b38] p-8 rounded-xl w-[500px] text-white"
      >

        <h2 className="text-2xl font-bold mb-6 text-center">
          Tokenize Invoice
        </h2>

        <label className="block mb-2">Invoice Amount</label>
        <input
          type="number"
          placeholder="Enter amount"
          className="w-full p-3 mb-4 rounded bg-[#1f2029]"
          value={invoiceAmount}
          onChange={(e)=>setInvoiceAmount(e.target.value)}
        />

        <label className="block mb-2">Buyer Name / Wallet</label>
        <input
          type="text"
          placeholder="Buyer wallet address"
          className="w-full p-3 mb-4 rounded bg-[#1f2029]"
          value={buyer}
          onChange={(e)=>setBuyer(e.target.value)}
        />

        <label className="block mb-2">Collateral Amount</label>
        <input
          type="number"
          placeholder="Enter collateral amount"
          className="w-full p-3 mb-4 rounded bg-[#1f2029]"
          value={collateral}
          onChange={(e)=>setCollateral(e.target.value)}
        />

        <label className="block mb-2">Upload Invoice Proof (PDF)</label>
        <input
          type="file"
          accept="application/pdf"
          className="w-full mb-4"
          onChange={handleFileUpload}
        />

        <button
          type="submit"
          className="w-full bg-blue-500 py-3 rounded hover:bg-blue-600"
        >
          Tokenize Invoice
        </button>

      </form>

    </div>
  );
}