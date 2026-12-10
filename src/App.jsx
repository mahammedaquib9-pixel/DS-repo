import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Subjects from "./pages/Subjects";
import DsHub from "./pages/DsHub";
import CloudComputing from "./pages/CloudComputing";
import Placeholder from "./pages/Placeholder";
import Modules from "./pages/Modules";
import ModuleDetails from "./pages/ModuleDetails";
import Experiments from "./pages/Experiments";
import ExperimentDetails from "./pages/ExperimentDetails";
import ExperimentOverview from "./pages/ExperimentOverview";
import SubExperiment from "./pages/SubExperiment";
import Tools from "./pages/Tools";
import ToolDetails from "./pages/ToolDetails";
import MaterialViewer from "./pages/MaterialViewer";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/ds" element={<DsHub />} />
          <Route path="/cc" element={<CloudComputing />} />
          <Route path="/hackathon" element={<Placeholder title="Hackathon" description="Event work and submissions." />} />
          <Route path="/projects" element={<Placeholder title="Projects" description="Project work and write-ups." />} />
          <Route path="/skills" element={<Placeholder title="Skills" description="Skills and tooling notes." />} />
          <Route path="/career" element={<Placeholder title="Career" description="Career preparation notes." />} />
          <Route path="/modules" element={<Modules />} />
          <Route path="/modules/:moduleId" element={<ModuleDetails />} />
          <Route path="/experiments" element={<Experiments />} />
          <Route path="/experiments/:experimentId" element={<ExperimentDetails />} />
          <Route path="/experiments/:experimentId/overview" element={<ExperimentOverview />} />
          <Route path="/experiments/:experimentId/:subExperimentId" element={<SubExperiment />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/tools/:toolId" element={<ToolDetails />} />
          <Route path="/materials/:materialId" element={<MaterialViewer />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
