import { FaUsers, FaCertificate, FaBuilding, FaChalkboardTeacher, FaPhoneAlt, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import { Link } from "react-router-dom";

export default function AboutUsPage() {
  return (
    <div className="py-10 md:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight mb-4">
            About EASQUES
          </h1>
          <span className="mx-auto mb-5 block h-1 w-16 rounded-full bg-orange-500"></span>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto">
            Your trusted private consultancy partner for Food Registration compliance, business certifications, 
            company incorporation, and professional training programs across India.
          </p>
        </div>

        {/* Introduction Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-12 mb-12 md:mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-5">
              Empowering Indian Businesses with Compliance & Growth
            </h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-6">
              EASQUES is a dedicated private consultancy firm committed to simplifying regulatory compliance 
              and helping businesses thrive. We specialize in <strong> Food Registration & Renewal</strong>, 
              various business certifications, company incorporation, and skill-building training programs 
              delivered through webinars and classroom sessions.
            </p>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
              Whether you're a food business owner, startup entrepreneur, or an established company looking 
              to expand, our expert team provides end-to-end support — from documentation and application 
              filing to compliance guidance and professional development.
            </p>
          </div>
        </div>

        {/* Our Services Grid */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-navy-900 mb-8 md:mb-10">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            
            {/* FSSAI Services */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 text-center">
              <div className="flex items-center justify-center w-14 h-14 bg-navy-50 text-navy-700 rounded-xl ring-1 ring-navy-100 mb-5 mx-auto">
                <FaUsers size={26} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-navy-900 mb-3">Registration Compliance</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Basic Registration, State License, Central License, Renewal, Modification, 
                and full food safety compliance support for restaurants, manufacturers, traders, and more.
              </p>
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 text-center">
              <div className="flex items-center justify-center w-14 h-14 bg-navy-50 text-navy-700 rounded-xl ring-1 ring-navy-100 mb-5 mx-auto">
                <FaCertificate size={26} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-navy-900 mb-3">Certifications</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Expert assistance with ISO, HACCP, GMP, and other industry-specific certifications 
                to help your business meet national and international standards.
              </p>
            </div>

            {/* Company Incorporation */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 text-center">
              <div className="flex items-center justify-center w-14 h-14 bg-navy-50 text-navy-700 rounded-xl ring-1 ring-navy-100 mb-5 mx-auto">
                <FaBuilding size={26} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-navy-900 mb-3">Company Incorporation</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Hassle-free Private Limited, LLP, OPC, and other business entity registrations 
                with complete documentation and legal support.
              </p>
            </div>

            {/* Training Programs */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 text-center">
              <div className="flex items-center justify-center w-14 h-14 bg-navy-50 text-navy-700 rounded-xl ring-1 ring-navy-100 mb-5 mx-auto">
                <FaChalkboardTeacher size={26} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-navy-900 mb-3">Training & Webinars</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Practical Import-Export training, food safety awareness, compliance workshops, 
                and skill development programs — available online (live webinars) and offline.
              </p>
            </div>

          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-navy-900 text-white rounded-2xl p-8 md:p-12 mb-12 md:mb-16">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Businesses Trust EASQUES</h2>
              <ul className="space-y-5 text-base md:text-lg">
                <li className="flex gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-xl text-orange-400" aria-hidden="true" />
                  <div>
                    <strong>Expert Guidance:</strong> Experienced consultants who understand real-world business challenges.
                  </div>
                </li>
                <li className="flex gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-xl text-orange-400" aria-hidden="true" />
                  <div>
                    <strong>End-to-End Support:</strong> From application filing to final approval and ongoing compliance.
                  </div>
                </li>
                <li className="flex gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-xl text-orange-400" aria-hidden="true" />
                  <div>
                    <strong>Flexible Learning:</strong> Training through live webinars, recorded sessions, and classroom programs.
                  </div>
                </li>
                <li className="flex gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-xl text-orange-400" aria-hidden="true" />
                  <div>
                    <strong>Pan-India Service:</strong> Supporting food businesses and entrepreneurs across the country.
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-6 md:p-8 text-center">
              <p className="italic text-lg md:text-xl leading-relaxed text-slate-100">
                "At EASQUES, we don't just help you get licensed or certified — we empower your business to grow confidently in a regulated environment."
              </p>
              <p className="mt-5 text-orange-300 font-medium">— Team EASQUES</p>
            </div>
          </div>
        </div>

        {/* Office & Contact Teaser */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-5">Get In Touch With Us</h2>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center max-w-xl mx-auto">
            <div className="flex items-center gap-3 text-slate-700">
              <FaPhoneAlt className="text-orange-600" />
              <span className="font-medium">+91 9211037448</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <FaEnvelope className="text-orange-600" />
              <span className="font-medium break-all">info@foodindia-registration.org</span>
            </div>
          </div>
          <Link 
            to="/contact"
            className="mt-8 inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3.5 rounded-lg shadow-sm shadow-orange-600/30 transition-all duration-200 hover:-translate-y-0.5 text-base md:text-lg"
          >
            Visit Our Full Contact Page
          </Link>
        </div>

        {/* Disclaimer */}
        <div className="text-center text-sm text-slate-500 max-w-2xl mx-auto">
          <p>
            EASQUES is a <strong>private consultancy firm</strong> (operated under EASQUES / EASRISE Legalpapers Management). 
            We provide professional assistance for regulatory compliance, certifications, incorporation, and training. 
            All services are consultancy-based and not affiliated with any government department.
          </p>
        </div>

      </div>
    </div>
  );
}