// src/components/Sections/FSSAIBenefitsSection.jsx

export default function FSSAIBenefitsSection() {
  return (
    <section
      id="benefits"
      className="py-2 md:py-4"
    >
      <div className="w-full">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-800 tracking-tight max-w-4xl mx-auto">
            Learn More About Food Registration
          </h2>
          <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-green-500 to-orange-500"></span>
        </div>

        <div className="grid md:grid-cols-2 items-start gap-4 lg:gap-6">

          {/* LEFT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "How does the consumer benefit from the FSSAI?",
                content: (
                  <>
                    <p>Consumer benefits include:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-green-600">
                      <li>Availability of quality food</li>
                      <li>Better health standards</li>
                      <li>Reliable food safety information</li>
                      <li>Regulated entry into the food business</li>
                      <li>Compensation provision for poor-quality food complaints</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "What are the penalties for operating without an FSSAI license?",
                content: (
                  <>
                    <p>Operating without an FSSAI license violates the Food Safety and Standards Act, 2006.</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-green-600">
                      <li>Monetary fines up to ₹5 lakh</li>
                      <li>Business closure for repeated violations</li>
                      <li>Legal action including imprisonment in severe cases</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "What are the licenses currently issued by the FSSAI?",
                content: (
                  <>
                    <p>FSSAI issues licenses based on annual turnover:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-green-600">
                      <li>Basic Registration – Turnover below ₹12 lakh</li>
                      <li>State License – Turnover ₹12 lakh to ₹20 crore</li>
                      <li>Central License – Turnover above ₹20 crore</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Are private laboratories part of the FSSAI network?",
                content:
                  "Yes. Apart from government laboratories, FSSAI also accredits private labs that are part of the national food safety testing network.",
              },
              {
                title: "What are the quality assurance functions of FSSAI?",
                content: (
                  <>
                    <p>FSSAI ensures food safety through:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-green-600">
                      <li>Quality ingredients</li>
                      <li>Safe food manufacturing processes</li>
                      <li>Proper packaging standards</li>
                      <li>Safe storage facilities</li>
                      <li>Regulation of imported food items</li>
                    </ul>
                  </>
                ),
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-green-100 shadow-sm transition-all duration-300 hover:border-green-200 hover:shadow-md hover:bg-gradient-to-r hover:from-green-50 hover:to-orange-50 open:border-green-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-gray-800 transition-colors group-open:bg-green-50">
                  {item.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-xl leading-none text-green-600 transition-all duration-300 group-open:rotate-45 group-open:bg-green-600 group-open:text-white">
                    +
                  </span>
                </summary>

                <div className="border-t border-green-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-gray-700">
                  {item.content}
                </div>
              </details>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "Is FSSAI registration mandatory for home-based food businesses?",
                content:
                  "Yes. Even home-based food sellers, bakers, and small caterers must obtain FSSAI Basic Registration if their turnover is below ₹12 lakh.",
              },
              {
                title: "Does FSSAI investigate food-borne illness complaints?",
                content:
                  "Yes. FSSAI along with State Food Authorities investigates food safety complaints including food poisoning, contamination, or foreign object issues.",
              },
              {
                title: "Does FSSAI provide microbiological guidelines for food safety?",
                content:
                  "FSSAI provides microbiological standards and guidelines related to food safety to ensure hygiene and quality in food production.",
              },
              {
                title: "What laboratory infrastructure exists for food testing in India?",
                content:
                  "India has a large network of government and private laboratories approved by FSSAI to test food quality and safety standards.",
              },
              {
                title: "Can average people reach the FSSAI?",
                content: (
                  <>
                    <p>Yes. People can contact FSSAI through:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-green-600">
                      <li>Telephone</li>
                      <li>Email</li>
                      <li>Online grievance portals</li>
                    </ul>
                  </>
                ),
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-green-100 shadow-sm transition-all duration-300 hover:border-green-200 hover:shadow-md hover:bg-gradient-to-r hover:from-green-50 hover:to-orange-50 open:border-green-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-gray-800 transition-colors group-open:bg-green-50">
                  {item.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-xl leading-none text-green-600 transition-all duration-300 group-open:rotate-45 group-open:bg-green-600 group-open:text-white">
                    +
                  </span>
                </summary>

                <div className="border-t border-green-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-gray-700">
                  {item.content}
                </div>
              </details>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}