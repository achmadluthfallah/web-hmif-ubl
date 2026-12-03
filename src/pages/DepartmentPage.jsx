import { useState } from 'react';
import { INITIAL_GALLERY } from '../data/dummyData.js';

const resolveFotoUrl = (foto) => {
  if (!foto) return '';
  if (
    foto.startsWith('http://') ||
    foto.startsWith('https://') ||
    foto.startsWith('data:')
  ) {
    return foto;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = foto.startsWith('/') ? foto.slice(1) : foto;
  return `${cleanBase}${cleanPath}`;
};

function FotoAnggotaCard({ foto, nama, badge, isLeader }) {
  const [imgError, setImgError] = useState(false);
  const src = resolveFotoUrl(foto);

  return (
    <div
      className={`w-16 h-16 rounded-full overflow-hidden flex items-center justify-center mb-3.5 transition-transform duration-300 group-hover:scale-105 ${
        isLeader
          ? 'bg-[#162d4d] border-2 border-[#F1C40F]'
          : 'bg-[#21416e] border-2 border-[#21416e]/20'
      }`}
    >
      {src && !imgError ? (
        <img
          src={src}
          alt={nama}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <span
          className={`font-extrabold text-xs tracking-wider uppercase ${
            isLeader ? 'text-[#F1C40F]' : 'text-white'
          }`}
        >
          {badge}
        </span>
      )}
    </div>
  );
}

// ==================== DATA PILAR ORGANISASI & FOTO ANGGOTA ====================
// Simpan file foto di folder: public/pengurus/
const PILAR_DATA = {
  pimpinan: {
    key: 'pimpinan',
    tabLabel: 'PIMPINAN',
    judul: 'PIMPINAN',
    subjudul: 'Badan Pengurus Harian • Ketua Umum & Wakil Ketua Umum HMIF UBL',
    tentang:
      'Pimpinan HMIF UBL terdiri dari Ketua Umum dan Wakil Ketua Umum yang berperan sebagai pengambil kebijakan tertinggi, koordinator utama seluruh departemen, serta representasi resmi Himpunan Mahasiswa Informatika Universitas Bandar Lampung.',
    fokusKerja: [
      'Memimpin dan mengoordinasikan seluruh program kerja Badan Pengurus Harian dan Departemen',
      'Menetapkan kebijakan strategis serta mewakili organisasi dalam hubungan internal maupun eksternal kampus',
      'Mengawasi sinergi dan stabilitas kinerja kepengurusan HMIF UBL selama satu periode',
      'Mengevaluasi capaian organisasi dan memastikan terlaksananya aspirasi mahasiswa Informatika',
    ],
    pengurus: [
      {
        badge: 'KETUM',
        nama: 'RAMADHAN TRIANSYAH',
        jabatan: 'KETUA UMUM',
        foto: 'pengurus/ketum-waketum/rama.jpeg',
      },
      {
        badge: 'WAKETUM',
        nama: 'MUHAMMAD RAFLI',
        jabatan: 'WAKIL KETUA UMUM',
        foto: 'pengurus/ketum-waketum/rafli.jpeg',
      },
    ],
    galeriKategori: null,
  },
  sekretaris: {
    key: 'sekretaris',
    tabLabel: 'SEKRETARIS',
    judul: 'SEKRETARIS UMUM',
    subjudul: 'Kesekretariatan & Administrasi • 2 Anggota Pengurus Inti',
    tentang:
      'Sekretaris Umum terdiri dari 2 anggota yang bertanggung jawab penuh atas tata kelola administrasi kesekretariatan, pembuatan surat-menyurat resmi, pencatatan notulensi rapat, serta pengarsipan dokumen penting HMIF UBL.',
    fokusKerja: [
      'Mengelola seluruh administrasi surat-menyurat resmi internal maupun eksternal HMIF UBL',
      'Menyusun notulensi rapat pengurus, rapat kerja, serta musyawarah organisasi',
      'Mengarsipkan proposal, laporan pertanggungjawaban (LPJ), dan database dokumen himpunan',
      'Mengatur penjadwalan agenda rapat dan koordinasi administratif antar departemen',
    ],
    pengurus: [
      {
        badge: 'SEKUM',
        nama: 'AINY DWI MUKHTY',
        jabatan: 'SEKRETARIS UMUM',
        foto: 'pengurus/sekum/ainy.jpeg',
      },
      {
        badge: 'WASEKUM',
        nama: 'SAFIRA TRIHAP SARI',
        jabatan: 'WAKIL SEKRETARIS',
        foto: 'pengurus/sekum/safira.jpeg',
      },
    ],
    galeriKategori: null,
  },
  bendahara: {
    key: 'bendahara',
    tabLabel: 'BENDAHARA',
    judul: 'BENDAHARA UMUM',
    subjudul: 'Keuangan & Anggaran • 2 Anggota Pengurus Inti',
    tentang:
      'Bendahara Umum terdiri dari 2 anggota yang bertugas mengelola sirkulasi kas organisasi, menyusun rencana anggaran biaya setiap program kerja, serta menjamin transparansi dan akuntabilitas laporan keuangan HMIF UBL.',
    fokusKerja: [
      'Menyusun Rencana Anggaran Biaya (RAB) untuk seluruh program kerja organisasi',
      'Mengelola pemasukan, pengeluaran, serta pencatatan pembukuan kas HMIF UBL secara tertib',
      'Melakukan verifikasi dan audit laporan keuangan setiap kegiatan kepanitiaan',
      'Menyampaikan laporan transparansi keuangan berkala kepada pengurus dan anggota',
    ],
    pengurus: [
      {
        badge: 'BENDUM',
        nama: 'NADARA FANA PUSPITA',
        jabatan: 'BENDAHARA UMUM',
        foto: 'pengurus/bendum/nadara.jpeg',
      },
      {
        badge: 'WABENDUM',
        nama: 'LARAS NATA NEGARA',
        jabatan: 'WAKIL BENDAHARA',
        foto: 'pengurus/bendum/laras.jpeg',
      },
    ],
    galeriKategori: null,
  },
  sdm: {
    key: 'sdm',
    tabLabel: 'SDM',
    judul: 'DEPARTEMEN SDM',
    subjudul: 'Sumber Daya Manusia • Kaderisasi & Pengembangan Anggota',
    tentang:
      'Departemen Sumber Daya Manusia (SDM) berperan sebagai garda terdepan dalam proses kaderisasi, pengelolaan penerimaan pengurus baru (Open Recruitment), menjaga keharmonisan internal, serta meningkatkan soft-skill dan kapasitas kepemimpinan seluruh anggota HMIF UBL.',
    fokusKerja: [
      'Open Recruitment & Kaderisasi Pengurus Baru HMIF UBL',
      'Latihan Dasar Kepemimpinan Mahasiswa (LDKM)',
      'Upgrading & Malam Keakraban Internal Pengurus',
      'Monitoring Keaktifan & Apresiasi Kinerja Anggota',
    ],
    pengurus: [
      {
        badge: 'KADEP',
        nama: 'AURA FERONICA',
        jabatan: 'KEPALA DEPARTEMEN SDM',
        foto: 'pengurus/sdm/aura.jpeg',
      },
      {
        badge: 'SDM',
        nama: 'M. EFFINO AL HADID',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/sdm/adit.jpeg',
      },
      {
        badge: 'SDM',
        nama: 'M. JASON ARYA PAMUNGKAS',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/sdm/jason.jpeg',
      },
      {
        badge: 'SDM',
        nama: 'M. FAJAR RAMADHAN ALISYAD',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/sdm/arsyad.jpeg',
      },
      {
        badge: 'SDM',
        nama: 'AHBID OKTAVIAN WILDANI',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/sdm/ahbid.jpeg',
      },
      {
        badge: 'SDM',
        nama: 'EKA SETIAWATI',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/sdm/eka.jpeg',
      },
      {
        badge: 'SDM',
        nama: 'CANDRA LUKITA',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/sdm/candra.jpeg',
      },
      {
        badge: 'SDM',
        nama: 'LUCIANA GABRIELA DESTARI',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/sdm/abel.jpeg',
      },
      {
        badge: 'SDM',
        nama: 'SEPTIRA ASYFA MAHARANI',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/sdm/syfa.jpeg',
      },
    ],
    galeriKategori: 'SDM',
  },
  kominfo: {
    key: 'kominfo',
    tabLabel: 'KOMINFO',
    judul: 'DEPARTEMEN KOMINFO',
    subjudul: 'Komunikasi & Informasi • Publikasi, Media & Branding Organisasi',
    tentang:
      'Departemen Komunikasi dan Informasi (Kominfo) bertanggung jawab mengelola arus informasi publik, membangun identitas visual (branding) organisasi, mengelola media sosial serta website resmi HMIF UBL, dan mendokumentasikan seluruh kegiatan himpunan.',
    fokusKerja: [
      'Pengelolaan Website & Kanal Media Sosial Resmi HMIF UBL',
      'Publikasi Informasi Akademik, Prestasi & Agenda Kegiatan',
      'Desain Grafis, Produksi Konten Kreatif & Company Profile',
      'Dokumentasi & Liputan Seluruh Program Kerja Himpunan',
    ],
    pengurus: [
      {
        badge: 'KADEP',
        nama: 'NAILA APRILIA',
        jabatan: 'KEPALA DEPARTEMEN KOMINFO',
        foto: 'pengurus/kominfo/naila.jpeg',
      },
      {
        badge: 'INF',
        nama: 'ARNOF DWI FERDIZA',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/kominfo/arnof.jpeg',
      },
      {
        badge: 'INF',
        nama: 'FAIZ AJI SAPTA WIJAYA',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/kominfo/aji.jpeg',
      },
      {
        badge: 'INF',
        nama: 'NAJWAN ARGYA ZILGWIN',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/kominfo/juan.jpeg',
      },
      {
        badge: 'INF',
        nama: 'ALLISYA AUREL PUTRI',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/kominfo/allisya.jpeg',
      },
      {
        badge: 'INF',
        nama: 'TRIGIAN PRANATA',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/kominfo/trigian.jpeg',
      },
      {
        badge: 'INF',
        nama: 'ALYCYA SYAHIRA HANAFI',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/kominfo/alycya.jpeg',
      },
    ],
    galeriKategori: 'Kominfo',
  },
  litbang: {
    key: 'litbang',
    tabLabel: 'LITBANG',
    judul: 'DEPARTEMEN LITBANG',
    subjudul: 'Penelitian & Pengembangan • Riset Teknologi, Kajian & Evaluasi',
    tentang:
      'Departemen Penelitian dan Pengembangan (Litbang) berfokus pada kajian keilmuan informatika, penyelenggaraan pelatihan teknologi, penyerapan aspirasi mahasiswa, serta evaluasi pengembangan mutu program kerja HMIF UBL.',
    fokusKerja: [
      'Menyelenggarakan workshop, seminar, dan pelatihan pemrograman bagi mahasiswa',
      'Menyusun kajian ilmiah dan diskusi isu perkembangan teknologi informasi terkini',
      'Menghimpun dan menganalisis kotak aspirasi mahasiswa Program Studi Informatika',
      'Melakukan riset evaluasi keberhasilan program kerja sebagai bahan perbaikan organisasi',
    ],
    pengurus: [
      {
        badge: 'KADEP',
        nama: 'ZDAHRA ZAQYA AL HUSNA',
        jabatan: 'KEPALA DEPARTEMEN LITBANG',
        foto: 'pengurus/litbang/zdahra.jpeg',
      },
      {
        badge: 'LTB',
        nama: 'MASRUR AFANDI',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/litbang/masrur.jpeg',
      },
      {
        badge: 'LTB',
        nama: 'DEDI MALIK SAPUTRA',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/litbang/malik.jpeg',
      },
      {
        badge: 'LTB',
        nama: 'JOHAN SATRIA PERKASA',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/litbang/johan.jpeg',
      },
      {
        badge: 'LTB',
        nama: 'CALYSTA ZAHRA ELYSIA',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/litbang/calysta.jpeg',
      },
      {
        badge: 'LTB',
        nama: 'M. RAEHAN AL FAZRI YASIN',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/litbang/raehan.jpeg',
      },
      {
        badge: 'LTB',
        nama: 'ZAHRA BINTANG DEWI S.',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/litbang/zahra.jpeg',
      },
      {
        badge: 'LTB',
        nama: 'ACHMAD LUTH FALLAH',
        jabatan: 'ANGGOTA DEPARTEMEN',
        foto: 'pengurus/litbang/fallah.jpeg',
      },
    ],
    galeriKategori: 'Litbang',
  },
};

const PILAR_KEYS = [
  'pimpinan',
  'sekretaris',
  'bendahara',
  'sdm',
  'kominfo',
  'litbang',
];

export default function DepartmentPage({
  selectedDept = 'sdm',
  setSelectedDept,
  setActivePage,
  galeri = [],
}) {
  const activeKey = PILAR_DATA[selectedDept] ? selectedDept : 'pimpinan';
  const current = PILAR_DATA[activeKey];

  const allGallery =
    galeri && galeri.length > 0
      ? galeri.map((item) => ({
          ...item,
          foto: item.gambar || item.foto,
          deskripsi:
            item.deskripsi ||
            'Dokumentasi kegiatan resmi Himpunan Mahasiswa Informatika Universitas Bandar Lampung.',
        }))
      : INITIAL_GALLERY;

  const relatedGallery = current.galeriKategori
    ? allGallery.filter(
        (item) =>
          item.kategori?.toLowerCase() === current.galeriKategori.toLowerCase()
      )
    : [];

  const handleBackToPilar = () => {
    setActivePage('landing');
    setTimeout(() => {
      const el = document.getElementById('departemen');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <main className="flex-1 bg-white animate-page-in">
      {/* ==================== HEADER BANNER BIRU ==================== */}
      <section className="bg-[#21416e] text-white pt-28 pb-14">
        <div className="max-w-7xl mx-auto px-6">
          <button
            type="button"
            onClick={handleBackToPilar}
            className="text-xs font-bold text-[#F1C40F] hover:underline mb-4 inline-flex items-center gap-1.5 cursor-pointer"
          >
            ← Kembali ke Pilar Organisasi
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-block bg-[#F1C40F] text-[#21416e] text-[11px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider mb-3">
                PILAR ORGANISASI HMIF UBL
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
                {current.judul}
              </h1>
              <p className="text-sm sm:text-base text-blue-100/90 mt-2">
                {current.subjudul}
              </p>
            </div>

            {/* Tombol Switcher Antar Pilar */}
            <div className="flex flex-wrap gap-2">
              {PILAR_KEYS.map((key) => {
                const isSelected = key === activeKey;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedDept && setSelectedDept(key)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wide transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#F1C40F] text-[#21416e] shadow-md'
                        : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    {PILAR_DATA[key].tabLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== KONTEN UTAMA ==================== */}
      <section className="max-w-7xl mx-auto px-6 py-12 space-y-10">
        {/* 2 Kartu Utama: Tentang & Fokus Program Kerja */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
            <h2 className="text-xl font-extrabold text-[#21416e] mb-4">
              Tentang {current.judul}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {current.tentang}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
            <h2 className="text-xl font-extrabold text-[#21416e] mb-5">
              Fokus Program Kerja
            </h2>
            <ul className="space-y-3.5">
              {current.fokusKerja.map((fokus, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-[#21416e] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700 text-sm leading-relaxed">
                    {fokus}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Kartu Besar Pengurus */}
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <div className="pb-5 border-b border-gray-100">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#21416e]">
              Pengurus {current.judul}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Periode Kepengurusan 2026/2027
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
            {current.pengurus.map((person, index) => {
              const isLeader = index === 0;
              return (
                <div
                  key={`${activeKey}-${index}`}
                  className={`group rounded-xl p-6 text-center flex flex-col items-center justify-center transition ${
                    isLeader
                      ? 'bg-[#21416e] shadow-sm'
                      : 'bg-[#F8FAFC] border border-gray-100 hover:shadow-md'
                  }`}
                >
                  <FotoAnggotaCard
                    foto={person.foto}
                    nama={person.nama}
                    badge={person.badge}
                    isLeader={isLeader}
                  />

                  <h3
                    className={`font-extrabold text-xs uppercase tracking-wide leading-snug ${
                      isLeader ? 'text-[#F1C40F]' : 'text-[#21416e]'
                    }`}
                  >
                    {person.nama}
                  </h3>

                  <p
                    className={`text-[10px] font-medium uppercase tracking-wider mt-1 ${
                      isLeader ? 'text-blue-100/90' : 'text-gray-500'
                    }`}
                  >
                    {person.jabatan}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dokumentasi Program Kerja (Tampil untuk Departemen yang memiliki galeri) */}
        {relatedGallery.length > 0 && (
          <div className="pt-2">
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#21416e]">
                Dokumentasi Program Kerja {current.judul}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Kegiatan yang telah dilaksanakan oleh {current.judul}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedGallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
                >
                  <img
                    src={item.foto}
                    alt={item.judul}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5">
                    <span className="text-xs font-semibold text-gray-400">
                      {item.tanggal}
                    </span>
                    <h3 className="text-base font-bold text-[#21416e] mt-1">
                      {item.judul}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1.5 line-clamp-2">
                      {item.deskripsi}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}