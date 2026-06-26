import React from "react";
import img from "./home.jpeg";
import mri from "./mri.jpeg";
export default function Hero() {
  return (
    <section className="w-[80vw] mx-auto px-4 mt-16 md:mt-24 flex flex-col ">
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left">
  <div className="lg:col-span-7 flex flex-col gap-6">
    <div className="inline-flex items-center gap-2 bg-white/60 dark:bg-zinc-900/40 border border-white/40 dark:border-zinc-800/50 backdrop-blur-sm px-4 py-1.5 rounded-full w-max text-xs font-medium tracking-wide">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-emerald-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
      <span className="opacity-80">World-class care, close to home</span>
    </div>
   <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
      Healthcare that
      <span className="text-emerald-600">feels human.</span>{" "}
    </h1>
    <p className="text-base sm:text-lg opacity-70 max-w-xl leading-relaxed"> Connect with the best specialists, book in seconds, and access your full health record — all from one calm, modern hospital experience. </p>
    <div className="flex flex-wrap items-center gap-4 mt-2">
      <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm px-6 py-3 rounded-full shadow-sm flex items-center gap-2 transition-all transform active:scale-95 group">
 Book Appointment
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 transition-transform group-hover:translate-x-1">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>
      </button>
      <button className="bg-white/50 dark:bg-zinc-900/30 hover:bg-white/80 dark:hover:bg-zinc-800 border border-gray-200/60 dark:border-zinc-800 text-sm font-medium px-6 py-3 rounded-full transition-all"> Talk to a doctor </button>
    </div>
  </div>
 <div className="lg:col-span-5 relative w-full h-64 sm:h-80 lg:h-87.5 mt-6 lg:mt-0 flex items-center justify-center">
    <div className="absolute right-2 sm:right-4 top-2 sm:top-4 w-[60%] sm:w-[65%] aspect-4/3 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-4 border-white/40 dark:border-zinc-900/40 rotate-2 z-10 hover:scale-[1.02] transition-transform duration-300">
      <img src={img} alt="Medical Professional" className="w-full h-full object-cover" />
    </div>
    <div className="absolute left-2 sm:left-4 bottom-2 sm:bottom-4 w-[60%] sm:w-[65%] aspect-4/3 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-zinc-900 -rotate-3 z-20 hover:scale-[1.02] transition-transform duration-300">
      <img src={img} alt="Medical Professional" className="w-full h-full object-cover" />
    </div>
  </div>
</div>
      {/* ABOUT PAGE */}
     <div style={{ backgroundColor: "var(--bg-main)" }} className="w-full border-t border-gray-200/50 dark:border-zinc-800/60 mt-24 pt-16 mb-16 text-center mx-auto flex flex-col gap-4">
  <span className="text-xs uppercase font-bold tracking-widest text-emerald-600"> About the hospital{" "}</span>
  <h2 className="text-3xl font-bold tracking-tight"> Calm, modern care — built around you.</h2>
  <p className="text-sm sm:text-base opacity-70 leading-relaxed"> Founded in 2008, NexHMS Medical brings together $850+$ specialists, campus, and the technology to make every visit feel effortless. We believe healthcare should be a conversation, not a queue.{" "}</p>
<div className="w-full px-4 sm:px-6 lg:px-8 mb-24">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
 <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-white/40 dark:border-zinc-800/50 rounded-2xl p-6 flex flex-col items-start text-left shadow-sm hover:shadow-md transition-all duration-300" >
        <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/45 flex items-center justify-center text-emerald-600 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
        </div>
        <span className="text-[10px] font-bold tracking-widest text-gray-400 dark:text-zinc-500 uppercase mb-2"> Our Mission</span>
        <p className="text-xs font-normal leading-relaxed opacity-80" style={{ color: "var(--text-main)" }}> To make world-class, evidence-based care accessible to every family — without complexity, without confusion, and without compromise on warmth.{" "} </p>
      </div>
      <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-white/40 dark:border-zinc-800/50 rounded-2xl p-6 flex flex-col items-start text-left shadow-sm hover:shadow-md transition-all duration-300" >
        <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/45 flex items-center justify-center text-emerald-600 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          </svg>
        </div>
        <span className="text-[10px] font-bold tracking-widest text-gray-400 dark:text-zinc-500 uppercase mb-2"> Our Vision </span>
        <p className="text-xs font-normal leading-relaxed opacity-80" style={{ color: "var(--text-main)" }}> A future where one digital record follows you from your first vaccine to your last check-up — across every clinician, in every city, on every device. </p>
      </div>
      <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-white/40 dark:border-zinc-800/50 rounded-2xl p-6 flex flex-col items-start text-left shadow-sm hover:shadow-md transition-all duration-300" >
        <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/45 flex items-center justify-center text-emerald-600 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39 0.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
          </svg>
        </div>
        <span className="text-[10px] font-bold tracking-widest text-gray-400 dark:text-zinc-500 uppercase mb-2"> What We Live By </span>
        <p className="text-xs font-normal leading-relaxed opacity-80" style={{ color: "var(--text-main)" }}> Patient-first decisions, second opinions on every major case, and protocols that travel beyond our walls straight into the community. </p>
      </div>
      <div className="md:col-span-3 h-auto min-h-[40vh] w-full flex flex-col sm:flex-row gap-4">
        <div className="w-full sm:w-1/2 h-56 sm:h-auto">
          <img src={mri} className="w-full h-full object-cover rounded-3xl" alt="Medical room" />
        </div>
        <div style={{ backgroundColor: "var(--bg-about)" }} className="w-full sm:w-1/2 rounded-3xl p-6 sm:p-8 flex flex-col justify-start text-white">
          <div className="flex items-center gap-3 mb-6">
            <img src={img} className="w-12 h-12 rounded-full object-cover border border-white/20" alt="Dr. Aanya Iyer" />
            <div className="justify-start">
              <h4 className="font-semibold text-lg text-white leading-tight">Dr. Aanya Iyer</h4>
              <p className="text-sm text-gray-400">Founder & Chief Medical Officer</p>
            </div>
          </div>
          <p className="text-gray-300 leading-relaxed font-light"> "We started NexHMS because too many of our own family members had been failed by the system. Our promise: every person who walks in is treated like the most important patient of the day — because to someone, they always are." </p>
        </div>
      </div>
    </div>
  </div>
</div>
      {/* WHY PAGE */}
   <div className="pb-20">
  <div className="pb-10 px-4 md:px-0 md:pl-[2vw] flex justify-start">
    <h1 className="font-mono">WHAT WE ARE BUILD ON</h1>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
    <div className="rounded-4xl p-6 min-h-45 lg:h-[20vh] flex flex-col justify-center" style={{ backgroundColor: "var(--bg-nav)" }}>
      <h2 className="text-xl font-bold mb-3">Clinical excellence</h2>
      <p className="text-sm leading-6">850+ specialists, 40+ departments, daily multidisciplinary boards. Outcomes you can read on every dashboard.</p>
    </div>
    <div className="rounded-4xl p-6 min-h-45 lg:h-[20vh] flex flex-col justify-center" style={{ backgroundColor: "var(--bg-nav)" }}>
      <h2 className="text-xl font-bold mb-3">Patient warmth</h2>
      <p className="text-sm leading-6">Single point of contact, 12-minute median OPD wait, and a patient liaison on every floor.</p>
    </div>
    <div className="rounded-4xl p-6 min-h-45 lg:h-[20vh] flex flex-col justify-center" style={{ backgroundColor: "var(--bg-nav)" }}>
      <h2 className="text-xl font-bold mb-3">Modern technology</h2>
      <p className="text-sm leading-6">AI-assisted triage, paperless records, tele-consults in 10 minutes — care your phone keeps up with.</p>
    </div>
    <div className="rounded-4xl p-6 min-h-45 lg:h-[20vh] flex flex-col justify-center" style={{ backgroundColor: "var(--bg-nav)" }}>
      <h2 className="text-xl font-bold mb-3">Trust & Safety</h2>
      <p className="text-sm leading-6">NABH/JCI accredited, peer-reviewed protocols, transparent pricing on every estimate.</p>
    </div>
  </div>
 <div className="grid grid-cols-1 xl:grid-cols-2 justify-start pb-7 gap-6 mt-10">
    <div className="rounded-4xl p-6 md:p-8 border border-gray-200 text-left" style={{ backgroundColor: "var(--bg-nav)" }}>
      <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-8">Our Journey</p>
      <div className="space-y-8">
        {[ { year: "2008", title: "First clinic opens", desc: "An 80-bed family hospital in Mumbai. Founding team of 12 doctors and 60 nurses." }, { year: "2012", title: "Cardiac Centre of Excellence", desc: "First in the region with 24×7 cath lab and primary PCI in under 30 minutes." }, { year: "2016", title: "NABH accreditation", desc: "First hospital quality certification across every department and process." }, { year: "2019", title: "Digital-first records", desc: "Single longitudinal record for every patient, accessible from any device." }, { year: "2022", title: "Tele-consult network", desc: "Live in 80+ cities, with a real specialist on the other side in under 10 minutes." }, { year: "2024", title: "JCI standards", desc: "Joint Commission International audit cleared with zero non-conformances." },
        ].map((item) => (
          <div key={item.year} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="flex-1 min-h-6 w-0.5 bg-green-100 mt-2" />
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold tracking-[0.3em] text-green-600">{item.year}</p>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
   <div className="space-y-6">
      <div className="rounded-4xl p-6 md:p-8 border border-gray-200" style={{ backgroundColor: "var(--bg-nav)" }}>
        <p className="text-xs tracking-[0.3em] uppercase mb-6">Awards</p>
        <div className="space-y-4">
          {[ ["Best Multispeciality Hospital", "2024"], ["Excellence in Cardiac Care", "2023"], ["Top Maternity Centre", "2023"], ["Patient-First Award", "2022"],
          ].map(([title, year]) => (
            <div key={title} className="flex items-center justify-between border-b border-gray-200 pb-3">
              <span className="font-medium text-sm sm:text-base">{title}</span>
              <span className="text-green-600 font-semibold shrink-0 ml-4">{year}</span>
            </div>
          ))}
        </div>
      </div>
     <div className="rounded-4xl p-6 md:p-8 border border-gray-200" style={{ backgroundColor: "var(--bg-nav)" }}>
        <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">Certifications</p>
        <div className="flex flex-wrap gap-3">
          {["NABH", "NABL", "JCI", "ISO 9001:2015", "ICMR", "GreenOT"].map((cert) => (
            <span key={cert} className="px-4 py-2 rounded-full border border-green-100 bg-green-50 text-sm font-medium text-gray-700">
              ✓ {cert}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
  <div style={{ backgroundColor: "var(--bg-nav)" }} className="rounded-4xl w-full flex flex-col xl:flex-row items-center justify-between p-6 gap-6" >
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 w-full">
      {[ { year: "16+", title: "First clinic opens" }, { year: "2.4M+", title: "Cardiac Centre of Excellence" }, { year: "850+", title: "NABH accreditation" }, { year: "1200", title: "Digital-first records" },
      ].map((item) => (
        <div key={item.year}>
          <p className="text-xs font-semibold tracking-[0.3em] text-green-600">{item.year}</p>
          <h3 className="font-semibold text-sm sm:text-base">{item.title}</h3>
        </div>
      ))}
    </div>
    <button className="w-full sm:w-auto h-15 px-6 flex items-center justify-center font-mono bg-green-400 text-black font-medium rounded-md transition-all duration-200 hover:bg-green-500 hover:scale-105 active:scale-95"> Take the campus tour </button>
  </div>
</div>
{/*help page*/}
<div className="pb-8">
  <h1 className="w-max font-mono text-red-700 font-extrabold bg-red-300 p-3.5 rounded-4xl text-sm sm:text-base"> . Live Now . EMERGENCY . 24 X 7 </h1>
<div className="flex flex-col lg:flex-row">
    <div>
      <h1 className="w-max font-serif pt-[4vh] pl-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold"> Help is one call away. </h1>
      <p className="w-full lg:w-[40vw] pt-[4vh] pl-2 text-base font-mono text-left"> Trauma, cardiac arrest, stroke, accident, blood loss - call the line below or request an ambulance from your phone. We dispatch in under 4 minutes, day or night </p>
    </div>
    <div className="bg-red-700 min-h-[15vh] w-full lg:w-[30vw] leading-0.5 mt-[5vh] rounded-4xl lg:ml-auto p-2">
      <div>
        <h1 className="text-white font-mono font-medium text-left p-4">EMERGENCY LINE</h1>
        <p className="text-white font-mono text-2xl sm:text-3xl font-black text-left pl-4">1066</p>
        <h1 className="text-white font-mono font-medium text-left p-4">EMERGENCY LINE</h1>
      </div>
      <div className="flex flex-wrap gap-3 pl-2 pb-3 font-bold text-white">
        {[{ title: "Call" }, { title: "Call" }, { title: "Call" }].map((item, index) => (
          <div key={index} className="bg-red-500 p-3 pl-2 pr-3 rounded-2xl hover:bg-red-400">
            <h1>{item.title}</h1>
          </div>
        ))}
      </div>
    </div>
  </div>
  <div className="grid grid-cols-2 pt-[4vh] sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 text-center">
    <div className="rounded-4xl p-4 sm:p-6 min-h-20 lg:h-[10vh] flex flex-col justify-center border border-gray-100 shadow-sm" style={{ backgroundColor: "var(--bg-nav, #ffffff)" }}>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">4 min</h2>
      <p className="text-[10px] sm:text-xs tracking-wider text-gray-400 font-semibold uppercase mt-1">AVG DISPATCH</p>
    </div>
    <div className="rounded-4xl p-4 sm:p-6 min-h-20 lg:h-[10vh] flex flex-col justify-center border border-gray-100 shadow-sm" style={{ backgroundColor: "var(--bg-nav, #ffffff)" }}>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">28</h2>
      <p className="text-[10px] sm:text-xs tracking-wider text-gray-400 font-semibold uppercase mt-1">ER BEDS</p>
    </div>
    <div className="rounded-4xl p-4 sm:p-6 min-h-20 lg:h-[10vh] flex flex-col justify-center border border-gray-100 shadow-sm" style={{ backgroundColor: "var(--bg-nav, #ffffff)" }}>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">36</h2>
      <p className="text-[10px] sm:text-xs tracking-wider text-gray-400 font-semibold uppercase mt-1">DOCTORS ON CALL</p>
    </div>
    <div className="rounded-4xl p-4 sm:p-6 min-h-20 lg:h-[10vh] flex flex-col justify-center border border-gray-100 shadow-sm" style={{ backgroundColor: "var(--bg-nav, #ffffff)" }}>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">L1</h2>
      <p className="text-[10px] sm:text-xs tracking-wider text-gray-400 font-semibold uppercase mt-1">TRAUMA CENTRE</p>
    </div>
  </div>
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
    <div className="rounded-3xl p-6 border border-gray-100 shadow-sm bg-var(--bg-nav)">
      <h3 className="text-xs font-bold tracking-wider uppercase mb-4">CAPABILITIES</h3>
      <div className="space-y-4 text-left">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-red-50 text-red-500 rounded-xl font-bold shrink-0">🩸</div>
          <div>
            <h4 className="text-sm font-bold">Trauma & accident</h4>
            <p className="text-xs text-gray-400 mt-0.5">Level-1 trauma surgeons on shift, OT ready in 8 minutes.</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-2 bg-red-50 text-red-500 rounded-xl font-bold shrink-0">❤️</div>
          <div>
            <h4 className="text-sm font-bold">Cardiac arrest</h4>
            <p className="text-xs text-gray-400 mt-0.5">Cath lab door-to-balloon time: 22 minutes (last 90 days).</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-2 bg-red-50 text-red-500 rounded-xl font-bold shrink-0">⚡</div>
          <div>
            <h4 className="text-sm font-bold">Stroke</h4>
            <p className="text-xs text-gray-400 mt-0.5">FAST protocol, thrombolysis within the golden hour.</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-2 bg-red-50 text-red-500 rounded-xl font-bold shrink-0">⚠️</div>
          <div>
            <h4 className="text-sm font-bold">Burn & poisoning</h4>
            <p className="text-xs text-gray-400 mt-0.5">ICU-grade burn care + 24/7 toxicology consult.</p>
          </div>
        </div>
      </div>
    </div>
   <div className="rounded-3xl p-6 border border-gray-100 shadow-sm bg-var(--bg-nav)">
      <h3 className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-4">AMBULANCE FLEET</h3>
      <div className="space-y-3 text-left">
        {[ { type: "Basic life support", desc: "AED · Oxygen · Trauma kit", time: "6m" }, { type: "Advanced life support", desc: "Cardiac monitor · IV drugs · Intubation", time: "8m" }, { type: "Mobile ICU", desc: "Ventilator · ICU drugs · Doctor on board", time: "12m" }, { type: "Neonatal transport", desc: "Incubator · NICU nurse · Phototherapy", time: "14m" },
        ].map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 border border-gray-100 rounded-2xl transition-colors gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 bg-red-50 text-red-500 rounded-xl text-xs shrink-0">🚑</div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold">{item.type}</h4>
                <p className="text-xs text-gray-400 mt-0.5 truncate sm:whitespace-normal">{item.desc}</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-gray-500 flex items-center gap-1 shrink-0">🕒 {item.time}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
    <div className="rounded-3xl p-6 border shadow-sm flex flex-col justify-between" style={{ backgroundColor: "var(--bg-nav)" }}>
      <div>
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <h3 className="text-xs font-bold tracking-wider text-gray-400 uppercase">BLOOD BANK · LIVE</h3>
          <button className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-sm flex items-center gap-1 transition-colors"> 💧 Request </button>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {[ { type: "A+", units: "24u" }, { type: "A-", units: "6u" }, { type: "B+", units: "31u" }, { type: "B-", units: "9u" }, { type: "AB+", units: "11u" }, { type: "AB-", units: "3u", alert: true }, { type: "O+", units: "42u" }, { type: "O-", units: "4u", alert: true },
          ].map((blood, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center p-2 sm:p-3 rounded-xl border transition-all ${
                blood.alert
                  ? "border-red-500 scale-105 shadow-sm"
                  : "border-gray-100"
              }`}
            >
              <span className={`text-sm font-bold ${blood.alert ? "text-red-600" : ""}`}>{blood.type}</span>
              <span className="text-[10px] text-gray-400 font-medium mt-0.5">{blood.units}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
 <div className="rounded-3xl p-6 border border-gray-100 shadow-sm" style={{ backgroundColor: "var(--bg-nav)" }}>
      <h3 className="text-xs font-bold tracking-wider uppercase mb-4">NEAREST ER</h3>
      <div className="space-y-3 text-left">
        {[ { name: "Nexus Care - Andheri", addr: "100 Care Ave, Mumbai 400001", dist: "1.4 km" }, { name: "Nexus Care - Thane West", addr: "21 Wellness Rd, Thane 400601", dist: "6.8 km" }, { name: "Nexus Care - Pune Kothrud", addr: "9 Pulse Lane, Pune 411038", dist: "142 km" },
        ].map((er, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 border border-gray-100 rounded-2xl transition-colors gap-3">
            <div className="min-w-0">
              <h4 className="text-sm font-bold">{er.name}</h4>
              <p className="text-xs text-gray-400 mt-0.5">{er.addr}</p>
            </div>
            <span className="text-xs font-bold text-red-600 whitespace-nowrap bg-red-50 px-2.5 py-1 rounded-lg shrink-0">  ✓ {er.dist} </span>
          </div>
        ))}
      </div>
    </div>
  </div>
  <div className="bg-[#0B1511] w-full rounded-2xl mt-[5vh] p-3">
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div className="bg-[#121E19] rounded-xl p-5 flex flex-col justify-between min-h-27.5 border border-emerald-950/30">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-widest text-emerald-500 font-bold uppercase">
            <span className="text-xs">⚠️</span> EMERGENCY LINE
          </div>
          <h2 className="text-xl text-left font-bold text-white mt-1">1066</h2>
        </div>
        <a href="tel:1066" className="text-xs text-left text-gray-400 hover:text-white transition-colors mt-3 block">Call →</a>
      </div>
      <div className="bg-[#121E19] rounded-xl p-5 flex flex-col justify-between min-h-27.5 border border-emerald-950/30">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-widest text-emerald-500 font-bold uppercase">
            <span className="text-xs">🚑</span> AMBULANCE DISPATCH
          </div>
          <h2 className="text-xl text-left font-bold text-white mt-1">+91 99 1066 1066</h2>
        </div>
        <a href="tel:+919910661066" className="text-xs text-gray-400 text-left hover:text-white transition-colors mt-3 block">Call →</a>
      </div>
      <div className="bg-[#121E19] rounded-xl p-5 flex flex-col justify-between min-h-27.5 border border-emerald-950/30">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-widest text-emerald-500 font-bold uppercase">
            <span className="text-xs">🩸</span> BLOOD BANK
          </div>
          <h2 className="text-xl text-left font-bold text-white mt-1">+91 99 1066 2244</h2>
        </div>
        <a href="tel:+919910662244" className="text-xs text-gray-400 text-left hover:text-white transition-colors mt-3 block">Call →</a>
      </div>
      <div className="bg-[#121E19] rounded-xl p-5 flex flex-col justify-between min-h-27.5 border border-emerald-950/30">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-widest text-emerald-500 font-bold uppercase">
            <span className="text-xs">⚡</span> TRAUMA CENTRE
          </div>
          <h2 className="text-xl font-bold text-left text-white mt-1">+91 99 1066 5500</h2>
        </div>
        <a href="tel:+919910665500" className="text-xs text-left text-gray-400 hover:text-white transition-colors mt-3 block">Call →</a>
      </div>
    </div>
  </div>
</div>
{/*footer page*/}
<div style={{ backgroundColor: "var(--bg-nav)" }} className="rounded-2xl p-6 sm:p-8 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border border-[#D0E7DC]">
  <div>
    <span className="text-xs font-bold text-left text-[#059669] uppercase block mb-2">Health Insights</span>
    <h2 className="text-2xl md:text-3xl text-left font-extrabold tracking-tight">Expert health advice delivered weekly.</h2>
    <p className="text-sm text-left mt-2 max-w-xl">Get practical wellness tips, preventive care guidance, and updates from our medical specialists.</p>
  </div>
  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:min-w-[320px] max-w-md">
    <input type="email" placeholder="Enter your email address" className="bg-white text-sm text-gray-800 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#059669] flex-grow shadow-sm" />
    <button className="bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1 shrink-0">
      ✓ Subscribe
    </button>
  </div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-7 pt-16">
  <div className="lg:col-span-4 flex flex-col gap-5">
    <div className="flex items-center gap-2">
      <span className="w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center text-white text-[10px]">●</span>
      <h3 className="font-extrabold text-lg">NexHMS Health Network</h3>
    </div>
    <p className="text-xs text-left leading-relaxed">
      NexHMS Health Network is a multi-specialty healthcare organization providing comprehensive medical services across outpatient, inpatient, emergency, diagnostics, and telemedicine care. Our team of specialists and healthcare professionals is committed to delivering patient-centered care backed by modern technology and evidence-based medicine.
    </p>
    <div className="flex flex-wrap gap-3 mt-2">
      <button className="bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm">→ Book Appointment</button>
      <button className="bg-white border border-gray-200 text-gray-700 text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 shadow-sm hover:bg-gray-50 transition-colors">
        ⚠ Emergency · 108
      </button>
    </div>
    <div className="flex flex-wrap gap-3 mt-1">
      <div className="bg-white border border-gray-100 rounded-xl p-2.5 flex items-center gap-2.5 w-44 shadow-sm">
        <span className="text-xl">🍏</span>
        <div>
          <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">iOS · Coming Soon</p>
          <p className="text-xs font-bold text-gray-800">App Store</p>
        </div>
      </div>
      <div className="bg-white border border-gray-100 rounded-xl p-2.5 flex items-center gap-2.5 w-44 shadow-sm">
        <span className="text-xl">🤖</span>
        <div>
          <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Android · Coming Soon</p>
          <p className="text-xs font-bold text-gray-800">Google Play</p>
        </div>
      </div>
    </div>
  </div>

  <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
    <div>
      <h4 className="text-[10px] text-left font-bold tracking-widest text-gray-400 uppercase mb-4">Patient Services</h4>
      <ul className="space-y-2.5 text-left text-xs font-medium">
        <li><a href="#" className="hover:text-[#059669]">Book Appointment</a></li>
        <li><a href="#" className="hover:text-[#059669]">Find a Doctor</a></li>
        <li><a href="#" className="hover:text-[#059669]">Health Packages</a></li>
        <li><a href="#" className="hover:text-[#059669]">Teleconsultation</a></li>
        <li><a href="#" className="hover:text-[#059669]">Medical Records</a></li>
      </ul>
    </div>
    <div>
      <h4 className="text-[10px] text-left font-bold tracking-widest text-gray-400 uppercase mb-4">Departments</h4>
      <ul className="space-y-2.5 text-left text-xs font-medium">
        <li><a href="#" className="hover:text-[#059669]">Cardiology</a></li>
        <li><a href="#" className="hover:text-[#059669]">Orthopedics</a></li>
        <li><a href="#" className="hover:text-[#059669]">Neurology</a></li>
        <li><a href="#" className="hover:text-[#059669]">Pediatrics</a></li>
        <li><a href="#" className="hover:text-[#059669]">General Medicine</a></li>
      </ul>
    </div>
    <div>
      <h4 className="text-[10px] text-left font-bold tracking-widest text-gray-400 uppercase mb-4">About NexHMS</h4>
      <ul className="space-y-2.5 text-left text-xs font-medium">
        <li><a href="#" className="hover:text-[#059669]">About Us</a></li>
        <li><a href="#" className="hover:text-[#059669]">Careers</a></li>
        <li><a href="#" className="hover:text-[#059669]">News & Media</a></li>
        <li><a href="#" className="hover:text-[#059669]">Research</a></li>
        <li><a href="#" className="hover:text-[#059669]">Contact Us</a></li>
      </ul>
    </div>
    <div>
      <h4 className="text-[10px] font-bold text-left tracking-widest text-gray-400 uppercase mb-4">Life Saving Support</h4>
      <ul className="space-y-2.5 text-xs text-left font-medium">
        <li><a href="#" className="hover:text-[#059669]">Find Blood Donors</a></li>
        <li><a href="#" className="hover:text-[#059669]">Organ Donor Registry</a></li>
        <li><a href="#" className="hover:text-[#059669]">Kidney Donor Support</a></li>
        <li><a href="#" className="hover:text-[#059669]">Liver Donor Support</a></li>
        <li><a href="#" className="hover:text-[#059669]">Stem Cell Donors</a></li>
        <li><a href="#" className="hover:text-[#059669]">Transplant Information</a></li>
        <li><a href="#" className="hover:text-[#059669]">Become a Donor</a></li>
        <li><a href="#" className="hover:text-[#059669]">Emergency Requests</a></li>
      </ul>
    </div>
  </div>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
  <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
    <span className="text-[10px] font-bold text-left tracking-widest uppercase">Locations</span>
    <div className="space-y-2 text-xs text-left">
      <p><span className="font-bold">Gurugram</span> · Sector 44, Gurugram, Haryana 122003</p>
      <p><span className="font-bold">New Delhi</span> · Dwarka Sector 12, New Delhi 110075</p>
      <p><span className="font-bold">Noida</span> · Sector 62, Noida, Uttar Pradesh 201309</p>
    </div>
  </div>

  <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
    <span className="text-[10px] font-bold tracking-widest uppercase">Hours</span>
    <div className="space-y-1.5 text-xs">
      <div className="flex justify-between gap-2">
        <span className="font-bold">Monday - Friday</span>
        <span className="shrink-0">8:00 AM - 9:00 PM</span>
      </div>
      <div className="flex justify-between gap-2">
        <span className="font-bold">Saturday</span>
        <span className="shrink-0">8:00 AM - 6:00 PM</span>
      </div>
      <div className="flex justify-between gap-2 text-red-600 font-medium">
        <span>Sunday</span>
        <span className="shrink-0">Emergency Only</span>
      </div>
      <div className="flex justify-between gap-2 text-[#059669] font-medium pt-1 border-t border-gray-50">
        <span>Emergency Department</span>
        <span className="shrink-0">Open 24x7</span>
      </div>
    </div>
  </div>

  <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col gap-3 sm:col-span-2 md:col-span-1">
    <span className="text-[10px] font-bold tracking-widest uppercase">Reach Us</span>
    <div className="space-y-2 text-xs">
      <div className="flex justify-between items-center gap-2">
        <span>📞 Main Helpline</span>
        <span className="font-bold shrink-0">+91 1800 123 4567</span>
      </div>
      <div className="flex justify-between items-center gap-2 text-red-600 font-medium">
        <span>🚨 Emergency</span>
        <span className="font-bold shrink-0">108</span>
      </div>
      <div className="flex justify-between items-center gap-2">
        <span>✉ Email</span>
        <a href="mailto:care@nexhms.com" className="font-bold hover:text-[#059669] shrink-0">care@nexhms.com</a>
      </div>
      <div className="flex justify-between items-start gap-2 pt-1 border-t border-gray-50">
        <span className="shrink-0">📍 Head Office</span>
        <span className="text-right font-medium">Sector 44, Gurugram, Haryana, India</span>
      </div>
    </div>
  </div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pb-[6vh] items-center pt-2">
  <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
    <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-gray-100 rounded-xl p-3 text-center shadow-sm">
      <h5 className="text-lg font-extrabold">250+</h5>
      <p className="text-[9px] font-bold tracking-wider uppercase">Doctors</p>
    </div>
    <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-gray-100 rounded-xl p-3 text-center shadow-sm">
      <h5 className="text-lg font-extrabold">500+</h5>
      <p className="text-[9px] font-bold tracking-wider uppercase">Beds</p>
    </div>
    <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-gray-100 rounded-xl p-3 text-center shadow-sm">
      <h5 className="text-lg font-extrabold">35+</h5>
      <p className="text-[9px] font-bold tracking-wider uppercase">Specialties</p>
    </div>
    <div style={{ backgroundColor: "var(--bg-nav)" }} className="border border-gray-100 rounded-xl p-3 text-center shadow-sm">
      <h5 className="text-lg font-extrabold">1M+</h5>
      <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">Patients Served</p>
    </div>
  </div>

  <div className="lg:col-span-4 flex flex-wrap justify-center lg:justify-end gap-x-4 gap-y-2 text-[10px] font-semibold pb-7 text-gray-500 bg-white lg:bg-transparent border border-gray-100 lg:border-none rounded-xl p-3 lg:p-0 shadow-sm lg:shadow-none">
    <span className="flex items-center gap-1">🟢 NABH Accredited</span>
    <span className="flex items-center gap-1">🟢 JCI Certified</span>
    <span className="flex items-center gap-1">📋 ISO 9001:2015</span>
    <span className="flex items-center gap-1">✓ NABL Certified</span>
  </div>
</div>
    </section>
  );
}
