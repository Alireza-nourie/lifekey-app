
        import React from "react";
import HeaderBar from "./HeaderBar";
import SidebarNav from "./SidebarNav";
        export default function Layout({ children }) {
        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
    <div className="flex h-screen overflow-hidden">
    <div className="hidden md:block">
    <SidebarNav />
    </div>
    <div className="flex-1 flex flex-col min-w-0">
    <HeaderBar />
    <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 bg-[var(--color-background)]">
    {children}
    </main>
    </div>
    </div>
    </div>
        );
        }
