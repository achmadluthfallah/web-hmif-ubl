import { useState } from 'react';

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

function FotoLingkaran({ foto, nama, sizeClass = 'w-20 h-20', isLarge = false }) {
  const [imgError, setImgError] = useState(false);
  const src = resolveFotoUrl(foto);

  return (
    <div
      className={`relative z-10 ${sizeClass} rounded-full border-2 border-[#F1C40F] bg-[#1c3861] overflow-hidden flex items-center justify-center mx-auto shadow-md transition-transform duration-300 group-hover:scale-105`}
    >
      {src && !imgError ? (
        <img
          src={src}
          alt={nama}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <svg
          className={`${isLarge ? 'w-12 h-12' : 'w-10 h-10'} text-gray-300/80`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
        </svg>
      )}
    </div>
  );
}

function KartuPengurusBagan({
  person,
  isLarge = false,
  highlight = false,
  className = '',
}) {
  return (
    <div
      className={`group flex flex-col items-center text-center ${
        highlight
          ? 'bg-white/[0.06] border border-white/15 rounded-2xl px-5 py-4 shadow-lg'
          : ''
      } ${className}`}
    >
      <FotoLingkaran
        foto={person.foto}
        nama={person.nama}
        sizeClass={isLarge ? 'w-24 h-24' : 'w-20 h-20'}
        isLarge={isLarge}
      />

      <div className="mt-3 shadow-md rounded-md overflow-hidden min-w-[148px] max-w-[185px]">
        <div className="bg-[#F1C40F] text-[#162d4d] font-extrabold text-[11px] px-3 py-1 uppercase tracking-wide leading-tight">
          {person.nama}
        </div>
        <div className="bg-white text-[#162d4d] font-bold text-[9.5px] px-3 py-0.5 uppercase tracking-wider">
          {person.jabatan}
        </div>
      </div>
    </div>
  );
}

// ==================== DATA PENGURUS & LOKASI FILE FOTO ====================
// Simpan file foto di folder: public/pengurus/
const STRUKTUR_DATA = {
  ketum: {
    nama: 'RAMADHAN TRIANSYAH',
    jabatan: 'KETUA UMUM',
    foto: 'pengurus/ketum-waketum/rama.jpeg',
  },
  bph: [
    {
      nama: 'SAFIRA TRIHAP SARI',
      jabatan: 'WAKIL SEKRETARIS',
      foto: 'pengurus/sekum/safira.jpeg',
      orderClass: 'order-3 lg:order-1',
    },
    {
      nama: 'AINY DWI MUKHTY',
      jabatan: 'SEKRETARIS UMUM',
      foto: 'pengurus/sekum/ainy.jpeg',
      orderClass: 'order-2 lg:order-2',
    },
    {
      nama: 'MUHAMMAD RAFLI',
      jabatan: 'WAKIL KETUA',
      foto: 'pengurus/ketum-waketum/rafli.jpeg',
      isCenter: true,
      orderClass: 'order-1 sm:col-span-2 lg:col-span-1 lg:order-3',
    },
    {
      nama: 'NADARA FANA PUSPITA',
      jabatan: 'BENDAHARA UMUM',
      foto: 'pengurus/bendum/nadara.jpeg',
      orderClass: 'order-4 lg:order-4',
    },
    {
      nama: 'LARAS NATA NEGARA',
      jabatan: 'WAKIL BENDAHARA',
      foto: 'pengurus/bendum/laras.jpeg',
      orderClass: 'order-5 lg:order-5',
    },
  ],
  departemen: [
    {
      judul: 'DEPARTEMEN KOMINFO',
      kadep: {
        nama: 'NAILA APRILIA',
        jabatan: 'KEPALA DEPARTEMEN KOMINFO',
        foto: 'pengurus/kominfo/naila.jpeg',
      },
      anggota: [
        {
          nama: 'ARNOF DWI FERDIZA',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/kominfo/arnof.jpeg',
        },
        {
          nama: 'FAIZ AJI SAPTA WIJAYA',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/kominfo/aji.jpeg',
        },
        {
          nama: 'NAJWAN ARGYA ZILGWIN',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/kominfo/juan.jpeg',
        },
        {
          nama: 'ALLISYA AUREL PUTRI',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/kominfo/allisya.jpeg',
        },
        {
          nama: 'TRIGIAN PRANATA',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/kominfo/trigian.jpeg',
        },
        {
          nama: 'ALYCYA SYAHIRA HANAFI',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/kominfo/alycya.jpeg',
        },
      ],
    },
    {
      judul: 'DEPARTEMEN SDM',
      kadep: {
        nama: 'AURA FERONICA',
        jabatan: 'KEPALA DEPARTEMEN SDM',
        foto: 'pengurus/sdm/aura.jpeg',
      },
      anggota: [
        {
          nama: 'M. EFFINO AL HADID',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/sdm/adit.jpeg',
        },
        {
          nama: 'M. JASON ARYA PAMUNGKAS',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/sdm/jason.jpeg',
        },
        {
          nama: 'M. FAJAR RAMADHAN ALISYAD',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/sdm/arsyad.jpeg',
        },
        {
          nama: 'AHBID OKTAVIAN WILDANI',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/sdm/ahbid.jpeg',
        },
        {
          nama: 'EKA SETIAWATI',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/sdm/eka.jpeg',
        },
        {
          nama: 'CANDRA LUKITA',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/sdm/candra.jpeg',
        },
        {
          nama: 'LUCIANA GABRIELA DESTARI',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/sdm/abel.jpeg',
        },
        {
          nama: 'SEPTIRA ASYFA MAHARANI',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/sdm/syfa.jpeg',
        },
      ],
    },
    {
      judul: 'DEPARTEMEN LITBANG',
      kadep: {
        nama: 'ZDAHRA ZAQYA AL HUSNA',
        jabatan: 'KEPALA DEPARTEMEN LITBANG',
        foto: 'pengurus/litbang/zdahra.jpeg',
      },
      anggota: [
        {
          nama: 'MASRUR AFANDI',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/litbang/masrur.jpeg',
        },
        {
          nama: 'DEDI MALIK SAPUTRA',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/litbang/malik.jpeg',
        },
        {
          nama: 'JOHAN SATRIA PERKASA',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/litbang/johan.jpeg',
        },
        {
          nama: 'CALYSTA ZAHRA ELYSIA',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/litbang/calysta.jpeg',
        },
        {
          nama: 'M. RAEHAN AL FAZRI YASIN',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/litbang/raehan.jpeg',
        },
        {
          nama: 'ZAHRA BINTANG DEWI S.',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/litbang/zahra.jpeg',
        },
        {
          nama: 'ACHMAD LUTH FALLAH',
          jabatan: 'ANGGOTA DEPARTEMEN',
          foto: 'pengurus/litbang/fallah.jpeg',
        },
      ],
    },
  ],
};

export default function StrukturPage({ setActivePage }) {
  return (
    <main className="flex-1 bg-gradient-to-b from-[#162d4d] via-[#1b365d] to-[#132642] text-white pt-28 pb-20 animate-page-in">
      <div className="max-w-7xl mx-auto px-6">
        {/* ==================== JUDUL & PERIODE ==================== */}
        <div className="text-center mb-12">
          <p className="text-[#F1C40F] font-bold text-xs sm:text-sm tracking-[0.2em] uppercase">
            STRUKTUR KEPENGURUSAN
          </p>
          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight mt-2 uppercase">
            HIMPUNAN MAHASISWA INFORMATIKA
            <br />
            UNIVERSITAS BANDAR LAMPUNG
          </h1>
          <div className="mt-5 inline-block bg-white text-[#eab308] font-extrabold text-sm sm:text-base px-7 py-2 rounded-xl shadow-md tracking-wider uppercase">
            PERIODE 2026/2027
          </div>
        </div>

        {/* ==================== MUBES, PEMBINA & DPH ==================== */}
        <div className="flex flex-col items-center">
          {/* MUBES */}
          <div className="bg-white text-[#162d4d] font-extrabold text-xs sm:text-sm px-8 py-2 rounded-lg shadow-md uppercase tracking-wider">
            MUBES
          </div>

          {/* Garis vertikal + cabang PEMBINA */}
          <div className="relative h-14 flex items-center justify-center">
            <div className="w-0.5 h-full bg-white/60"></div>
            <div className="absolute left-1/2 top-1/2 -translate-y-1/2 flex items-center">
              <div className="w-6 sm:w-10 border-t-2 border-dashed border-white/60"></div>
              <div className="bg-white text-[#162d4d] font-extrabold text-[10px] sm:text-[11px] px-3 sm:px-4 py-1.5 rounded-lg shadow uppercase tracking-wider whitespace-nowrap">
                PEMBINA
              </div>
            </div>
          </div>

          {/* KETUA UMUM + cabang DPH tersambung tepat ke lingkaran foto */}
          <div className="relative flex items-center justify-center">
            <div className="flex items-center absolute right-1/2 mr-12 top-12 -translate-y-1/2">
              <div className="bg-white text-[#162d4d] font-extrabold text-[10px] sm:text-[11px] px-3 sm:px-4 py-1.5 rounded-lg shadow uppercase tracking-wider">
                DPH
              </div>
              <div className="w-6 sm:w-10 border-t-2 border-dashed border-white/60"></div>
            </div>

            <KartuPengurusBagan person={STRUKTUR_DATA.ketum} isLarge={true} />
          </div>

          {/* Garis penghubung ke kotak BPH */}
          <div className="w-0.5 h-8 bg-white/60"></div>

          {/* ==================== KOTAK BADAN PENGURUS HARIAN (BPH) ==================== */}
          <div className="w-full max-w-5xl bg-white/[0.05] border border-white/15 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-center justify-items-center">
              {STRUKTUR_DATA.bph.map((person, index) => (
                <KartuPengurusBagan
                  key={index}
                  person={person}
                  isLarge={Boolean(person.isCenter)}
                  highlight={Boolean(person.isCenter)}
                  className={person.orderClass || ''}
                />
              ))}
            </div>
          </div>

          {/* ==================== GARIS CABANG KE 3 DEPARTEMEN ==================== */}
          <div className="w-0.5 h-8 bg-white/60"></div>
          <div className="hidden lg:block w-2/3 border-t-2 border-white/60 relative">
            <div className="absolute left-0 top-0 w-0.5 h-6 bg-white/60"></div>
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-0.5 h-6 bg-white/60"></div>
            <div className="absolute right-0 top-0 w-0.5 h-6 bg-white/60"></div>
          </div>

          {/* ==================== 3 DEPARTEMEN ==================== */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 mt-0 lg:mt-6 items-start">
            {STRUKTUR_DATA.departemen.map((dept, deptIdx) => (
              <div
                key={deptIdx}
                className="bg-white/[0.05] border border-white/15 rounded-2xl p-6 flex flex-col items-center shadow-lg"
              >
                <div className="bg-[#F1C40F] text-[#162d4d] font-extrabold text-xs px-6 py-1.5 rounded-full uppercase tracking-wider shadow mb-6">
                  {dept.judul}
                </div>

                {/* Kepala Departemen */}
                <KartuPengurusBagan person={dept.kadep} isLarge={true} />

                <div className="w-0.5 h-6 bg-white/40 my-2"></div>

                {/* Anggota Departemen */}
                <div className="w-full grid grid-cols-2 gap-3.5 sm:gap-4 pt-3 border-t border-white/10">
                  {dept.anggota.map((member, mIdx) => (
                    <div
                      key={mIdx}
                      className="group flex flex-col items-center text-center p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] transition"
                    >
                      <FotoLingkaran
                        foto={member.foto}
                        nama={member.nama}
                        sizeClass="w-14 h-14"
                      />
                      <p className="text-[#F1C40F] font-bold text-[10px] uppercase mt-2 leading-tight">
                        {member.nama}
                      </p>
                      <p className="text-blue-100/80 text-[9px] uppercase mt-0.5">
                        {member.jabatan}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tombol Kembali */}
          {setActivePage && (
            <div className="mt-12">
              <button
                type="button"
                onClick={() => {
                  setActivePage('landing');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="border border-white/30 hover:border-[#F1C40F] hover:text-[#F1C40F] text-white text-xs font-bold px-6 py-3 rounded-full transition cursor-pointer"
              >
                ← Kembali ke Beranda
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}