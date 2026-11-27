// src/components/Pages/RefundPolicyPage.jsx
export default function RefundPolicyPage() {
  return (
    <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-white py-10 md:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">

        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Refund Policy
          </h1>
          <span className="mx-auto mb-5 block h-1 w-16 rounded-full bg-gradient-to-r from-green-500 to-orange-500"></span>
          <p className="text-sm md:text-base text-gray-700">
            Last Updated: March 07, 2026
          </p>
        </div>

        {/* Summary Banner */}
        <div className="bg-gradient-to-r from-green-100 to-emerald-100 border border-green-200 border-l-4 border-l-green-600 p-6 md:p-8 rounded-xl mb-10 text-gray-800">
          <p className="text-base md:text-lg font-bold text-gray-800 mb-2">
            Quick Summary
          </p>

          <p className="leading-relaxed mb-4">
            We offer a fair and transparent refund policy for our consultancy services related to 
            <strong> registration and food compliance services</strong>.
            Refunds are processed only if we are unable to deliver the committed service due to our fault.
          </p>

          <p className="leading-relaxed">
            Our grievance team aims to review refund requests and resolve them within 
            <strong> 7 working days</strong>.
          </p>
        </div>

        {/* Main Policy */}
        <div className="space-y-6 md:space-y-8">

          {/* Refund Commitment */}
          <section className="bg-white rounded-xl shadow-sm p-6 md:p-8 border border-gray-200">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
              Refund Commitment
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              You can easily reach us with your grievance. Our refund department will assess the matter and if it finds
              non-catering of services on our part, we will gladly refund your payment within 
              <strong> 7 working days</strong> from the date of refund request.
            </p>

            <p className="text-gray-700 leading-relaxed">
              We follow a <strong>money-back guarantee policy</strong> if we are unable to process your 
             registration or licensing service as committed by us.
            </p>
          </section>

          {/* Important Notes */}
          <section className="bg-white rounded-xl shadow-sm p-6 md:p-8 border border-gray-200">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5">
              Important Notes
            </h2>

            <ul className="space-y-4 text-gray-700">

              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600"></span>
                <span>
                  <strong>No refund shall be issued</strong> if you have already availed any complimentary
                  service or discount offer attached to the paid service.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600"></span>
                <span>
                  <strong>INR 300 administrative charges</strong> will be deducted if the application cannot
                  be processed due to non-submission of required documents, non-cooperation, or failure to
                  follow government guidelines.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600"></span>
                <span>
                  <strong>No refund</strong> shall be issued if the application has been processed as per 
                  government guidelines but the certificate issuance is delayed by 
                 authorities.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600"></span>
                <span>
                  Any <strong>government fee, challan, or statutory charges</strong> paid during the
                  processing of registration will be deducted from the refund amount.
                </span>
              </li>

            </ul>
          </section>

          {/* Refund Request */}
          <section className="bg-white rounded-xl shadow-sm p-6 md:p-8 border border-gray-200">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
              How to Request a Refund
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              If you believe you are eligible for a refund:
            </p>

            <ol className="list-decimal pl-6 space-y-3 text-gray-700 marker:font-semibold marker:text-green-600">
              <li>
                Contact us via email at <strong>info@foodindia-registration.org</strong> or call 
                <strong> +91-9211037448</strong>.
              </li>

              <li>
                Provide your order/reference number, payment date, and the reason for the refund request.
              </li>

              <li>
                Our team will review your request within <strong>2–3 working days</strong>.
              </li>

              <li>
                If approved, the refund will be processed to your original payment method within 
                <strong> 7 working days</strong>.
              </li>
            </ol>
          </section>

          {/* Final Note */}
          <section className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 md:p-8 text-center border border-green-200">
            <p className="text-base md:text-lg text-gray-800 font-medium">
              We value your trust and are committed to providing transparent and reliable 
              consultancy services for registration and compliance.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}