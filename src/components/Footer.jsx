import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#21416e] text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-[#21416e]">
              IF
            </div>
            <span className="font-bold text-lg tracking-wider">HMIF UBL</span>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Himpunan Mahasiswa Informatika Universitas Bandar Lampung.
          </p>
        </div>

        <div>
          <h4 className="text-[#F1C40F] font-bold mb-4">Kontak Kami</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>WhatsApp: +62 831 1552 4551</li>
            <li>Email: hmifubl@gmail.com</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#F1C40F] font-bold mb-4">Sosial Media</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="https://www.instagram.com/hmifubl?cnvx=N2c5NWFhZWFhYXls" className="hover:text-[#F1C40F] transition">Instagram: hmifubl</a></li>
            <li><a href="https://youtube.com/@hmifubl2589?si=dtCrfRCE3UKnX0zM" className="hover:text-[#F1C40F] transition">YouTube: HMIF UBL</a></li>
            <li><a href="https://www.facebook.com/share/1DzdLgUKk9/?mibextid=wwXIfr" className="hover:text-[#F1C40F] transition">Facebook: Hmif Ubl</a></li>
            <li><a href="https://www.tiktok.com/@hmif.ubl?_r=1&_t=ZS-9Bwiglc1HaJ" className="hover:text-[#F1C40F] transition">Tiktok: HMIF UBL</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#F1C40F] font-bold mb-4">Alamat Sekretariat</h4>
          <p className="text-sm text-gray-300 leading-relaxed">
            Gedung M Lt. 1 Pasca Sarjana, Universitas Bandar Lampung, Jl. Z.A. Pagar Alam No.26, Rajabasa, Bandar Lampung.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-6 border-t border-white/10 text-center text-xs text-gray-400">
        © 2026 HMIF UBL. All rights reserved.
      </div>
    </footer>
  );
}