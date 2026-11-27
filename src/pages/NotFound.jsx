import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import PageHead from '../components/PageHead';

export default function NotFound() {
  return (
    <>
      <PageHead
        title="Page Not Found"
        description="The requested page on NAGMBIZ Advisory could not be found."
      />
      <section className="flex min-h-[82vh] items-center justify-center bg-[#02024A] px-4 py-28 text-center text-white">
        <div className="max-w-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C89A3A]/40 bg-[#151B54] text-[#E9D9B5]">
            <Compass className="h-8 w-8" />
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-[#C89A3A]">
            Error 404
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            The page you are looking for may have moved or does not exist. Return to the homepage or explore our services.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-6 py-3 text-sm font-bold text-[#02024A]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/services"
              className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-[#C89A3A]"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
