import React from "react";

const navItems = [
  "होम",
  "हमारे बारे में",
  "पदाधिकारी",
  "सदस्यता",
  "समाचार",
  "कार्यक्रम",
  "गैलरी",
  "संविधान एवं नियमावली",
  "संपर्क करें",
];

const officers = [
  {
    name: "नाम",
    role: "राष्ट्रीय अध्यक्ष",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80",
  },
  {
    name: "नाम",
    role: "राष्ट्रीय महामंत्री",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
  {
    name: "नाम",
    role: "राष्ट्रीय कोषाध्यक्ष",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
  },
];

const news = [
  "पत्रकार सुरक्षा कानून की मांग को लेकर प्रतिनिधिमंडल ने सौंपा ज्ञापन",
  "AIPES की राष्ट्रीय कार्यकारिणी बैठक सम्पन्न",
  "पत्रकार हितों की रक्षा के लिए आंदोलन तेज",
];

const events = [
  {
    date: "25",
    month: "मई",
    title: "राष्ट्रीय कार्यकारिणी बैठक",
    location: "नई दिल्ली",
    time: "11:00 AM",
  },
  {
    date: "10",
    month: "जून",
    title: "पत्रकार अधिकार जागरूकता अभियान",
    location: "लखनऊ, उ.प्र.",
    time: "10:00 AM",
  },
  {
    date: "20",
    month: "जून",
    title: "राष्ट्रीय पत्रकार सम्मेलन",
    location: "भोपाल, म.प्र.",
    time: "11:00 AM",
  },
];

function MyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* ================= TOP BAR ================= */}
      <div className="bg-[#071936] text-white">
        <div className="mx-auto flex max-w-[1450px] flex-col gap-2 px-4 py-2 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span>☎ +91 73554 72513</span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span>✉ aipesindia@gmail.com</span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span>⌖ भारत (उत्तर प्रदेश)</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">हमें फॉलो करें:</span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-600">
              
            </span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-sky-500">
              t
            </span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-red-600">
              ▶
            </span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-pink-600">
              ◎
            </span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-green-600">
              ☎
            </span>
          </div>
        </div>
      </div>

      {/* ================= HEADER ================= */}
      <header className="bg-white">
        <div className="mx-auto flex max-w-[1450px] flex-col items-center gap-4 px-4 py-4 lg:flex-row lg:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full border-[5px] border-[#bd0c16] bg-white text-center shadow">
              <div>
                <div className="text-3xl">🔥</div>
                <div className="text-[10px] font-bold text-[#bd0c16]">
                  A.I.P.E.S.
                </div>
              </div>
            </div>

            <div>
              <h1 className="text-center text-3xl font-black leading-tight text-[#b80c17] sm:text-4xl md:text-5xl lg:text-left">
                आल इंडिया पत्रकार एकता संघ
              </h1>

              <p className="mt-1 text-center text-lg font-bold tracking-wide text-[#0b2348] sm:text-xl lg:text-left">
                ALL INDIA PATRAKAR EKTA SANGH (A.I.P.E.S.)
              </p>

              <div className="mt-2 flex items-center justify-center gap-3 text-sm font-semibold text-slate-700 lg:justify-start">
                <span className="h-[2px] w-12 bg-[#b80c17]" />
                पत्रकारों की एकता, सम्मान एवं अधिकारों की मजबूत आवाज
                <span className="h-[2px] w-12 bg-[#b80c17]" />
              </div>
            </div>
          </div>

          {/* Login Buttons */}
          <div className="flex w-full gap-2 sm:w-auto sm:flex-col">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#09285a] px-6 py-3 font-bold text-white shadow-md transition hover:bg-[#061d43] sm:min-w-[190px]">
              👤 सदस्य लॉगिन
            </button>

            <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#d70d18] px-6 py-3 font-bold text-white shadow-md transition hover:bg-[#b40913] sm:min-w-[190px]">
              ⚙ एडमिन लॉगिन
            </button>
          </div>
        </div>
      </header>

      {/* ================= NAVIGATION ================= */}
      <nav className="bg-[#c90b16] text-white shadow-md">
        <div className="mx-auto max-w-[1450px] overflow-x-auto">
          <div className="flex min-w-max items-center justify-center">
            {navItems.map((item, index) => (
              <button
                key={item}
                className={`px-4 py-3 text-sm font-bold transition hover:bg-[#a70811] ${
                  index === 0 ? "bg-[#a70811]" : ""
                }`}
              >
                {index === 0 ? "⌂ " : ""}
                {item}
                {["हमारे बारे में", "पदाधिकारी", "सदस्यता", "समाचार", "कार्यक्रम", "गैलरी"].includes(
                  item
                ) && <span className="ml-1 text-xs">⌄</span>}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#eee0d7]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1586339949916-3e9457bef6d3?w=1800&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-white/65" />

        <div className="relative mx-auto grid min-h-[390px] max-w-[1450px] items-center gap-8 px-6 py-12 lg:grid-cols-2">
          <div>
            <h2 className="max-w-2xl text-4xl font-black leading-tight text-[#092653] sm:text-5xl lg:text-6xl">
              पत्रकारों की एकता,
              <br />
              सम्मान एवं अधिकारों की
              <span className="block text-[#c90b16]">मजबूत आवाज</span>
            </h2>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-lg font-bold text-[#102952]">
              <span>👥 एकता</span>
              <span>•</span>
              <span>🛡 सुरक्षा</span>
              <span>•</span>
              <span>🏅 सम्मान</span>
              <span>•</span>
              <span>⚖ अधिकार</span>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[570px]">
              <div className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-2xl bg-[#092653] p-6 text-white shadow-2xl sm:max-w-[270px]">
                <div className="text-4xl text-red-500">“</div>
                <p className="text-xl font-bold leading-relaxed">
                  एक पत्रकार
                  <br />
                  सुरक्षित पत्रकार
                  <br />
                  सशक्त समाज
                </p>
                <div className="text-right text-4xl text-red-500">”</div>
              </div>

              <img
                src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1000&q=85"
                alt="News camera"
                className="ml-auto h-[280px] w-[85%] rounded-2xl object-cover shadow-2xl sm:h-[330px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURE CARDS ================= */}
      <section className="mx-auto max-w-[1400px] px-4 py-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["👥", "संगठन की एकता", "देश के पत्रकारों को एक मंच पर लाना हमारा संकल्प।"],
            ["🛡", "सुरक्षा एवं अधिकार", "पत्रकारों के अधिकारों और सुरक्षा के लिए सदैव तत्पर।"],
            ["🏅", "सम्मान एवं प्रतिष्ठा", "पत्रकारिता के सम्मान और गरिमा के लिए समर्पित।"],
            ["🤝", "सहयोग एवं सहायता", "सदस्यों की हर संभव सहायता और सहयोग हमारा उद्देश्य।"],
          ].map(([icon, title, description]) => (
            <div
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-3 text-4xl">{icon}</div>
              <h3 className="font-bold text-[#092653]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {description}
              </p>
            </div>
          ))}

          <div className="flex flex-col justify-center rounded-xl bg-[#092653] p-5 text-white shadow-lg">
            <div className="text-3xl">👤+</div>
            <h3 className="mt-2 text-xl font-bold">सदस्य बनें</h3>
            <p className="mt-1 text-sm text-white/80">
              आज ही जुड़ें और अपनी पहचान बनाएं
            </p>
            <button className="mt-4 rounded-md bg-[#df101b] px-4 py-2 text-sm font-bold hover:bg-red-700">
              ऑनलाइन आवेदन करें
            </button>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto max-w-[1400px] px-4 pb-6">
        <div className="grid gap-5 lg:grid-cols-4">
          {/* About */}
          <div className="rounded-xl border bg-white p-5 shadow-sm lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-2xl text-[#c90b16]">✎</span>
              <h2 className="text-xl font-black text-[#092653]">
                संक्षिप्त परिचय
              </h2>
            </div>

            <p className="text-sm leading-7 text-slate-600">
              आल इंडिया पत्रकार एकता संघ (AIPES) देश के पत्रकारों को एक
              राष्ट्रव्यापी संगठन के रूप में जोड़ने का प्रयास है। पत्रकारों की
              सुरक्षा, सम्मान और कल्याण के लिए निरंतर कार्यरत है।
            </p>

            <button className="mt-5 rounded-md bg-[#092653] px-6 py-2 text-sm font-bold text-white">
              और पढ़ें
            </button>
          </div>

          {/* Officers */}
          <div className="rounded-xl border bg-white p-5 shadow-sm lg:col-span-1">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black text-[#092653]">
                👤 राष्ट्रीय पदाधिकारी
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {officers.map((officer) => (
                <div key={officer.role} className="text-center">
                  <img
                    src={officer.image}
                    alt={officer.name}
                    className="mx-auto h-20 w-20 rounded-lg object-cover shadow sm:h-24 sm:w-24"
                  />
                  <p className="mt-2 text-xs font-bold text-slate-700">
                    {officer.role}
                  </p>
                  <p className="text-xs text-slate-500">{officer.name}</p>
                </div>
              ))}
            </div>

            <button className="mt-5 w-full rounded-md bg-[#df101b] px-4 py-2 text-sm font-bold text-white">
              सभी पदाधिकारी देखें
            </button>
          </div>

          {/* News */}
          <div className="rounded-xl border bg-white p-5 shadow-sm lg:col-span-1">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black text-[#092653]">
                📰 ताजा समाचार
              </h2>
              <button className="text-xs font-bold text-[#c90b16]">
                और देखें
              </button>
            </div>

            <div className="space-y-3">
              {news.map((item, index) => (
                <div
                  key={item}
                  className="flex gap-3 border-b pb-3 last:border-0"
                >
                  <img
                    src={`https://images.unsplash.com/photo-${
                      [
                        "1529107386315-e1a2ed48a620",
                        "1557804506-669a67965ba0",
                        "1495020689067-958852a7765e",
                      ][index]
                    }?w=150&q=70`}
                    className="h-12 w-16 rounded object-cover"
                    alt=""
                  />

                  <div>
                    <p className="text-sm font-semibold leading-5 text-slate-700">
                      {item}
                    </p>
                    <span className="text-xs text-slate-400">
                      {20 - index * 2} मई 2024
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Events */}
          <div className="rounded-xl border bg-white p-5 shadow-sm lg:col-span-1">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black text-[#092653]">
                📅 आगामी कार्यक्रम
              </h2>
              <button className="text-xs font-bold text-[#c90b16]">
                और देखें
              </button>
            </div>

            <div className="space-y-4">
              {events.map((event) => (
                <div
                  key={event.title}
                  className="flex gap-3 border-b pb-3 last:border-0"
                >
                  <div className="w-12 shrink-0 overflow-hidden rounded-md border text-center">
                    <div className="bg-[#d70d18] py-1 text-xs font-bold text-white">
                      {event.month}
                    </div>
                    <div className="py-1 text-xl font-black text-[#092653]">
                      {event.date}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-700">
                      {event.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      📍 {event.location}
                    </p>
                    <p className="text-xs text-slate-500">
                      ◷ {event.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= QUICK LINKS ================= */}
      <section className="mx-auto max-w-[1400px] px-4 pb-4">
        <div className="grid overflow-hidden rounded-xl bg-[#092653] text-white sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["🪪", "डिजिटल सदस्य आईडी कार्ड", "डाउनलोड करें"],
            ["📄", "प्रेस विज्ञप्ति", "यहाँ देखें"],
            ["📖", "सदस्य दिशानिर्देश", "यहाँ देखें"],
            ["📝", "शिकायत दर्ज करें", "ऑनलाइन फॉर्म"],
            ["🎧", "मीडिया हेल्पलाइन", "+91 73554 72513"],
          ].map(([icon, title, subtitle], index) => (
            <div
              key={title}
              className={`flex items-center gap-3 p-4 ${
                index !== 4 ? "border-b border-white/20 lg:border-b-0 lg:border-r" : ""
              }`}
            >
              <span className="text-3xl">{icon}</span>
              <div>
                <p className="font-bold">{title}</p>
                <p className="text-xs text-white/70">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer>
        <div className="bg-[#071936] py-3 text-center text-xs text-white/80">
          © 2024 आल इंडिया पत्रकार एकता संघ (A.I.P.E.S.) | सभी अधिकार सुरक्षित
        </div>

        <div className="bg-[#c90b16] py-3 text-center text-xl font-black text-white">
          🌐 www.allindiapes.com
        </div>
      </footer>
    </div>
  );
}

export default MyPage;