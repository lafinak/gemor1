import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import logoFull from "@assets/77462223-14a5-483d-870b-7252324d940a_1768230896495.jpg";

interface HeaderProps {
  currentPath?: string;
}

const navItems = [
  { label: "DOMOV", href: "/" },
  { label: "PRODUKTY", href: "/products" },
  { label: "TECHNOLÓGIE", href: "/technology" },
  { label: "DOKUMENTY", href: "/documents" },
  { label: "REFERENCIE", href: "/history" },
  { label: "KONTAKT", href: "/contact" },
];

export default function Header({ currentPath = "/" }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-14 gap-4">
          <Link href="/" className="flex items-center gap-4">
            <img src={logoFull} alt="GEMOR Fashion" className="h-8 w-auto invert brightness-0 invert" />
            <span className="hidden lg:block text-[10px] text-gray-400 font-medium tracking-tighter uppercase leading-none max-w-[180px]">
              Špeciálna konfekcia pre ozbrojené zložky a priemysel
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wider transition-colors ${
                  currentPath === item.href
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
                data-testid={`nav-link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="hidden md:flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
              data-testid="button-search"
            >
              HĽADAŤ <Search className="h-4 w-4" />
            </button>

            <Link href="/contact">
              <Button
                size="sm"
                className="hidden md:inline-flex bg-white text-black hover:bg-gray-100 text-xs font-medium tracking-wider"
                data-testid="button-contact-cta"
              >
                KONTAKTOVAŤ
              </Button>
            </Link>

            <Button
              size="icon"
              variant="ghost"
              className="md:hidden text-white hover:text-gray-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {searchOpen && (
          <div className="py-4 border-t border-gray-800">
            <input
              type="search"
              placeholder="Hľadať produkty..."
              className="w-full bg-gray-900 text-white px-4 py-3 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-600 placeholder-gray-500"
              data-testid="input-search"
              autoFocus
            />
          </div>
        )}
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <nav className="flex flex-col py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-6 py-3 text-sm font-medium tracking-wider ${
                  currentPath === item.href
                    ? "text-white bg-gray-900"
                    : "text-gray-400"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`mobile-nav-link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mx-6 mt-4"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Button
                className="w-full bg-white text-black hover:bg-gray-100 text-xs font-medium tracking-wider"
                data-testid="mobile-button-contact-cta"
              >
                KONTAKTOVAŤ
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
