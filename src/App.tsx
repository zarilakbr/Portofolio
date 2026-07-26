import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ContactSection } from "./components/ContactSection";
import { PortfolioEditorModal } from "./components/PortfolioEditorModal";
import { AdminLoginModal } from "./components/AdminLoginModal";
import { Footer } from "./components/Footer";

import {
  initialProfileData,
  defaultProjects,
  defaultSkillCategories,
  defaultExperiences,
} from "./data/portfolioData";
import { ProfileData, Project, Language } from "./types";

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    const saved = localStorage.getItem("portfolio_profile_v5");
    return saved ? JSON.parse(saved) : initialProfileData;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem("portfolio_projects_v5");
    return saved ? JSON.parse(saved) : defaultProjects;
  });

  const [lang, setLang] = useState<Language>("id");
  const [editorOpen, setEditorOpen] = useState(false);

  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    return localStorage.getItem("portfolio_admin_unlocked") === "true";
  });
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  // Save profile state to localStorage
  useEffect(() => {
    localStorage.setItem("portfolio_profile_v5", JSON.stringify(profile));
  }, [profile]);

  // Save projects state to localStorage
  useEffect(() => {
    localStorage.setItem("portfolio_projects_v5", JSON.stringify(projects));
  }, [projects]);

  const handleLanguageToggle = () => {
    setLang((prev) => (prev === "id" ? "en" : "id"));
  };

  const handleAddProject = (newProj: Project) => {
    setProjects((prev) => [newProj, ...prev]);
  };

  const handleUpdateProject = (updatedProj: Project) => {
    setProjects((prev) => prev.map((p) => (p.id === updatedProj.id ? updatedProj : p)));
  };

  const handleDeleteProject = (projId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projId));
  };

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    setEditorOpen(false);
  };

  const handleResetProfile = () => {
    setProfile(initialProfileData);
    setProjects(defaultProjects);
    localStorage.removeItem("portfolio_profile_v5");
    localStorage.removeItem("portfolio_projects_v5");
    setEditorOpen(false);
  };

  const handleAdminUnlock = () => {
    setIsAdminUnlocked(true);
    localStorage.setItem("portfolio_admin_unlocked", "true");
  };

  const handleAdminLock = () => {
    setIsAdminUnlocked(false);
    localStorage.removeItem("portfolio_admin_unlocked");
    setEditorOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 antialiased">
      {/* Navigation Header */}
      <Navbar
        profile={profile}
        lang={lang}
        onLanguageToggle={handleLanguageToggle}
        onOpenEditor={() => setEditorOpen(true)}
        isAdminUnlocked={isAdminUnlocked}
        onOpenAdminLogin={() => setAdminModalOpen(true)}
        onLockAdmin={handleAdminLock}
      />

      {/* Main Content Sections */}
      <main className="relative">
        <Hero
          profile={profile}
          lang={lang}
          onDownloadResume={() => {
            const element = document.querySelector("#pengalaman");
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }}
          onUpdateAvatar={(newUrl) => {
            setProfile((prev) => ({ ...prev, avatarUrl: newUrl }));
          }}
          onOpenEditor={() => setEditorOpen(true)}
          isAdminUnlocked={isAdminUnlocked}
        />

        <ProjectsSection
          projects={projects}
          lang={lang}
          onAddProject={handleAddProject}
          onUpdateProject={handleUpdateProject}
          onDeleteProject={handleDeleteProject}
          isAdminUnlocked={isAdminUnlocked}
        />

        <SkillsSection
          categories={defaultSkillCategories}
          lang={lang}
        />

        <ExperienceSection
          experiences={defaultExperiences}
          profile={profile}
          lang={lang}
        />

        <ContactSection
          profile={profile}
          lang={lang}
        />
      </main>

      {/* Footer */}
      <Footer profile={profile} />

      {/* Profile Live Customizer Modal */}
      <PortfolioEditorModal
        isOpen={editorOpen}
        profile={profile}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
        onClose={() => setEditorOpen(false)}
      />

      {/* Admin Verification Modal */}
      <AdminLoginModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        onUnlock={handleAdminUnlock}
        lang={lang}
      />
    </div>
  );
}
