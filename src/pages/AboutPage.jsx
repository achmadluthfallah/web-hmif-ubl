import Reveal from '../components/Reveal.jsx';

const MISI_LIST = [
  'Meningkatkan kualitas dan kompetensi mahasiswa Informatika melalui pengembangan akademik, teknologi, dan organisasi.',
  'Membangun HMIF yang solid, profesional, komunikatif, serta memperkuat relasi dan kolaborasi.',
  'Menciptakan program inovatif dan berkelanjutan yang berdampak bagi anggota, mahasiswa Informatika, dan lingkungan sekitar.',
];

export default function AboutPage({ setActivePage }) {
  return (
    <main className="flex-1 pt-20 bg-white text-gray-800 animate-page-in">
      {/* Header Banner Halaman Tentang Kami */}
      <section className="bg-[#21416e] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <Reveal delay={50}>
            <span className="text-[#F1C40F] font-bold text-xs tracking-widest uppercase">
              Profil Organisasi
            </span>
          </Reveal>
          <Reveal delay={150}>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Tentang Kami
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto">
              Mengenal lebih dekat Himpunan Mahasiswa Informatika Universitas Bandar Lampung.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Konten Utama Tentang Kami */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <Reveal direction="left">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#F3F4F6] group">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Pengurus HMIF UBL"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Reveal direction="right" delay={100}>
              <div>
                <span className="text-[#F1C40F] font-bold text-sm tracking-wider uppercase">
                  Tentang Kami
                </span>
                <h2 className="text-3xl font-bold text-[#21416e] mt-1">
                  Visi &amp; Misi HMIF UBL
                </h2>
              </div>
            </Reveal>

            <Reveal direction="right" delay={200}>
              <div className="space-y-5">
                {/* Kotak Visi */}
                <div className="bg-[#F8FAFC] border-l-4 border-[#F1C40F] rounded-r-xl p-5 shadow-xs">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#21416e] mb-1.5">
                    Visi
                  </h3>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    Mewujudkan HMIF yang solid, progresif, inovatif, dan profesional dalam
                    mengembangkan SDM, akademik, teknologi, serta komunikasi mahasiswa Informatika.
                  </p>
                </div>

                {/* Daftar Misi Terstruktur */}
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#21416e] mb-3">
                    Misi
                  </h3>
                  <ul className="space-y-3">
                    {MISI_LIST.map((misi, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3.5 bg-white border border-gray-100 rounded-xl p-3.5 shadow-2xs"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#21416e] text-[#F1C40F] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-gray-600 text-sm sm:text-[15px] leading-relaxed">
                          {misi}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={300}>
              <div className="pt-4 border-t border-gray-100">
                <h3 className="text-xl font-semibold text-[#21416e] mb-2">
                  Sejarah Singkat
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">Organisasi ini bernama Himpunan Mahasiswa Informatika yang selanjutnya disingkat menjadi HMIF. HMIF ini bernaung di Program Studi Informatika, Fakultas Ilmu Komputer, Universitas Bandar Lampung.

Himpunan Mahasiswa Informatika (HMIF) didirikan pada tanggal 15 Oktober 2000.

Himpunan Mahasiswa Informatika (HMIF) ini bertujuan agar terbinanya insan akademis dan intelektualitas yang mengerti dan memahami ilmu pengetahuan teknologi informatika serta beriman kepada Tuhan Yang Maha Esa.
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" delay={400}>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setActivePage('landing');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#21416e] hover:bg-blue-900 text-[#F1C40F] font-bold px-6 py-3 rounded-lg text-sm transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 shadow cursor-pointer"
                >
                  ← Kembali ke Beranda
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}