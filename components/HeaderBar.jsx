
        import React from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Switch, Button, Tooltip } from "@heroui/react";
import { Link } from "react-router-dom";
import { MagnifyingGlassIcon, ChevronDownIcon, SunIcon, MoonIcon, UserIcon, Cog6ToothIcon, ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";
import NotificationBell from "./NotificationBell";
        export default function HeaderBar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [isDark, setIsDark] = React.useState(true);

  React.useEffect(() => {
  const root = document.documentElement;
  root.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark(v => !v);
        return (
            <Navbar maxWidth="xl" isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuOpen} className="sticky top-0 z-40 backdrop-blur-md bg-[var(--color-background)]/80 text-[var(--color-text)] border-b border-[var(--color-border)]">
    <NavbarContent justify="start">
    <NavbarMenuToggle className="text-[var(--color-text)] sm:hidden" />
    <NavbarBrand>
    <Link to="/" className="text-[var(--color-text)] font-bold text-lg">LifeKey App</Link>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent className="hidden sm:flex gap-4" justify="center">
    <NavbarItem>
    <Input
    aria-label="Global Search"
    placeholder="Search keys, categories..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    base: "w-80",
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarItem>
    </NavbarContent>

    <NavbarContent justify="end" className="gap-2">
    <NavbarItem>
    <Tooltip content={<span className="text-[var(--color-text)] text-xs">Toggle theme</span>}>
    <Switch
    isSelected={isDark}
    onValueChange={toggleTheme}
    size="sm"
    color="secondary"
    thumbIcon={({isSelected, className}) => isSelected ? <SunIcon className={`${className} text-[var(--color-text)]`} /> : <MoonIcon className={`${className} text-[var(--color-text)]`} />}
    />
    </Tooltip>
    </NavbarItem>
    <NavbarItem>
    <NotificationBell />
    </NavbarItem>
    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button className="rounded-xl bg-transparent hover:bg-[var(--color-primary)]/10 px-2">
    <div className="flex items-center gap-2">
    <Avatar name="EL" className="w-7 h-7" />
    <ChevronDownIcon className="w-4 h-4 text-[var(--color-text)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User Menu" classNames={{
    base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]",
    item: "text-[var(--color-text)] text-sm data-[hover=true]:bg-[var(--color-primary)]/10"
    }}>
    <DropdownItem key="profile" startContent={<UserIcon className="w-4 h-4 text-[var(--color-text)]" />}>Profile</DropdownItem>
    <DropdownItem key="settings" startContent={<Cog6ToothIcon className="w-4 h-4 text-[var(--color-text)]" />}>Settings</DropdownItem>
    <DropdownItem key="logout" color="danger" startContent={<ArrowRightOnRectangleIcon className="w-4 h-4 text-[var(--color-text)]" />}>Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    </NavbarContent>

    <NavbarMenu className="bg-[var(--color-background)]/90 backdrop-blur-md border-t border-[var(--color-border)]">
    <NavbarMenuItem>
    <Link to="/" className="text-[var(--color-text)]">Home</Link>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <Link to="/keys" className="text-[var(--color-text)]">Keys</Link>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <Link to="/categories" className="text-[var(--color-text)]">Categories</Link>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <Link to="/audit" className="text-[var(--color-text)]">Audit</Link>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <Link to="/settings" className="text-[var(--color-text)]">Settings</Link>
    </NavbarMenuItem>
    </NavbarMenu>
    </Navbar>
        );
        }
