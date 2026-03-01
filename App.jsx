
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Keys from "./pages/Keys";
import Addkey from "./pages/Addkey";
import Keydetail from "./pages/Keydetail";
import Categories from "./pages/Categories";
import Managecategories from "./pages/Managecategories";
import Audit from "./pages/Audit";
import Settings from "./pages/Settings";
import Profilesettings from "./pages/Profilesettings";
import Securitysettings from "./pages/Securitysettings";
import Notificationsettings from "./pages/Notificationsettings";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/keys" element={<Keys />} />
      <Route path="/keys/add" element={<Addkey />} />
      <Route path="/keys/:id" element={<Keydetail />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/categories/manage" element={<Managecategories />} />
      <Route path="/audit" element={<Audit />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings/profile" element={<Profilesettings />} />
      <Route path="/settings/security" element={<Securitysettings />} />
      <Route path="/settings/notifications" element={<Notificationsettings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
