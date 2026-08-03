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
import { db } from "./lib/firebase";
import { collection, doc, getDocs, setDoc, deleteDoc, getDoc } from "firebase/firestore";

import {
  initialProfileData,
  defaultProjects,
  defaultSkillCategories,
  defaultExperiences,
} from "./data/portfolioData";
import { ProfileData, Project, Language } from "./types";

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(initialProfileData);
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [isLoading, setIsLoading] = useState(true);

  const [lang, setLang] = useState<Language>("id");
  const [editorOpen, setEditorOpen] = useState(false);

  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    return localStorage.getItem("portfolio_admin_unlocked") === "true";
  });
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  // Fetch data from Firebase on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load Profile
        const profileDoc = await getDoc(doc(db, "portfolio", "profile"));
        if (profileDoc.exists()) {
          setProfile(profileDoc.data() as ProfileData);
        } else {
          await setDoc(doc(db, "portfolio", "profile"), initialProfileData);
        }

        // Load Projects
        const projectsSnap = await getDocs(collection(db, "projects"));
        if (projectsSnap.empty) {
          // Seed default projects if database is empty
          for (const p of defaultProjects) {
            await setDoc(doc(db, "projects", p.id), p);
          }
          setProjects(defaultProjects);
        } else {
          const loadedProjects = projectsSnap.docs.map((d) => d.data() as Project);
          setProjects(loadedProjects);
        }
      } catch (error) {
        console.error("Error loading from Firebase:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const handleLanguageToggle = () => {
    setLang((prev) => (prev === "id" ? "en" : "id"));
  };

  const handleAddProject = async (newProj: Project) => {
    try {
      await setDoc(doc(db, "projects", newProj.id), newProj);
      setProjects((prev) => [newProj, ...prev]);
    } catch (error) {
      console.error("Failed to add project:", error);
      alert("Gagal menyimpan proyek ke database.");
    }
  };

  const handleUpdateProject = async (updatedProj: Project) => {
    try {
      await setDoc(doc(db, "projects", updatedProj.id), updatedProj);
      setProjects((prev) => prev.map((p) => (p.id === updatedProj.id ? updatedProj : p)));
    } catch (error) {
      console.error("Failed to update project:", error);
      alert("Gagal mengupdate proyek di database.");
    }
  };

  const handleDeleteProject = async (projId: string) => {
    try {
      await deleteDoc(doc(db, "projects", projId));
      setProjects((prev) => prev.filter((p) => p.id !== projId));
    } catch (error) {
      console.error("Failed to delete project:", error);
      alert("Gagal menghapus proyek dari database.");
    }
  };

  const handleSaveProfile = async (updated: ProfileData) => {
    try {
      await setDoc(doc(db, "portfolio", "profile"), updated);
      setProfile(updated);
      setEditorOpen(false);
    } catch (error) {
      console.error("Failed to save profile:", error);
      alert("Gagal menyimpan profil ke database.");
    }
  };

  const handleResetProfile = async () => {
    try {
      await setDoc(doc(db, "portfolio", "profile"), initialProfileData);
      setProfile(initialProfileData);
      setEditorOpen(false);
    } catch (error) {
      console.error("Failed to reset profile:", error);
    }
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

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
