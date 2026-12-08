import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";

export default function Placeholder({ title, description }) {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: title }]} />

      <header>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-slate-400 mt-2">{description}</p>
      </header>

      <section className="glass p-8 sm:p-12 text-center max-w-2xl">
        <span className="inline-block text-[10px] tracking-widest text-blue-300 border border-blue-400/30 rounded-full px-3 py-1">
          SOON
        </span>
        <p className="mt-4 text-slate-400 text-sm">This page is not published yet.</p>
        <Link to="/" className="btn-primary inline-block mt-6">Back home</Link>
      </section>
    </div>
  );
}
