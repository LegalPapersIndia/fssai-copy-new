import { FaInfoCircle } from 'react-icons/fa';

export default function InstructionsSidebar() {
  return (
    <aside className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden lg:sticky lg:top-20">
      <div className="bg-navy-50 border-b border-navy-100 px-6 py-5 md:px-8">
        <h2 className="text-xl md:text-2xl font-bold text-navy-900">
          Important Instructions
        </h2>
      </div>

      <div className="p-6 md:p-8">
        <ol className="steps-list space-y-5 text-sm text-slate-700 leading-relaxed">
          <li>
            <strong className="text-slate-900">Application Type :</strong> Select the type of application you are applying for — 
            <strong className="text-slate-900"> Registration</strong>, <strong className="text-slate-900">Modification</strong>, or <strong className="text-slate-900">Renewal</strong>.
          </li>

          <li>
            <strong className="text-slate-900">Name of Applicant/Company :</strong> Enter the full name of the individual / business / enterprise 
            exactly as it should appear on the Certificate.
          </li>

          <li>
            <strong className="text-slate-900">Email Id :</strong> Provide a correct and active email address of the applicant. 
            All important communications and updates will be sent here.
          </li>

          <li>
            <strong className="text-slate-900">Phone No :</strong> Enter the correct 10-digit mobile number of the applicant. 
            This number will be used for verification and updates.
          </li>

          <li>
            <strong className="text-slate-900">Nature Of Business :</strong> Choose the nature/type of your food business activity 
            from the given list (Manufacturer, Retailer, Hotel, Restaurant, etc.).
          </li>

          <li>
            <strong className="text-slate-900">Name of the Food Category :</strong> Select the most appropriate food category(ies) 
            under which your products/business falls (as per classification).
          </li>

          <li>
            <strong className="text-slate-900">Select Designation :</strong> Choose the correct constitution/type of your organization 
            (INDIVIDUAL, PROPRIETOR, PARTNER, PVT LTD/LLP/OPC, SOCIETY, OTHERS).
          </li>

          <li>
            <strong className="text-slate-900">Address of Business :</strong> Fill in the complete and accurate premises address where 
            the food business activity is carried out — this address will be printed on the Certificate.
          </li>

          <li>
            <strong className="text-slate-900">Number of Years :</strong> Select how many years you have been engaged in this particular 
            food business activities (helps determine eligibility & type of registration).
          </li>
        </ol>

        <div className="mt-8 flex gap-3 rounded-lg border border-orange-100 bg-orange-50 p-4 text-xs sm:text-sm text-orange-900">
          <FaInfoCircle className="mt-0.5 shrink-0 text-orange-600" />
          <div>
            <p>
              Note: This is a consultancy assisted form. 
              Ensure all information matches your official documents exactly to avoid rejection or delay.
            </p>
            <p className="mt-3">
              Double-check name, address, mobile & email before submission.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}