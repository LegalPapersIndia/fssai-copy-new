// src/components/Pages/FSSAIContactPage.jsx
import { FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';

export default function ContactPage() {
  return (
    <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-white py-10 md:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Contact Us
          </h1>
          <span className="mx-auto mb-5 block h-1 w-16 rounded-full bg-gradient-to-r from-green-500 to-orange-500"></span>
          <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
            We're here to help you with your Registration, Renewal, 
            or any Food Safety Compliance needs. Reach out to us anytime!
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Phone Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-green-100">
            <div className="flex items-center justify-center w-14 h-14 bg-green-100 text-green-600 rounded-xl ring-1 ring-green-200 mb-5 mx-auto">
              <FaPhoneAlt size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gray-800 text-center mb-2">
              Phone
            </h3>
            <p className="text-center text-gray-600 text-base md:text-lg font-semibold">
              +91 9211037448
            </p>
            <p className="text-center text-sm text-gray-500 mt-2">
              Available 10 AM – 6 PM (Monday to Saturday)
            </p>
          </div>

          {/* Email Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-green-100">
            <div className="flex items-center justify-center w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl ring-1 ring-emerald-200 mb-5 mx-auto">
              <FaEnvelope size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gray-800 text-center mb-2">
              Email
            </h3>
            <p className="text-center text-gray-600 text-base md:text-lg font-semibold break-all">
              info@foodindia-registration.org
            </p>
            <p className="text-center text-sm text-gray-500 mt-2">
              We usually reply within 24 hours
            </p>
          </div>

          {/* Support Hours Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-green-100 md:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-center w-14 h-14 bg-teal-100 text-teal-600 rounded-xl ring-1 ring-teal-200 mb-5 mx-auto">
              <FaClock size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gray-800 text-center mb-2">
              Support Hours
            </h3>
            <p className="text-center text-gray-600 text-base md:text-lg">
              Monday – Saturday: 10:00 AM – 6:00 PM
            </p>
            <p className="text-center text-gray-600 text-base md:text-lg mt-3">
              Sunday: Closed
            </p>
            <p className="text-center text-sm text-gray-500 mt-6">
              For urgent queries, feel free to call or email us.
            </p>
          </div>

        </div>

        {/* Additional Info */}
        <div className="mt-12 md:mt-14 text-center">
          <p className="text-gray-600 text-base md:text-lg mb-4 max-w-2xl mx-auto">
            Prefer to reach us instantly? Use the phone number or email above — 
            our team is ready to assist you with Basic Registration, State License, 
            Central License, Renewal, Modification, or any food business compliance queries.
          </p>
          
          <p className="text-sm text-gray-500">
            We are a private consultancy firm helping food businesses across India 
            with hassle-free Registration licensing and compliance services.
          </p>
        </div>

      </div>
    </div>
  );
}