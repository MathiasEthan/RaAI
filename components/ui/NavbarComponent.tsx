"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { IconMoon, IconSun } from "@tabler/icons-react";


export function NavbarComponent() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    {
      name: "Today",
      link: "/today",
    },
    {
      name: "Dashboard",
      link: "/dashboard",
    },
    {
      name: "Journal",
      link: "/journal",
    },
    {
      name: "Exercises",
      link: "/exercise",
    },
    {
      name: "Community",
      link: "/community-wellness"
    },
    {
      name:"Mood Chat",
      link:"/moodindex"
    }, 
    {
      name: "Rewriter",
      link: "/collab-rewriter"
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={mounted && resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
    >
      {mounted && resolvedTheme === "dark" ? (
        <IconSun aria-hidden="true" className="h-4 w-4" />
      ) : (
        <IconMoon aria-hidden="true" className="h-4 w-4" />
      )}
    </button>
  );

  return (
    <div className="relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <div className="relative z-20 flex items-center gap-2 shrink-0">
            {themeButton}
            <NavbarButton as={Link} variant="secondary" href="/login">Login</NavbarButton>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <div className="flex items-center gap-1">
              {themeButton}
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </div>
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => {
              const isActive = pathname === item.link;
              return (
                <Link
                  key={`mobile-link-${idx}`}
                  href={item.link}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`relative rounded-md px-2 py-1 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="block">{item.name}</span>
                </Link>
              );
            })}
            <div className="flex w-full flex-col gap-4">
              
              <NavbarButton
                as={Link}
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="w-full"
              >
                Login
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}