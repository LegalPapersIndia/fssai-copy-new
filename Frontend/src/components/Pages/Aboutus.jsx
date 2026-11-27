// import { FaUsers, FaCertificate, FaBuilding, FaChalkboardTeacher, FaPhoneAlt, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
// import { Link } from "react-router-dom";

// export default function AboutUsPage() {
//   return (
//     <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-white py-10 md:py-14">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        
//         {/* Header */}
//         <div className="text-center mb-10 md:mb-12">
//           <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
//             About EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED
//           </h1>
//           <span className="mx-auto mb-5 block h-1 w-16 rounded-full bg-gradient-to-r from-green-500 to-orange-500"></span>
//           <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto">
//             Your trusted private consultancy partner for Food Registration compliance, business certifications, 
//             company incorporation, and professional training programs across India.
//           </p>
//         </div>

//         {/* Introduction Section */}
//         <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6 md:p-12 mb-12 md:mb-16">
//           <div className="max-w-3xl mx-auto text-center">
//             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
//               Empowering Indian Businesses with Compliance & Growth
//             </h2>
//             <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-6">
//               EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED is a dedicated private consultancy firm committed to simplifying regulatory compliance 
//               and helping businesses thrive. We specialize in <strong> Food Registration & Renewal</strong>, 
//               various business certifications, company incorporation, and skill-building training programs 
//               delivered through webinars and classroom sessions.
//             </p>
//             <p className="text-base md:text-lg text-gray-600 leading-relaxed">
//               Whether you're a food business owner, startup entrepreneur, or an established company looking 
//               to expand, our expert team provides end-to-end support — from documentation and application 
//               filing to compliance guidance and professional development.
//             </p>
//           </div>
//         </div>

//         {/* Our Services Grid */}
//         <div className="mb-12 md:mb-16">
//           <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 md:mb-10">
//             What We Offer
//           </h2>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            
//             {/* FSSAI Services */}
//             <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-green-100 text-center">
//               <div className="flex items-center justify-center w-14 h-14 bg-green-100 text-green-600 rounded-xl ring-1 ring-green-200 mb-5 mx-auto">
//                 <FaUsers size={26} />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Registration Compliance</h3>
//               <p className="text-gray-600 text-sm md:text-base leading-relaxed">
//                 Basic Registration, State License, Central License, Renewal, Modification, 
//                 and full food safety compliance support for restaurants, manufacturers, traders, and more.
//               </p>
//             </div>

//             {/* Certifications */}
//             <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-emerald-100 text-center">
//               <div className="flex items-center justify-center w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl ring-1 ring-emerald-200 mb-5 mx-auto">
//                 <FaCertificate size={26} />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Certifications</h3>
//               <p className="text-gray-600 text-sm md:text-base leading-relaxed">
//                 Expert assistance with ISO, HACCP, GMP, and other industry-specific certifications 
//                 to help your business meet national and international standards.
//               </p>
//             </div>

//             {/* Company Incorporation */}
//             <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-teal-100 text-center">
//               <div className="flex items-center justify-center w-14 h-14 bg-teal-100 text-teal-600 rounded-xl ring-1 ring-teal-200 mb-5 mx-auto">
//                 <FaBuilding size={26} />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Company Incorporation</h3>
//               <p className="text-gray-600 text-sm md:text-base leading-relaxed">
//                 Hassle-free Private Limited, LLP, OPC, and other business entity registrations 
//                 with complete documentation and legal support.
//               </p>
//             </div>

//             {/* Training Programs */}
//             <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-orange-100 text-center">
//               <div className="flex items-center justify-center w-14 h-14 bg-orange-100 text-orange-600 rounded-xl ring-1 ring-orange-200 mb-5 mx-auto">
//                 <FaChalkboardTeacher size={26} />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Training & Webinars</h3>
//               <p className="text-gray-600 text-sm md:text-base leading-relaxed">
//                 Practical Import-Export training, food safety awareness, compliance workshops, 
//                 and skill development programs — available online (live webinars) and offline.
//               </p>
//             </div>

//           </div>
//         </div>

//         {/* Why Choose Us */}
//         <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl p-8 md:p-12 mb-12 md:mb-16">
//           <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
//             <div>
//               <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Businesses Trust EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED</h2>
//               <ul className="space-y-5 text-base md:text-lg">
//                 <li className="flex gap-4">
//                   <FaCheckCircle className="mt-1 shrink-0 text-xl text-white" aria-hidden="true" />
//                   <div>
//                     <strong>Expert Guidance:</strong> Experienced consultants who understand real-world business challenges.
//                   </div>
//                 </li>
//                 <li className="flex gap-4">
//                   <FaCheckCircle className="mt-1 shrink-0 text-xl text-white" aria-hidden="true" />
//                   <div>
//                     <strong>End-to-End Support:</strong> From application filing to final approval and ongoing compliance.
//                   </div>
//                 </li>
//                 <li className="flex gap-4">
//                   <FaCheckCircle className="mt-1 shrink-0 text-xl text-white" aria-hidden="true" />
//                   <div>
//                     <strong>Flexible Learning:</strong> Training through live webinars, recorded sessions, and classroom programs.
//                   </div>
//                 </li>
//                 <li className="flex gap-4">
//                   <FaCheckCircle className="mt-1 shrink-0 text-xl text-white" aria-hidden="true" />
//                   <div>
//                     <strong>Pan-India Service:</strong> Supporting food businesses and entrepreneurs across the country.
//                   </div>
//                 </li>
//               </ul>
//             </div>
            
//             <div className="bg-white/10 ring-1 ring-white/10 rounded-2xl p-6 md:p-8 text-center">
//               <p className="italic text-lg md:text-xl leading-relaxed text-white/95">
//                 "At EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED, we don't just help you get licensed or certified — we empower your business to grow confidently in a regulated environment."
//               </p>
//               <p className="mt-5 text-emerald-200 font-medium">— Team EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED</p>
//             </div>
//           </div>
//         </div>

//         {/* Office & Contact Teaser */}
//         <div className="text-center mb-12">
//           <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">Get In Touch With Us</h2>
//           <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center max-w-xl mx-auto">
//             <div className="flex items-center gap-3 text-gray-700">
//               <FaPhoneAlt className="text-green-600" />
//               <span className="font-medium">+91 9211037448</span>
//             </div>
//             <div className="flex items-center gap-3 text-gray-700">
//               <FaEnvelope className="text-green-600" />
//               <span className="font-medium break-all">info@foodindia-registration.org</span>
//             </div>
//           </div>
//           <Link 
//             to="/contact"
//             className="mt-8 inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-lg shadow-sm shadow-green-600/30 transition-all duration-200 hover:-translate-y-0.5 text-base md:text-lg"
//           >
//             Visit Our Full Contact Page
//           </Link>
//         </div>

//         {/* Disclaimer */}
//         <div className="text-center text-sm text-gray-500 max-w-2xl mx-auto">
//           <p>
//             EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED is a <strong>private consultancy firm</strong> (operated under EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED / EASRISE Legalpapers Management). 
//             We provide professional assistance for regulatory compliance, certifications, incorporation, and training. 
//             All services are consultancy-based and not affiliated with any government department.
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// }



// src/components/Pages/Aboutus.jsx
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUsers,
  FaCertificate,
  FaBuilding,
  FaChalkboardTeacher,
  FaPhoneAlt,
  FaEnvelope,
  FaCheckCircle,
  FaClock,
  FaLaptop,
  FaMapMarkedAlt,
  FaShieldAlt,
  FaFileAlt,
  FaCreditCard,
  FaCloudUploadAlt,
  FaAward,
  FaQuoteLeft,
  FaInfoCircle,
  FaArrowRight,
  FaBullseye,
  FaHandshake,
} from "react-icons/fa";

const COMPANY = "EASRISE LEGALPAPERS MANAGEMENT PRIVATE LIMITED";

/* ---------- Scroll reveal (halka fade-up animation) ---------- */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6 motion-reduce:opacity-100 motion-reduce:translate-y-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Section heading ---------- */
function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-10 md:mb-12">
      <span className="inline-block rounded-full bg-green-100 px-4 py-1 text-xs font-bold uppercase tracking-widest text-green-700">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-2xl md:text-4xl font-extrabold tracking-tight text-gray-900">
        {title}
      </h2>
      <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-green-500 to-orange-500"></span>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-base md:text-lg text-gray-600">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ---------- Data ---------- */
const stats = [
  { icon: FaLaptop, value: "100%", label: "Online Process" },
  { icon: FaClock, value: "3–7", label: "Working Days Processing" },
  { icon: FaFileAlt, value: "4", label: "Easy Steps" },
  { icon: FaMapMarkedAlt, value: "Pan-India", label: "Service" },
];

const services = [
  {
    icon: FaUsers,
    title: "Registration Compliance",
    desc: "Full food safety compliance support for restaurants, manufacturers, traders, and more.",
    points: ["Basic Registration", "State License", "Central License", "Renewal & Modification"],
    border: "border-green-100 hover:border-green-300",
    bar: "from-green-500 to-green-600",
    iconBox: "bg-green-100 text-green-600 ring-green-200",
    dot: "text-green-600",
  },
  {
    icon: FaCertificate,
    title: "Certifications",
    desc: "Expert assistance to help your business meet national and international standards.",
    points: ["ISO Certification", "HACCP", "GMP", "Industry-specific certifications"],
    border: "border-emerald-100 hover:border-emerald-300",
    bar: "from-emerald-500 to-emerald-600",
    iconBox: "bg-emerald-100 text-emerald-600 ring-emerald-200",
    dot: "text-emerald-600",
  },
  {
    icon: FaBuilding,
    title: "Company Incorporation",
    desc: "Hassle-free business entity registrations with complete documentation and legal support.",
    points: ["Private Limited", "LLP", "OPC", "Other business entities"],
    border: "border-teal-100 hover:border-teal-300",
    bar: "from-teal-500 to-teal-600",
    iconBox: "bg-teal-100 text-teal-600 ring-teal-200",
    dot: "text-teal-600",
  },
  {
    icon: FaChalkboardTeacher,
    title: "Training & Webinars",
    desc: "Skill development programs, available online (live webinars) and offline.",
    points: ["Import-Export training", "Food safety awareness", "Compliance workshops", "Live & classroom sessions"],
    border: "border-orange-100 hover:border-orange-300",
    bar: "from-orange-400 to-orange-600",
    iconBox: "bg-orange-100 text-orange-600 ring-orange-200",
    dot: "text-orange-600",
  },
];

const steps = [
  { icon: FaFileAlt, title: "Fill Online Application", desc: "Share basic business and personal details through our simple online form." },
  { icon: FaCreditCard, title: "Make Secure Payment", desc: "Pay the registration fee securely via UPI, card, or net banking." },
  { icon: FaCloudUploadAlt, title: "Upload Documents", desc: "Upload PAN, Aadhaar, business proof, and other required documents." },
  { icon: FaAward, title: "Receive Certificate", desc: "Our experts process your application and deliver your certificate." },
];

const licences = [
  { name: "Basic Registration", range: "Turnover up to ₹12 Lakh", style: "from-emerald-600 to-teal-600", chip: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { name: "State License", range: "₹12 Lakh – ₹20 Crore", style: "from-amber-500 to-orange-600", chip: "bg-amber-50 text-amber-800 border-amber-200" },
  { name: "Central License", range: "Turnover above ₹20 Crore", style: "from-teal-600 to-cyan-700", chip: "bg-teal-50 text-teal-800 border-teal-200" },
];

const whyPoints = [
  { icon: FaHandshake, title: "Expert Guidance", text: "Experienced consultants who understand real-world business challenges." },
  { icon: FaShieldAlt, title: "End-to-End Support", text: "From application filing to final approval and ongoing compliance." },
  { icon: FaChalkboardTeacher, title: "Flexible Learning", text: "Training through live webinars, recorded sessions, and classroom programs." },
  { icon: FaMapMarkedAlt, title: "Pan-India Service", text: "Supporting food businesses and entrepreneurs across the country." },
];

export default function AboutUsPage() {
  return (
    <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-white">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-700 via-emerald-800 to-teal-900 text-white">
        {/* tricolor strip */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FF671F] via-white to-[#138808]"></div>

        {/* decoration */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl"></div>
        <div className="pointer-events-none absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-green-300/20 blur-3xl"></div>
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        ></div>

        <div className="relative container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:pt-20 md:pb-32 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold ring-1 ring-white/25 backdrop-blur-sm">
            <FaShieldAlt className="text-orange-300" aria-hidden="true" />
            Private Consultancy • Pan-India Service
          </span>

          <h1 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            About{" "}
            <span className="bg-gradient-to-r from-orange-300 to-yellow-200 bg-clip-text text-transparent">
              {COMPANY}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base md:text-lg text-white/90 leading-relaxed">
            Your trusted private consultancy partner for Food Registration compliance, business
            certifications, company incorporation, and professional training programs across India.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/#registration-form"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-orange-900/20 transition-all duration-200 hover:from-orange-600 hover:to-orange-700 hover:-translate-y-0.5"
            >
              Apply Now <FaArrowRight className="text-sm" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-7 py-3.5 font-semibold text-white ring-1 ring-white/30 backdrop-blur-sm transition-all duration-200 hover:bg-white/20 hover:-translate-y-0.5"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ================= STATS ================= */}
        <Reveal className="relative z-10 -mt-12 md:-mt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-green-100 bg-white p-4 sm:p-6 text-center shadow-lg shadow-green-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-green-100 to-orange-100 text-green-600">
                  <s.icon size={20} aria-hidden="true" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-green-700">{s.value}</p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-gray-600">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ================= WHO WE ARE ================= */}
        <section className="py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-10 items-stretch">
            <Reveal className="lg:col-span-3">
              <div className="h-full rounded-2xl border border-green-100 bg-white p-6 md:p-10 shadow-sm">
                <span className="inline-block rounded-full bg-green-100 px-4 py-1 text-xs font-bold uppercase tracking-widest text-green-700">
                  Who We Are
                </span>
                <h2 className="mt-4 text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900">
                  Empowering Indian Businesses with Compliance &amp; Growth
                </h2>
                <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-green-500 to-orange-500"></span>

                <p className="mt-6 text-base md:text-lg leading-relaxed text-gray-600">
                  <strong className="text-gray-800">{COMPANY}</strong> is a dedicated private
                  consultancy firm committed to simplifying regulatory compliance and helping
                  businesses thrive. We specialize in{" "}
                  <strong className="text-gray-800">Food Registration &amp; Renewal</strong>, various
                  business certifications, company incorporation, and skill-building training
                  programs delivered through webinars and classroom sessions.
                </p>
                <p className="mt-4 text-base md:text-lg leading-relaxed text-gray-600">
                  Whether you're a food business owner, startup entrepreneur, or an established
                  company looking to expand, our expert team provides end-to-end support — from
                  documentation and application filing to compliance guidance and professional
                  development.
                </p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-2" delay={120}>
              <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 md:p-8 text-white shadow-lg">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"></div>
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                    <FaBullseye size={22} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl md:text-2xl font-bold">Our Mission</h3>
                  <p className="mt-3 leading-relaxed text-white/90">
                    To simplify regulatory compliance and help every business grow with confidence,
                    backed by expert and end-to-end support.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm md:text-base">
                    {["Documentation support", "Application filing", "Compliance guidance", "Professional development"].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <FaCheckCircle className="shrink-0 text-emerald-200" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= WHAT WE OFFER ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <SectionHeading
              eyebrow="Our Services"
              title="What We Offer"
              subtitle="Everything your business needs to stay compliant, certified and growing — under one roof."
            />
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 90} className="h-full">
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${s.border}`}
                >
                  <div className={`h-1.5 bg-gradient-to-r ${s.bar}`}></div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 ${s.iconBox}`}
                    >
                      <s.icon size={26} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg md:text-xl font-bold text-gray-800">{s.title}</h3>
                    <p className="mt-2 text-sm md:text-base leading-relaxed text-gray-600">{s.desc}</p>

                    <ul className="mt-5 space-y-2 border-t border-gray-100 pt-5 text-sm text-gray-700">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <FaCheckCircle className={`mt-0.5 shrink-0 ${s.dot}`} aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= LICENCE TYPES ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <SectionHeading
              eyebrow="Food Licences"
              title="Licence For Every Business Size"
              subtitle="We help you choose and apply for the right licence based on your annual turnover."
            />
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {licences.map((l, i) => (
              <Reveal key={l.name} delay={i * 100}>
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className={`bg-gradient-to-r ${l.style} px-6 py-5 text-white`}>
                    <h3 className="text-xl font-bold">{l.name}</h3>
                  </div>
                  <div className="p-6">
                    <span className={`inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-semibold ${l.chip}`}>
                      {l.range}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= PROCESS ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="Simple 4-Step Process"
              subtitle="100% online – no office visit required."
            />
          </Reveal>

          <div className="relative">
            <div className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-0.5 bg-gradient-to-r from-orange-300 via-green-300 to-green-500 lg:block"></div>

            <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-orange-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative mx-auto mb-5 w-fit">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 via-orange-300 to-green-400 text-white shadow-md ring-4 ring-orange-100/60">
                        <s.icon size={30} aria-hidden="true" />
                      </div>
                      <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-orange-500 shadow ring-2 ring-orange-400">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{s.title}</h3>
                    <p className="mt-2 text-sm md:text-base leading-relaxed text-gray-600">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WHY TRUST US ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 sm:p-8 md:p-12 text-white shadow-xl">
              <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"></div>
              <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-orange-300/15 blur-3xl"></div>

              <div className="relative">
                <div className="mb-8 md:mb-10 text-center">
                  <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-widest ring-1 ring-white/25">
                    Why Choose Us
                  </span>
                  <h2 className="mt-4 text-2xl md:text-4xl font-extrabold tracking-tight">
                    Why Businesses Trust Us
                  </h2>
                  <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-orange-400 to-white"></span>
                </div>

                <div className="grid gap-8 lg:grid-cols-5 lg:gap-10 items-stretch">
                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
                    {whyPoints.map((w) => (
                      <div
                        key={w.title}
                        className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-sm transition-colors duration-300 hover:bg-white/15"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                          <w.icon size={20} aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                        <p className="mt-1.5 text-sm md:text-base leading-relaxed text-white/85">{w.text}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col justify-center rounded-2xl bg-white/10 p-6 md:p-8 ring-1 ring-white/15 backdrop-blur-sm lg:col-span-2">
                    <FaQuoteLeft className="text-3xl text-orange-300" aria-hidden="true" />
                    <p className="mt-4 text-lg md:text-xl italic leading-relaxed text-white/95">
                      At {COMPANY}, we don't just help you get licensed or certified — we empower
                      your business to grow confidently in a regulated environment.
                    </p>
                    <p className="mt-5 text-sm font-semibold text-emerald-200">— Team {COMPANY}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================= CONTACT CTA ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-green-100 bg-white shadow-lg">
              <div className="h-1.5 bg-gradient-to-r from-[#FF671F] via-white to-[#138808]"></div>
              <div className="p-6 sm:p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-gray-900">
                  Get In Touch With Us
                </h2>
                <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-green-500 to-orange-500"></span>
                <p className="mx-auto mt-5 max-w-2xl text-base md:text-lg text-gray-600">
                  Have a question about registration, renewal or compliance? Our team is happy to help.
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  <a
                    href="tel:+919211037448"
                    className="group flex flex-col items-center gap-3 rounded-2xl border border-green-100 bg-green-50/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-md"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600 ring-1 ring-green-200 transition-transform duration-300 group-hover:scale-110">
                      <FaPhoneAlt aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Call Us</span>
                    <span className="font-semibold text-gray-800">+91 9211037448</span>
                  </a>

                  <a
                    href="mailto:info@foodindia-registration.org"
                    className="group flex flex-col items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 ring-1 ring-emerald-200 transition-transform duration-300 group-hover:scale-110">
                      <FaEnvelope aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Email Us</span>
                    <span className="break-all font-semibold text-gray-800">info@foodindia-registration.org</span>
                  </a>

                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-teal-100 bg-teal-50/60 p-5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-600 ring-1 ring-teal-200">
                      <FaClock aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Support Hours</span>
                    <span className="font-semibold text-gray-800">Mon – Sat, 10 AM – 6 PM</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-8 py-3.5 font-semibold text-white shadow-sm shadow-green-600/30 transition-all duration-200 hover:bg-green-700 hover:-translate-y-0.5"
                  >
                    Visit Our Full Contact Page <FaArrowRight className="text-sm" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/#registration-form"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3.5 font-semibold text-white shadow-sm shadow-orange-600/30 transition-all duration-200 hover:from-orange-600 hover:to-orange-700 hover:-translate-y-0.5"
                  >
                    Apply Online
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================= DISCLAIMER ================= */}
        <section className="pb-14 md:pb-20">
          <Reveal>
            <div className="mx-auto flex max-w-3xl items-start gap-4 rounded-2xl border border-orange-100 bg-orange-50/60 p-5 md:p-6">
              <FaInfoCircle className="mt-1 shrink-0 text-xl text-orange-600" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-gray-600">
                <strong className="text-gray-800">{COMPANY}</strong> is a{" "}
                <strong className="text-gray-800">private consultancy firm</strong>. We provide
                professional assistance for regulatory compliance, certifications, incorporation,
                and training. All services are consultancy-based and not affiliated with any
                government department.
              </p>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}