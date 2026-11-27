// src/components/Pages/FSSAIDisclaimerPage.jsx

export default function FSSAIDisclaimerPage() {
  return (
    <div>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 max-w-5xl">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">

          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-900 text-white py-8 md:py-10 px-6 md:px-10 text-center">
            <span className="mx-auto mb-4 block h-1 w-12 rounded-full bg-orange-500"></span>
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              Disclaimer Policy
            </h1>
            <p className="text-base md:text-lg text-white/90">
              Important Information Regarding Our Consultancy Services
            </p>
          </div>

          {/* Content */}
          <div className="p-6 md:p-10 lg:p-12 text-gray-700 leading-relaxed">

            {/* Consultancy Notice */}
            <p className="text-base md:text-lg mb-6">
              <strong className="text-green-600">
                The fees charged on this website are purely consultancy fees
                for professional assistance and guidance related to Food
                Registration and Compliance.
              </strong>
            </p>

            {/* Main Legal Notice */}
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg mb-8">
              <p className="font-semibold text-emerald-900 text-base md:text-lg">
                This website is a privately owned Website and is not affiliated
                with the Food Safety and Standards Authority of India
                or any Government department.
              </p>
            </div>

            <div className="space-y-6">

              <p>
                This website is owned and operated by a private consultancy
                firm providing professional services related to food business
                licensing and regulatory compliance. We do not represent or
                claim any official association with the Food Safety and
                Standards Authority of India or any Government
                authority.
              </p>

              <p>
                This is <strong>not an official Government website</strong>.
                The forms available on this portal are designed only to collect
                basic information from individuals or businesses interested in
                Food Registration and Compliance services so that our consultants can provide
                appropriate guidance and assistance.
              </p>

              <p>
                Our consultancy services include assistance with the following
                Food Registration-related services:
              </p>

              <ul className="list-disc pl-6 space-y-2 marker:text-green-600">
                <li>Basic Registration</li>
                <li>State License</li>
                <li>Central License</li>
                <li>License Renewal</li>
                <li>Modification / Amendment</li>
                <li>Food Business Compliance Guidance</li>
                <li>Application filing and documentation support</li>
              </ul>

              <div className="pt-6 border-t border-gray-200">
                <p className="text-sm md:text-base text-gray-600">
                  All payments made through this portal are strictly for
                  consultancy and professional assistance services. These
                  charges do not include official Government fees, which may
                  need to be paid separately on the official portal if
                  applicable.
                </p>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}