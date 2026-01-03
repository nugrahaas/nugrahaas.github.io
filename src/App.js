import React from 'react';
import { Github, Mail, MapPin, ExternalLink, Code, Layout, Database } from 'lucide-react';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* HERO SECTION */}
      <header className="bg-blue-600 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 bg-white rounded-full overflow-hidden border-4 border-blue-400">
             <img src="/46425489.jpeg" alt="Nugraha Adi Sulistyo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Nugraha Adi Sulistyo</h1>
            <p className="text-xl mt-2 text-blue-100">Software Engineer</p>
            <div className="flex flex-wrap gap-4 mt-4 text-sm">
              <span className="flex items-center gap-1"><MapPin size={16}/> Bandung</span>
              <span className="flex items-center gap-1"><Mail size={16}/> tyokul792@gmail.com</span>
              <a href='https://github.com/nugrahaas'><span className="flex items-center gap-1"><Github size={16}/> github.com/nugrahaas</span></a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-12 px-6 space-y-16">
        
        {/* ABOUT ME */}
        <section>
          <h2 className="text-2xl font-bold border-b-2 border-blue-600 inline-block mb-4">About Me</h2>
          <p className="text-slate-700 leading-relaxed">
            Software Engineer dengan pengalaman dalam pengembangan aplikasi web. 
            Terbiasa bekerja secara kolaboratif dalam tim agile dan memiliki fokus pada clean code serta solusi yang efisien. 
            Antusias terhadap pembelajaran teknologi baru dan pengembangan produk yang berdampak.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section>
          <h2 className="text-2xl font-bold border-b-2 border-blue-600 inline-block mb-6">Experience</h2>
          <div className="space-y-8">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-bold text-blue-700">Front-End Programmer</h3>
              <p className="font-semibold text-slate-600">PT. Alco Tech | Jul 2023 - Dec 2023</p>
              <ul className="list-disc ml-5 mt-2 text-slate-700">
                <li>Merancang dan mengembangkan antarmuka web untuk memantau sistem CCTV armada bus TransJakarta.</li>
                <li>Memastikan tampilan responsif, intuitif, dan mudah digunakan.</li>
              </ul>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-bold text-blue-700">Full-Stack Programmer</h3>
              <p className="font-semibold text-slate-600">PT. Nufaza | Aug 2019 - Jan 2020</p>
              <ul className="list-disc ml-5 mt-2 text-slate-700">
                <li>Terlibat end-to-end mulai dari wireframe, UI/UX, hingga implementasi mobile.</li>
                <li>Melakukan data scraping dari situs web eksternal untuk integrasi fitur backend.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS TABLE */}
        <section>
          <h2 className="text-2xl font-bold border-b-2 border-blue-600 inline-block mb-6">Skills</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <Code className="text-blue-600 mb-2" />
              <h3 className="font-bold mb-2">Development</h3>
              <p className="text-sm text-slate-600">Web & Mobile Programming, Machine Learning.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <Layout className="text-blue-600 mb-2" />
              <h3 className="font-bold mb-2">Design</h3>
              <p className="text-sm text-slate-600">UI/UX Design, Wireframe Design.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <Database className="text-blue-600 mb-2" />
              <h3 className="font-bold mb-2">Analytics</h3>
              <p className="text-sm text-slate-600">Data Analyst, Data Scraping.</p>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="bg-blue-50 p-8 rounded-2xl">
          <h2 className="text-2xl font-bold mb-6">Education</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-bold">UIN Sunan Gunung Djati Bandung (2020-2025)</h3>
              <p className="text-slate-700 text-sm">Teknik Informatika - Struktur Data, Basis Data, Rekayasa Sistem Informasi.</p>
            </div>
            <div>
              <h3 className="font-bold">SMK Negeri 4 Bandung (2017-2020)</h3>
              <p className="text-slate-700 text-sm">Rekayasa Perangkat Lunak - Pemrograman Desktop & Web.</p>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-slate-900 text-white py-10 text-center">
        <p>© 2026 Nugraha Adi Sulistyo. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
};

export default Portfolio;