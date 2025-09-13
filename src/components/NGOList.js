// src/components/NGOList.js
import React from "react";

const NGOList = () => {
  const ngos = [
    { id: 1, name: "Green Earth", description: "Supporting organic farming." },
    { id: 2, name: "AgriFuture", description: "Empowering rural farmers." },
    { id: 3, name: "Harvest Help", description: "Boosting crop yield projects." },
  ];

  const handleApply = (ngo) => {
    alert("Applied to ${ngo.name}");
    // Later: Send data to backend or blockchain
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Available NGOs</h2>
      <ul className="space-y-4">
        {ngos.map((ngo) => (
          <li key={ngo.id} className="border p-4 rounded shadow">
            <h3 className="text-lg font-bold">{ngo.name}</h3>
            <p className="text-sm text-gray-600">{ngo.description}</p>
            <button
              onClick={() => handleApply(ngo)}
              className="mt-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Apply
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NGOList;