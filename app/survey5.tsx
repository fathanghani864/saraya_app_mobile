import React, { useState } from "react";

const FinancialSurvey = () => {
  // State to track which option is selected
  const [selectedOption, setSelectedOption] = useState("Basic");

  const options = [
    { id: "Basic", label: "Basic: Baru memulai" },
    { id: "Menengah", label: "Menengah: Paham dasar keuangan" },
    { id: "Mahir", label: "Mahir: Paham perencanaan dan analisis" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4">
      <h2 className="text-gray-600 text-center mb-8 px-8">
        Kemampuan Finansial Anda saat ini (pilih yang paling sesuai):
      </h2>

      <div className="w-full max-w-sm space-y-4">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => setSelectedOption(option.id)}
            className={`w-full py-4 rounded-2xl border transition-all duration-200 shadow-sm ${
              selectedOption === option.id
                ? "bg-red-700 text-white border-red-700" // Red if selected
                : "bg-white text-gray-500 border-gray-200" // White if not selected
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <button className="mt-20 w-full max-w-sm py-4 bg-red-700 text-white rounded-3xl font-semibold">
        Lanjut
      </button>
    </div>
  );
};


