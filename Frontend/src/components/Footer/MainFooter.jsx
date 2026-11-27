import { Link, useNavigate } from "react-router-dom";
import { FaArrowUp, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

import Logo from "../../Assest/Logo.png";
import azadi from "../../Assest/india.png";

export default function MainFooter() {
  const navigate = useNavigate();

  return (
    <footer className="bg-gradient-to-b from-[#0f244a] via-[#142e4f] to-[#0d1b3a] text-gray-300 border-t-4 border-orange-500 [border-image:linear-gradient(to_right,#f97316,#ffffff,#16a34a)_1] pt-12 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-screen-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Notice */}
          <div className="space-y-5">
            <h3 className="relative pb-3 text-sm font-bold uppercase tracking-wider text-orange-400 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-8 after:rounded-full after:bg-orange-500">
              Important Notice
            </h3>

            <p className="text-sm leading-relaxed">
              This is a{" "}
              <span className="font-semibold text-yellow-400">
                PRIVATE CONSULTANCY
              </span>{" "}
              portal owned by <b>EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED</b>. We provide professional assistance for{" "}
              <b>Food Registration</b>, application filling,
              document preparation and compliance support.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h3 className="relative pb-3 text-sm font-bold uppercase tracking-wider text-orange-400 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-8 after:rounded-full after:bg-orange-500">
              Quick Links
            </h3>

            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Apply Certificate", hash: "registration-form" },
                { name: "Certificate Renewal", hash: "registration-form" },
                { name: "Certificate Modification", hash: "registration-form" },
                { name: "Procedure", hash: "procedure" },
                { name: "TRAINING & WEBINAR", hash: "training" },
                { name: "Benefits", hash: "benefits" },
                { name: "FAQs", hash: "faq" },
              ].map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => {
                      navigate("/");
                      setTimeout(() => {
                        navigate(`/#${item.hash}`, { replace: true });
                      }, 100);
                    }}
                    className="hover:text-orange-400 transition-all duration-300 flex items-center gap-2.5 hover:translate-x-1 text-left w-full bg-transparent border-none cursor-pointer p-0"
                  >
                    <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-5">
            <h3 className="relative pb-3 text-sm font-bold uppercase tracking-wider text-orange-400 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-8 after:rounded-full after:bg-orange-500">
              Policies & Contact
            </h3>

            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Contact Us", path: "/contact" },
                { name: "Refund Policy", path: "/refund-policy" },
                { name: "Terms & Conditions", path: "/term-condition" },
                { name: "About Us", path: "/about" },
                { name: "Privacy Policy", path: "/privacy-policy" },
                { name: "Disclaimer", path: "/disclaimer" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="hover:text-orange-400 transition-all duration-300 flex items-center gap-2.5 hover:translate-x-1"
                  >
                    <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2.5 text-sm">
              <p className="flex items-center gap-3 break-all">
                <FaEnvelope className="shrink-0 text-orange-400 text-base" />
                info@foodindia-registration.org
              </p>

              <p className="flex items-center gap-3 break-all">
                <FaPhoneAlt className="shrink-0 text-orange-400 text-base" />
                +91-9211037448
              </p>
            </div>
          </div>

          {/* Trusted Logos */}
          <div className="space-y-5 flex flex-col items-center md:items-start">
            <h3 className="md:self-start relative pb-3 text-sm font-bold uppercase tracking-wider text-orange-400 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-8 after:rounded-full after:bg-orange-500">
              Trusted By
            </h3>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              {/* Azadi logo mein text white hai, isliye dark card */}
              <div className="rounded-xl bg-white p-3 shadow-sm">
                <img
                  src={azadi}
                  alt="Azadi Ka Amrit Mahotsav"
                  className="h-16 sm:h-20 w-auto object-contain"
                />
              </div>

              <div className="rounded-xl bg-white p-3 shadow-sm">
                <img
                  src={Logo}
                  alt="FSSAI Registration Portal"
                  className="h-16 sm:h-20 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="mt-12 pt-6 border-t border-gray-600/50 text-center text-xs sm:text-sm text-gray-300/80">
          <p>
            This is not a Government run website and the form is not the actual
            registration form, it is just to collect information from our
            clients so that our expert can easily understand their business or
            needs. By proceeding forward with this website you are aware that we
            are a private company managing this website and providing assistance
            based on the request from our customers and the fee collected on
            this website is a consultancy fee.
          </p>
        </div>

        {/* New Copyright Line - Added as requested */}
        <div className="mt-5 pt-5 border-t border-gray-600/30 text-center">
          <p className="text-xs text-gray-400">
            Copyright © 2026 EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED | All Rights Reserved | Website Design,
            Developed &amp; Google Promotion by{" "}
            <span className="text-gray-300 font-medium">EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED</span>.
          </p>
          <p className="mt-1 text-xs text-gray-400">GST Number - 09PVZPS0906L1ZA</p>
        </div>
      </div>
    </footer>
  );
}