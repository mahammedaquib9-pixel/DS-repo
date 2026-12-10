import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Subjects from "./pages/Subjects";
import DataScience from "./pages/DataScience";
import DsHub from "./pages/DsHub";
import CloudComputing from "./pages/CloudComputing";
import Hackathon from "./pages/Hackathon";
import Projects from "./pages/Projects";
import SkillLearn from "./pages/SkillLearn";
import Careers from "./pages/Careers";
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
          <Route path="/subjects/data-science" element={<DataScience />} />
          <Route path="/subjects/cloud-computing" element={<CloudComputing />} />

          {/* Preserved subject entry points */}
          <Route path="/ds" element={<DsHub />} />
          <Route path="/cc" element={<CloudComputing />} />

          <Route path="/hackathon" element={<Hackathon />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skill-learn" element={<SkillLearn />} />
          <Route path="/careers" element={<Careers />} />

          {/* Old routes kept working */}
          <Route path="/skills" element={<Navigate to="/skill-learn" replace />} />
          <Route path="/career" element={<Navigate to="/careers" replace />} />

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
