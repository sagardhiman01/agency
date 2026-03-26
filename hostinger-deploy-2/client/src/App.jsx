import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import ServicesPage from "./pages/ServicesPage";
import ExperiencePage from "./pages/ExperiencePage";
import ContactPage from "./pages/ContactPage";
import AdminDashboard from "./components/AdminDashboard";
import ClientPortal from "./components/ClientPortal";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin & Portal — standalone (no shared layout) */}
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/portal/*" element={<ClientPortal />} />

        {/* Public site — wrapped in Layout (Navbar + Footer) */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
