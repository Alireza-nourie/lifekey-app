
        import React from "react";
import { Listbox, ListboxItem, Badge, Card, CardBody } from "@heroui/react";
import { NavLink, useLocation } from "react-router-dom";
import { HomeIcon, KeyIcon, TagIcon, DocumentMagnifyingGlassIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
        export default function SidebarNav({ item }) {
  const location = useLocation();
  const projectName = "LifeKey App";
  const navItems = [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/keys", label: "Keys", icon: KeyIcon },
  { to: "/categories", label: "Categories", icon: TagIcon },
  { to: "/audit", label: "Audit", icon: DocumentMagnifyingGlassIcon },
  { to: "/settings", label: "Settings", icon: Cog6ToothIcon }
  ];

  const selectedKeys = new Set([navItems.find(n => location.pathname === n.to)?.to || "/"]);
  const handleSelect = () => {};
        return (
            <aside className="h-full w-64 bg-[var(--color-surface)] border-r border-[var(--color-border)] p-4 flex flex-col gap-4">
    <Card className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl shadow-primary">
    <CardBody className="p-4">
    <div className="flex items-center gap-2">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
    <HomeIcon className="w-5 h-5 text-[var(--color-primary)]" />
    </div>
    <h2 className="text-[var(--color-text)] font-bold text-lg">{projectName}</h2>
    </div>
    <p className="text-[var(--color-text)]/80 text-xs mt-1">Securely manage your life keys</p>
    </CardBody>
    </Card>

    <nav className="flex-1">
    <Listbox aria-label="Sidebar Navigation" selectedKeys={selectedKeys} onSelectionChange={handleSelect} className="gap-1">
    {navItems.map((item) => (
    <ListboxItem key={item.to} className="rounded-xl p-0 data-[hover=true]:bg-[var(--color-primary)]/10">
    <NavLink to={item.to} activeClassName="bg-[var(--color-primary)]/15" className={({isActive}) => `flex items-center gap-3 px-3 py-2 rounded-xl transition-colors ${isActive ? 'bg-[var(--color-primary)]/15' : 'hover:bg-[var(--color-primary)]/10'}`}>
    <item.icon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-sm">{item.label}</span>
    {item.badge && (
    <Badge content={item.badge} color="warning" className="ml-auto"/>
    )}
    </NavLink>
    </ListboxItem>
    ))}
    </Listbox>
    </nav>

    <Card className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4">
    <p className="text-[var(--color-text)] text-sm font-semibold">Tip</p>
    <p className="text-[var(--color-text)]/80 text-xs mt-1">Use categories to keep keys organized.</p>
    </CardBody>
    </Card>
    </aside>
        );
        }
