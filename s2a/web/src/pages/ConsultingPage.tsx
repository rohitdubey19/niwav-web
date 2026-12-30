import { Link } from 'react-router-dom';
import pageMeta from '../pageMeta.json';
import { usePageTitle } from '../usePageTitle';
import { ArrowLeft, Cpu, ScanLine, ShieldCheck, Gauge, GraduationCap, Mail } from 'lucide-react';

/*
 * DFT consulting page: one offer (a fixed-scope review) and who does the work.
 * Public site: no client names, engagement details or material from the private Niwav repo.
 */

const areas = [
  { title: 'Test architecture', text: 'Coverage targets, scan, scan compression and ATPG, logic BIST, test access through JTAG and IEEE 1500.', icon: ScanLine },
  { title: 'Memory test', text: 'Memory BIST and self-repair.', icon: Cpu },
  { title: 'Debug access', text: 'The route for debugging failures, before silicon returns.', icon: ShieldCheck },
  { title: 'Bring-up', text: 'Readiness for power-on, tester debug and production test.', icon: Gauge },
];

const ConsultingPage = () => {
  usePageTitle(pageMeta.consulting.title);
  return (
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
          Silicon test and debug, from architecture to manufacturing.
        </h1>
        <p className="mt-6 text-lg text-gray-300 max-w-3xl">
          Silicon test, design-for-test (DFT) and debug consulting by Rohit Dubey, founder of Niwav
          and a hands-on silicon test and debug architect, with 25+ years in semiconductor test and
          debug, including nearly 19 at Intel.
        </p>
      </div>
    </header>

    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Start with a review</h2>
        <p className="text-gray-600 max-w-3xl">
          A remote, fixed-scope review of one to two weeks. You get a short, ranked list of risks
          and fixes.
        </p>
      </section>

      <section className="py-16 border-t border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">What it can cover</h2>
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
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Who does the work</h2>
            <p className="text-gray-600">
              Rohit Dubey does the work personally. Rohit worked as a silicon test and debug
              architect at Intel and is the sole named inventor on three US patents on JTAG and
              boundary scan, assigned to STMicroelectronics.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-gray-100 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Ask for a 20-minute call</h2>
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
};

export default ConsultingPage;
