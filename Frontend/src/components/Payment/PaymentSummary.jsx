// src/components/PaymentSummary.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Detail({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 py-3 border-b border-gray-200 last:border-0">
      <span className="text-sm font-semibold text-gray-700 sm:min-w-[160px]">{label}:</span>
      <span className="text-gray-900 font-medium break-words sm:text-right">{value || "—"}</span>
    </div>
  );
}

export default function PaymentSummary() {
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [selectedBasicOption, setSelectedBasicOption] = useState(null);

  useEffect(() => {
    console.log("Payment page → reading sessionStorage");
    const saved = sessionStorage.getItem("fssaiSubmittedData");
    if (!saved) {
      setError("No submitted data found. Starting fresh...");
      setTimeout(() => {
        sessionStorage.removeItem("fssaiSubmittedData");
        navigate("/");
      }, 2500);
      return;
    }

    try {
      const parsed = JSON.parse(saved);
      const isTooOld = parsed._timestamp && Date.now() - parsed._timestamp > 30 * 60 * 1000;
      if (isTooOld) {
        throw new Error("Session expired");
      }
      setFormData(parsed);
    } catch (e) {
      console.error("Parse / validation error:", e);
      setError("Invalid or expired data found. Starting fresh...");
      sessionStorage.removeItem("fssaiSubmittedData");
      setTimeout(() => navigate("/"), 2500);
    }
  }, [navigate]);

  const handleEdit = () => {
    sessionStorage.setItem("fssaiEditFromPayment", "true");
    navigate("/");
  };

  const paymentOptions = {
    basic: [
      { validity: "1 Year", amount: "₹ 999", link: "https://www.instamojo.com/@LegalPapersIndia/l90faef71150c4bf4a5d9f40a1b4a0ae4/" },
      { validity: "2 Years", amount: "₹ 2,200", link: "https://www.instamojo.com/@LegalPapersIndia/lf95a0fb3a3a44059ad2e50db25490f9a/" },
      { validity: "3 Years", amount: "₹ 3,010", link: "https://www.instamojo.com/@LegalPapersIndia/l729c810d4b724e119dcda1795573ce79/" },
      { validity: "4 Years", amount: "₹ 3,510", link: "https://www.instamojo.com/@LegalPapersIndia/l975bfba2186b43d792099ea66329648d/" },
      { validity: "5 Years", amount: "₹ 4,010", link: "https://www.instamojo.com/@LegalPapersIndia/l44800ca41481430e82ba098f53da092a/" },
    ],
    state: {
      amount: "₹ 2,999",
      link: "https://www.instamojo.com/@LegalPapersIndia/l27946e6004c54ffc8bfc3af423a6085e/",
    },
    central: {
      amount: "₹ 4,999",
      link: "https://www.instamojo.com/@LegalPapersIndia/l99b05c9d999444e0aaf720802556f8b7/",
    },
  };

  const handlePay = (link) => {
    window.location.href = link;
  };

  const getValue = (longKey) => {
    if (!formData) return "—";
    return formData[longKey] || "—";
  };

  if (error) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4">
        <div className="text-center p-8 md:p-10 bg-white rounded-2xl shadow-sm border border-gray-200 max-w-md w-full">
          <p className="text-red-600 text-lg md:text-xl font-semibold mb-3">{error}</p>
          <p className="text-gray-600 text-sm">Redirecting in a few seconds...</p>
        </div>
      </div>
    );
  }

  if (!formData) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-200 border-t-green-600"></div>
        <p className="ml-4 text-gray-600 text-base md:text-lg">Loading your details...</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-green-50 via-teal-50 to-cyan-50 px-4 sm:px-6 lg:px-8 xl:px-10 py-10 md:py-14">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">

        <div className="bg-gradient-to-r from-green-600 to-teal-700 text-white py-8 md:py-10 px-6 text-center">
          <span className="mx-auto mb-4 block h-1 w-12 rounded-full bg-orange-500"></span>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">FSSAI Application Summary & Payment</h1>
          <p className="text-sm md:text-base text-white/90">Please review before proceeding</p>
        </div>

        <div className="p-5 sm:p-8 md:p-10">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 md:mb-8 text-center">
            Your Application Details
          </h2>

          <div className="grid md:grid-cols-2 gap-5 md:gap-6">
            <div className="bg-gray-50 px-5 py-2 md:px-6 rounded-xl border border-gray-200">
              <Detail label="Application Type" value={getValue("ctl00$ContentPlaceHolder1$ddlApplicationType")} />
              <Detail label="Applicant Name" value={getValue("ctl00$ContentPlaceHolder1$txtName")} />
              <Detail label="Email" value={getValue("ctl00$ContentPlaceHolder1$txtEmail")} />
              <Detail label="Mobile Number" value={getValue("ctl00$ContentPlaceHolder1$txtPhone1")} />
              <Detail label="Designation / Type" value={getValue("ctl00$ContentPlaceHolder1$ddlDesignition")} />
              <Detail label="Nature of Business" value={getValue("ctl00$ContentPlaceHolder1$ddlNatureBusiness")} />
            </div>

            <div className="bg-gray-50 px-5 py-2 md:px-6 rounded-xl border border-gray-200 self-start">
              <Detail
                label="Full Address"
                value={[
                  getValue("ctl00$ContentPlaceHolder1$txtHOUSE"),
                  getValue("ctl00$ContentPlaceHolder1$txtAreaLocality"),
                  getValue("ctl00$ContentPlaceHolder1$txtCity"),
                  getValue("ctl00$ContentPlaceHolder1$txtDistrict"),
                  getValue("ctl00$ContentPlaceHolder1$ddlState"),
                  getValue("ctl00$ContentPlaceHolder1$txtPin") ? ` - ${getValue("ctl00$ContentPlaceHolder1$txtPin")}` : "",
                ].filter(Boolean).join(", ") || "—"}
              />
              <Detail label="Food Category" value={getValue("ctl00$ContentPlaceHolder1$ddlFoodCategory")} />
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-8 md:p-10 bg-white border-t border-gray-200">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              Choose Your Licence Type
            </h2>
            <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-green-500 to-orange-500"></span>
            <p className="mt-5 text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
              Select based on your annual turnover and business scale
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">

            {/* Basic Registration */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full overflow-hidden">
              <div className="h-1.5 bg-emerald-600"></div>
              <div className="p-6 md:p-7 flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 text-center">
                  Basic Registration
                </h3>
                <div className="flex justify-center mb-5">
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold border border-emerald-200">
                    Turnover ≤ ₹12 Lakh
                  </span>
                </div>

                <div className="mb-5 text-base">
                  <p className="text-gray-700 font-semibold mb-2">Best for:</p>
                  <ul className="space-y-1 text-gray-600 text-sm md:text-base list-disc pl-5 marker:text-emerald-600">
                    <li>Street vendors & hawkers</li>
                    <li>Small tea/snack stalls</li>
                    <li>Retailer,Wholesaler and Distributor</li>
                  </ul>
                </div>

                {/* Select validity with prices shown upfront */}
                <div className="mb-2">
                  <label className="block text-sm md:text-base font-semibold text-gray-700 mb-2 text-center">
                    Choose validity period & pay
                  </label>

                  <div className="space-y-2">
                    {paymentOptions.basic.map((opt, i) => (
                      <label
                        key={i}
                        className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedBasicOption === opt.validity
                            ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500/20"
                            : "border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center">
                          <input
                            type="radio"
                            name="basicValidity"
                            value={opt.validity}
                            checked={selectedBasicOption === opt.validity}
                            onChange={() => setSelectedBasicOption(opt.validity)}
                            className="h-4 w-4 accent-emerald-600"
                          />
                          <span className="ml-3 text-gray-800 font-medium text-sm md:text-base">
                            {opt.validity}
                          </span>
                        </div>
                        <span className="text-base md:text-lg font-bold text-emerald-700">{opt.amount}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-100 text-center">
                  <button
                    onClick={() => {
                      const selected = paymentOptions.basic.find(opt => opt.validity === selectedBasicOption);
                      if (selected) handlePay(selected.link);
                    }}
                    disabled={!selectedBasicOption}
                    className={`w-full py-4 font-bold text-lg rounded-lg transition-all duration-200 ${
                      selectedBasicOption
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-sm shadow-emerald-600/30 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {selectedBasicOption ? "Proceed to Payment" : "Select a validity first"}
                  </button>
                </div>
              </div>
            </div>

            {/* State Licence – Recommended */}
            <div className="bg-white rounded-2xl border-2 border-amber-500 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full relative md:scale-105 z-10 overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-amber-500 to-orange-600"></div>
              <div className="p-6 md:p-7 flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 text-center">
                  State Licence
                </h3>
                <div className="flex justify-center mb-5">
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-50 text-amber-800 text-sm font-semibold border border-amber-200">
                    ₹12 Lakh – ₹20 Crore
                  </span>
                </div>

                <div className="mb-8 text-base">
                  <p className="text-gray-700 font-semibold mb-2">Ideal for:</p>
                  <ul className="space-y-1.5 text-gray-600 text-sm md:text-base list-disc pl-5 marker:text-amber-600">
                    <li>Restaurants, cafes, dhabas</li>
                    <li>Hotels & catering services</li>
                    <li>Mid-scale manufacturers</li>
                    <li>Wholesalers & distributors</li>
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-100 text-center">
                  <div className="text-4xl lg:text-5xl font-extrabold text-amber-700 mb-1">
                    {paymentOptions.state.amount}
                  </div>
                  <p className="text-sm md:text-base text-gray-600 mb-5">
                    One-time service fee
                  </p>

                  <button
                    onClick={() => handlePay(paymentOptions.state.link)}
                    className="w-full py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-lg rounded-lg shadow-sm shadow-amber-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Proceed to Payment
                  </button>

                  <p className="text-xs md:text-sm text-gray-500 mt-4">
                    + Govt. fee (depends on validity)
                  </p>
                </div>
              </div>
            </div>

            {/* Central Licence */}
            <div className="bg-white rounded-2xl border border-teal-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full overflow-hidden">
              <div className="h-1.5 bg-teal-600"></div>
              <div className="p-6 md:p-7 flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 text-center">
                  Central Licence
                </h3>
                <div className="flex justify-center mb-5">
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-teal-50 text-teal-800 text-sm font-semibold border border-teal-200">
                    Turnover {">"} ₹20 Crore
                  </span>
                </div>

                <div className="mb-8 text-base">
                  <p className="text-gray-700 font-semibold mb-2">Designed for:</p>
                  <ul className="space-y-1.5 text-gray-600 text-sm md:text-base list-disc pl-5 marker:text-teal-600">
                    <li>Large food chains</li>
                    <li>Importers & exporters</li>
                    <li>Food e-commerce platforms</li>
                    <li>Multi-state operations</li>
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-100 text-center">
                  <div className="text-4xl lg:text-5xl font-extrabold text-teal-700 mb-1">
                    {paymentOptions.central.amount}
                  </div>
                  <p className="text-sm md:text-base text-gray-600 mb-5">
                    One-time service fee
                  </p>

                  <button
                    onClick={() => handlePay(paymentOptions.central.link)}
                    className="w-full py-4 bg-gradient-to-r from-teal-600 to-cyan-700 hover:from-teal-700 hover:to-cyan-800 text-white font-bold text-lg rounded-lg shadow-sm shadow-teal-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
                  >
                    Proceed to Payment
                  </button>

                  <p className="text-xs md:text-sm text-gray-500 mt-4">
                    + Govt. fee (depends on validity)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Button */}
        <div className="pt-8 pb-10 flex justify-center bg-white">
          <button
            onClick={handleEdit}
            className="px-8 py-3 bg-gray-700 border border-gray-700 hover:bg-gray-800 text-white font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2"
          >
            ← Edit Details
          </button>
        </div>
      </div>
    </div>
  );
}