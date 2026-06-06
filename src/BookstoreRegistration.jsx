import { useState } from "react";

/* ─── SVG Tab Icons ─── */
const IconPerson = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);
const IconStudent = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
  </svg>
);
const IconStore = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72l1.189-1.19A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72M6.75 18h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .414.336.75.75.75z" />
  </svg>
);

const TABS = [
  { key: "general", label: "บุคคลทั่วไป", Icon: IconPerson },
  { key: "student", label: "นักเรียน / นักศึกษา", Icon: IconStudent },
  { key: "business", label: "ร้านค้า", Icon: IconStore },
];



const inputBase =
  "bg-[#F7F3EE] border border-[#DDD5C8] rounded-lg px-3 py-[7px] text-sm font-sans " +
  "focus:border-[#8B7355] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8B7355]/20 " +
  "w-full transition-all duration-200 placeholder:text-[#B5AA98]";

const labelBase = "block text-xs font-medium text-[#6B5D4D] mb-1 font-sans tracking-wide";

/* ─── Tiny file upload ─── */
function FileUpload({ id, label, accept, fileName, onChange }) {
  return (
    <div>
      <label className={labelBase}>{label}</label>
      <label
        htmlFor={id}
        className="flex items-center gap-2 cursor-pointer border border-dashed border-[#DDD5C8] rounded-lg px-3 py-[7px] bg-[#F7F3EE] hover:border-[#8B7355] hover:bg-white transition-all duration-200 group"
      >
        <span className="shrink-0 w-6 h-6 rounded-full bg-[#EDE5D8] text-[#8B7355] inline-flex items-center justify-center group-hover:bg-[#8B7355] group-hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5m0 0l5 5m-5-5v12" />
          </svg>
        </span>
        <span className="text-xs font-sans text-[#8B7355] truncate">
          {fileName || "เลือกไฟล์…"}
        </span>
        <input id={id} type="file" accept={accept} className="sr-only" onChange={onChange} />
      </label>
    </div>
  );
}

/* ─── Main Component ─── */
function BookstoreRegistration() {
  const [activeTab, setActiveTab] = useState("general");
  const [formData, setFormData] = useState({});
  const [fileNames, setFileNames] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (e) => {
    const { name, value } = e.target;
    if (name === "national_id" || name === "juristic_id") {
      setFormData((p) => ({ ...p, [name]: value.replace(/\D/g, '').slice(0, 13) }));
      return;
    }
    if (name === "phone") {
      setFormData((p) => ({ ...p, [name]: value.replace(/\D/g, '').slice(0, 10) }));
      return;
    }
    if (name === "first_name" || name === "last_name" || name === "business_owner_name") {
      setFormData((p) => ({ ...p, [name]: value.replace(/\d/g, '') }));
      return;
    }
    setFormData((p) => ({ ...p, [name]: value }));
  };
  const setFile = (field) => (e) => {
    const f = e.target.files?.[0];
    if (f) {
      setFileNames((p) => ({ ...p, [field]: f.name }));
      setFormData((p) => ({ ...p, [field]: f }));
    }
  };
  const switchTab = (k) => {
    setActiveTab(k);
    setFormData({});
    setFileNames({});
    setSubmitted(false);
  };
  const submit = (e) => {
    e.preventDefault();
    console.log("Submitted:", { tab: activeTab, ...formData });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inp = (name, label, ph, type = "text", extraProps = {}) => (
    <div>
      <label htmlFor={name} className={labelBase}>{label}</label>
      <input id={name} name={name} type={type} placeholder={ph} value={formData[name] || ""} onChange={set} className={inputBase} required {...extraProps} />
    </div>
  );



  /* ─── Tab content (compact) ─── */
  const fields = {
    general: (
      <>
        <div className="grid grid-cols-2 gap-3">
          {inp("first_name", "ชื่อ", "First name")}
          {inp("last_name", "นามสกุล", "Last name")}
        </div>
        {inp("national_id", "เลขบัตรประชาชน", "X-XXXX-XXXXX-XX-X", "text", { maxLength: 13, minLength: 13, pattern: "\\d{13}", title: "กรุณากรอกเลขบัตรประชาชน 13 หลัก" })}
        <div className="grid grid-cols-2 gap-2">
          {inp("email", "อีเมล", "example@email.com", "email")}
          {inp("phone", "โทรศัพท์", "0XX-XXX-XXXX", "tel", { maxLength: 10, minLength: 9, pattern: "\\d{9,10}", title: "กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก" })}
        </div>
        {inp("birthdate", "วันเกิด", "", "date")}
      </>
    ),
    student: (
      <>
        <div className="grid grid-cols-2 gap-3">
          {inp("first_name", "ชื่อ", "First name")}
          {inp("last_name", "นามสกุล", "Last name")}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {inp("school_name", "สถานศึกษา", "School / University")}
          {inp("student_id", "รหัสนักศึกษา", "Student ID")}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <FileUpload id="student_card_image" label="รูปบัตรนักศึกษา" accept="image/*" fileName={fileNames.student_card_image} onChange={setFile("student_card_image")} />
          {inp("card_expiry_date", "วันหมดอายุบัตร", "", "date")}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {inp("email", "อีเมล", "example@email.com", "email")}
          {inp("phone", "โทรศัพท์", "0XX-XXX-XXXX", "tel", { maxLength: 10, minLength: 9, pattern: "\\d{9,10}", title: "กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก" })}
        </div>
        {inp("birthdate", "วันเกิด", "", "date")}
      </>
    ),
    business: (
      <>
        {inp("business_owner_name", "ชื่อเจ้าของกิจการ", "Business owner name")}
        <div className="grid grid-cols-2 gap-2">
          {inp("business_name", "ชื่อร้านค้า / กิจการ", "Business name")}
          {inp("juristic_id", "เลขนิติบุคคล", "Juristic person ID", "text", { maxLength: 13, minLength: 13, pattern: "\\d{13}", title: "กรุณากรอกเลขนิติบุคคล 13 หลัก" })}
        </div>
        <FileUpload id="juristic_document" label="เอกสารนิติบุคคล (PDF / รูปภาพ)" accept=".pdf,image/*" fileName={fileNames.juristic_document} onChange={setFile("juristic_document")} />
        <div className="grid grid-cols-2 gap-2">
          {inp("email", "อีเมล", "example@email.com", "email")}
          {inp("phone", "โทรศัพท์", "0XX-XXX-XXXX", "tel", { maxLength: 10, minLength: 9, pattern: "\\d{9,10}", title: "กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก" })}
        </div>
      </>
    ),
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-[#1C1610]">

      {/* ──── Left: Image Panel ──── */}
      <div className="hidden lg:flex lg:w-[48%] relative">
        {/* Background image */}
        <img src="/bookstore.png" alt="Bookstore" className="absolute inset-0 w-full h-full object-cover" />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1610] via-[#1C1610]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1C1610]/40" />

        {/* Content on image */}
        <div className="relative z-10 flex flex-col justify-end p-10 pb-12">
          {/* Decorative line */}
          <div className="w-12 h-[2px] bg-gradient-to-r from-[#C9A96E] to-transparent mb-5 animate-float" />

          <h2 className="font-serif text-4xl text-[#F5EDE0] leading-tight mb-3 drop-shadow-lg">
            เปิดโลกการอ่าน<br />
            <span className="text-[#C9A96E] italic">ไปด้วยกัน</span>
          </h2>
          <p className="text-sm text-[#B8A88E] font-sans max-w-xs leading-relaxed">
            มาเป็นส่วนหนึ่งของชุมชนนักอ่าน รับส่วนลด สิทธิ์จองหนังสือก่อนใคร และร่วมกิจกรรมพิเศษตลอดปี
          </p>

          
        </div>
      </div>

      {/* ──── Right: Form Panel ──── */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-[#FAF6F0] via-[#F5EDE0] to-[#EDE5D8] relative">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#C9A96E]/5 -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-[#8B7355]/5 translate-y-1/3 -translate-x-1/3" />

        <div className="relative z-10 w-full max-w-2xl px-6 py-6 lg:px-12">
          {/* Header */}
          <div className="mb-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2C2416] to-[#4A3C2A] flex items-center justify-center shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#C9A96E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <div>
                <h1 className="font-serif text-xl font-semibold text-[#2C2416] leading-none">
                  สมัครสมาชิก
                </h1>
                <p className="text-[11px] text-[#8B7355] font-sans mt-0.5">กรอกข้อมูลเพื่อรับสิทธิพิเศษ</p>
              </div>
            </div>
          </div>

          {/* Card */}
          <div className="bg-white/80 backdrop-blur-sm border border-[#DDD5C8] rounded-2xl p-7 shadow-[0_4px_24px_rgba(139,115,85,0.08)]">
            {/* Tabs */}
            <nav className="flex gap-1 mb-4 bg-[#F0EAE0] rounded-xl p-1" role="tablist">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.key}
                  onClick={() => switchTab(tab.key)}
                  className={
                    "flex-1 py-2 rounded-lg text-[11px] font-sans transition-all duration-300 cursor-pointer leading-tight flex flex-col items-center gap-1 " +
                    (activeTab === tab.key
                      ? "bg-white text-[#2C2416] font-medium shadow-sm"
                      : "text-[#8B7355] hover:text-[#5C4F3C]")
                  }
                >
                  <tab.Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#DDD5C8] to-transparent mb-4" />

            {/* Form */}
            <form onSubmit={submit} className="space-y-3">
              {fields[activeTab]}

              {/* Submit */}
              <div className="pt-1">
                <button
                  type="submit"
                  className={
                    "w-full py-2.5 rounded-xl font-serif text-sm tracking-wide transition-all duration-300 cursor-pointer shadow-md " +
                    (submitted
                      ? "bg-gradient-to-r from-[#5C7A53] to-[#4A6741] text-white shadow-[#4A6741]/20"
                      : "bg-gradient-to-r from-[#2C2416] to-[#4A3C2A] text-[#E8DFD0] hover:from-[#3D3220] hover:to-[#5A4D3A] hover:shadow-lg hover:shadow-[#2C2416]/15 active:scale-[0.98]")
                  }
                >
                  {submitted ? (
                    <span className="inline-flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      ส่งข้อมูลเรียบร้อย
                    </span>
                  ) : "สมัครสมาชิก"}
                </button>
              </div>
            </form>
          </div>

          {/* Footer */}
          <p className="text-center text-[10px] text-[#A89F91] mt-3 font-sans">
            ข้อมูลของท่านจะถูกเก็บรักษาเป็นความลับตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล
          </p>
        </div>
      </div>
    </div>
  );
}

export default BookstoreRegistration;
