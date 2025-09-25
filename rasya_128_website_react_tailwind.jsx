/*
Rasya128 - Single-file React component (index page)

What you get here:
- A responsive landing page built with React + TailwindCSS.
- Uses framer-motion for subtle animations and lucide-react for icons.
- Sections: Header/Nav, Hero, Features/Gallery, About, Contact, Footer.
- Replace placeholder images/text with your own.

How to run (quick setup with Vite):
1) Create project:
   npm create vite@latest rasya128 -- --template react
   cd rasya128
2) Install dependencies:
   npm install
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   npm install framer-motion lucide-react
3) Configure Tailwind (in tailwind.config.cjs):
   module.exports = {
     content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
     theme: { extend: {} },
     plugins: [],
   }
4) Add Tailwind to src/index.css:
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
5) Replace src/App.jsx with this component (or import it into your router).
6) Start dev server: npm run dev

Notes:
- Images: replace /assets/hero.jpg, /assets/gallery1.jpg etc with your images in public or src/assets.
- Colors: change Tailwind classes or extend theme in tailwind.config to match your brand.
- This file is intentionally a single-file starting point. For production, split into components.
*/

import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Mail, Phone } from 'lucide-react';

export default function Rasya128Landing() {
  const [open, setOpen] = React.useState(false);

  const nav = [
    { name: 'Home', id: '#home' },
    { name: 'Gallery', id: '#gallery' },
    { name: 'About', id: '#about' },
    { name: 'Contact', id: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-900 antialiased">
      {/* Header */}
      <header className="fixed w-full bg-white/60 backdrop-blur z-30 border-b">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold">R</div>
            <div>
              <div className="font-semibold">Rasya128</div>
              <div className="text-xs text-gray-500">art & creations</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {nav.map((n) => (
              <a key={n.name} href={n.id} className="hover:text-indigo-600 transition">{n.name}</a>
            ))}
            <a href="#contact" className="ml-2 inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white shadow">Contact</a>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setOpen((s) => !s)} aria-label="menu">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden bg-white border-t">
            <div className="px-6 py-4 flex flex-col gap-3">
              {nav.map((n) => (
                <a key={n.name} href={n.id} onClick={() => setOpen(false)} className="py-2">{n.name}</a>
              ))}
              <a href="#contact" className="py-2">Contact</a>
            </div>
          </div>
        )}
      </header>

      <main className="pt-20">
        {/* Hero */}
        <section id="home" className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-extrabold leading-tight"
            >
              Rasya128 — karya yang bercerita
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-gray-600 max-w-xl"
            >
              Selamat datang di Rasya128. Kami membuat ilustrasi, desain digital, dan karya seni yang siap memperkuat identitas visual Anda.
            </motion.p>

            <div className="mt-8 flex gap-4">
              <a href="#gallery" className="inline-block px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow">Lihat Galeri</a>
              <a href="#contact" className="inline-block px-6 py-3 rounded-lg border">Hubungi Kami</a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 max-w-sm">
              <div className="text-xs text-gray-500">Portfolio</div>
              <div className="text-xs text-gray-500">Commission</div>
              <div className="text-xs text-gray-500">Merch</div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="order-first md:order-last"
          >
            <div className="w-full rounded-2xl overflow-hidden shadow-lg">
              {/* Replace with hero image */}
              <img src="/assets/hero.jpg" alt="Rasya hero" className="w-full h-80 object-cover" />
            </div>
          </motion.div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-semibold">Galeri Pilihan</h2>
            <p className="mt-2 text-gray-600">Kumpulan karya terbaru dan terbaik kami.</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {['gallery1.jpg','gallery2.jpg','gallery3.jpg','gallery4.jpg','gallery5.jpg','gallery6.jpg'].map((g,i) => (
                <motion.div key={g} whileHover={{ scale: 1.02 }} className="rounded-xl overflow-hidden shadow">
                  <img src={`/assets/${g}`} alt={`galeri-${i}`} className="w-full h-56 object-cover" />
                  <div className="p-4">
                    <div className="font-medium">Judul Karya {i+1}</div>
                    <div className="text-sm text-gray-500 mt-1">Deskripsi singkat karya atau teknik yang digunakan.</div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* About */}
        <section id="about" className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold">Tentang Rasya128</h3>
              <p className="mt-4 text-gray-600">Rasya128 hadir untuk membuat karya yang bermakna — dari ilustrasi editorial, identitas merek, hingga merchandise. Kami senang berkolaborasi.</p>

              <ul className="mt-6 space-y-3 text-gray-700">
                <li>• Commission terbuka</li>
                <li>• Kolaborasi dengan brand</li>
                <li>• Pengiriman file berkualitas tinggi</li>
              </ul>

            </div>

            <div>
              <div className="rounded-2xl overflow-hidden shadow">
                <img src="/assets/about.jpg" alt="about" className="w-full h-64 object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-indigo-50 py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h3 className="text-2xl font-semibold">Hubungi Kami</h3>
            <p className="mt-2 text-gray-600">Tertarik bekerja sama? Isi form atau kirim email langsung.</p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail />
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-sm text-gray-600">hello@rasya128.art</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone />
                  <div>
                    <div className="font-medium">Telepon</div>
                    <div className="text-sm text-gray-600">+62 812-3456-7890</div>
                  </div>
                </div>

                <div className="mt-4">
                  <a href="#" className="inline-block px-5 py-3 rounded-lg bg-indigo-600 text-white">Kirim Pesan</a>
                </div>
              </div>

              <form className="bg-white p-6 rounded-xl shadow">
                <label className="block mb-3">
                  <span className="text-sm text-gray-600">Nama</span>
                  <input className="mt-1 block w-full rounded-md border px-3 py-2" placeholder="Nama lengkap" />
                </label>

                <label className="block mb-3">
                  <span className="text-sm text-gray-600">Email</span>
                  <input className="mt-1 block w-full rounded-md border px-3 py-2" placeholder="email@contoh.com" />
                </label>

                <label className="block mb-3">
                  <span className="text-sm text-gray-600">Pesan</span>
                  <textarea className="mt-1 block w-full rounded-md border px-3 py-2 h-28" placeholder="Tuliskan pesan..." />
                </label>

                <div className="mt-4 text-right">
                  <button type="button" className="px-4 py-2 rounded-lg bg-indigo-600 text-white">Kirim</button>
                </div>
              </form>
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer className="py-8">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">R</div>
              <div>
                <div className="font-semibold">Rasya128</div>
                <div className="text-xs text-gray-500">© {new Date().getFullYear()} Rasya128. All rights reserved.</div>
              </div>
            </div>

            <div className="text-sm text-gray-600">Made with ♥ — Contact: hello@rasya128.art</div>
          </div>
        </footer>

      </main>
    </div>
  );
}
