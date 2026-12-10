import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import ThreeBackground from "../components/ThreeBackground";
import { site } from "../data/site";

const dsPages = [
  ["/ds", "DS — Data Science Lab"],
  ["/experiments", "DS — Experiments"],
  ["/modules", "DS — Modules"],
  ["/tools", "DS — Tools"],
  ["/materials", "DS — Study Material"],
];

const plainPages = [
  ["/subjects", "Subjects"],
  ["/cc", "CC"],
  ["/hackathon", "Hackathon"],
  ["/projects", "Projects"],
  ["/skills", "Skills"],
  ["/career", "Career"],
];

function getMeta(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return {
      title: `Home — Student Record · ${site.student}`,
      description: `Student record of ${site.student}. Coursework, experiments and notes, organised by subject.`,
    };
  }

  if (path.startsWith("/experiments/")) {
    return { title: `Experiment — DS Lab · ${site.student}`, description: "Data Science experiment record, procedure, code and output." };
  }
  if (path.startsWith("/modules/")) {
    return { title: `Module — DS Lab · ${site.student}`, description: "Data Science module topics, experiments and study materials." };
  }
  if (path.startsWith("/tools/")) {
    return { title: `Tool — DS Lab · ${site.student}`, description: "Data Science tool documentation and usage notes." };
  }
  if (path.startsWith("/materials/")) {
    return { title: `Study Material — DS Lab · ${site.student}`, description: "Data Science study material viewer." };
  }

  const ds = dsPages.find(([to]) => path === to);
  if (ds) {
    return { title: `${ds[1]} · ${site.student}`, description: "Data Science lab record: experiments, modules and tools." };
  }

  const plain = plainPages.find(([to]) => path === to);
  if (plain) {
    return {
      title: `${plain[1]} — Student Record · ${site.student}`,
      description: `${plain[1]} — coursework and experiments of ${site.student}.`,
    };
  }

  return {
    title: `Page Not Found — Student Record · ${site.student}`,
    description: "Page not found.",
  };
}

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = getMeta(pathname);
    document.title = title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "description");
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", description);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <ThreeBackground />
      <Header />
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 flex items-start gap-6">
        <Sidebar />
        <main className="flex-1 min-w-0 py-8">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
