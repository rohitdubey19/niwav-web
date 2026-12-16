import { Link } from 'react-router-dom';
import { ArrowLeft, Cpu, ScanLine, ShieldCheck, Gauge, GraduationCap, Mail } from 'lucide-react';

/*
 * DFT consulting page. First version published on Rohit's go (16 Dec 2026);
 * career detail and engagement shapes to be added in his own words later.
 * Public site: no client names, engagement details or material from the private Niwav repo.
 */

const areas = [
  { title: 'Scan and ATPG', text: 'Scan architecture, insertion and pattern generation.', icon: ScanLine },
  { title: 'Memory and logic BIST', text: 'MBIST and LBIST planning, insertion and sign-off.', icon: Cpu },
  { title: 'Boundary scan and test access', text: 'JTAG (IEEE 1149.1) and IEEE 1687 test access.', icon: ShieldCheck },
  { title: 'Test cost and silicon bring-up', text: 'Compression, test time, yield and first-silicon debug.', icon: Gauge },
];

const ConsultingPage = () => (
  <div className="min-h-screen bg-white">
    <header className="bg-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Niwav
        </Link>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8">
        <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-3">Consulting</p>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
          Design for test, from architecture to silicon.
        </h1>
        <p className="mt-6 text-lg text-gray-300 max-w-3xl">
          Niwav helps semiconductor teams plan, build and sign off their test strategy, drawing on
          25 years of DFT work at Intel and STMicroelectronics.
        </p>
      </div>
    </header>

    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Where we help</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {areas.map((a) => (
            <div key={a.title} className="border border-gray-200 rounded-2xl p-6">
              <div className="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center mb-4">
                <a.icon className="w-5 h-5 text-violet-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{a.title}</h3>
              <p className="text-sm text-gray-600">{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 border-t border-gray-100">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Rohit Dubey, founder</h2>
            <p className="text-gray-600">25 years in design for test at Intel and STMicroelectronics.</p>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-gray-100 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Talk to us about your test strategy</h2>
        <a
          href="mailto:hello@niwav.in"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors"
        >
          <Mail className="w-4 h-4" /> hello@niwav.in
        </a>
      </section>
    </main>
  </div>
);

export default ConsultingPage;
