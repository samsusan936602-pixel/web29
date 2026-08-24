"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useCartStore } from "@/lib/stores/cart-store";

const shopLinks = [
  { href: "/shop/starter-kits", label: "Starter Kits" },
  { href: "/shop/fermentation", label: "Fermentation" },
  { href: "/shop/testing-tools", label: "Testing Tools" },
  { href: "/shop/bottling-accessories", label: "Bottling Accessories" },
  { href: "/shop/cleaning-tools", label: "Cleaning Tools" },
];

const subscribeToClient = () => () => {};

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const hydrated = useSyncExternalStore(subscribeToClient, () => true, () => false);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const openCart = useCartStore((state) => state.openCart);
  const isPaperHeader = pathname === "/" && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function closeMenus() {
    setMobileOpen(false);
    setShopOpen(false);
    setSearchOpen(false);
  }

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchQuery.trim();

    if (!query) return;

    router.push(`/shop?search=${encodeURIComponent(query)}`);
    setSearchQuery("");
    closeMenus();
  }

  const headerTone = isPaperHeader
    ? "border-[#CFC6B8] bg-[#F3EEE3]/95 text-[#172B31]"
    : "border-[#31474C] bg-[#10262C]/96 text-[#F4EDDF]";

  const activeLink = "text-[#A9472B]";
  const inactiveLink = isPaperHeader
    ? "text-[#31444A] hover:text-[#A9472B]"
    : "text-[#D6DEDA] hover:text-[#E78A68]";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${headerTone}`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <Link href="/" onClick={closeMenus} className="group leading-none">
            <span className="font-serif text-[22px] tracking-[-0.035em]">
              BrewCraft
            </span>
            <span className="ml-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A9472B]">
              Lab
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <div
              className="relative"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button
                type="button"
                aria-expanded={shopOpen}
                aria-haspopup="menu"
                onClick={() => setShopOpen((open) => !open)}
                className={`inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  pathname.startsWith("/shop") ? activeLink : inactiveLink
                }`}
              >
                Equipment
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${shopOpen ? "rotate-180" : ""}`}
                />
              </button>

              {shopOpen && (
                <div className="absolute left-0 top-full w-72 pt-6">
                  <div className="border border-[#40555A] bg-[#10262C] p-2 shadow-2xl">
                    <Link
                      href="/shop"
                      onClick={closeMenus}
                      className="flex items-center justify-between border-b border-[#33484D] px-4 py-3 text-sm font-bold text-[#F4EDDF] transition-colors hover:bg-[#17363C] hover:text-[#E78A68]"
                    >
                      All equipment
                      <span className="font-mono text-[10px] text-[#98A8A5]">
                        100
                      </span>
                    </Link>
                    {shopLinks.map((link, index) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenus}
                        className="flex items-center justify-between px-4 py-3 text-sm text-[#C2CDCA] transition-colors hover:bg-[#17363C] hover:text-[#F4EDDF]"
                      >
                        {link.label}
                        <span className="font-mono text-[9px] text-[#718480]">
                          0{index + 1}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/shop/starter-kits"
              className={`text-[12px] font-bold uppercase tracking-[0.12em] transition-colors ${
                pathname === "/shop/starter-kits" ? activeLink : inactiveLink
              }`}
            >
              Starter Kits
            </Link>
            <Link
              href="/learn"
              className={`text-[12px] font-bold uppercase tracking-[0.12em] transition-colors ${
                pathname.startsWith("/learn") ? activeLink : inactiveLink
              }`}
            >
              Learn
            </Link>
            <Link
              href="/about"
              className={`text-[12px] font-bold uppercase tracking-[0.12em] transition-colors ${
                pathname === "/about" ? activeLink : inactiveLink
              }`}
            >
              Our Method
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              className={`flex h-10 w-10 items-center justify-center transition-colors ${inactiveLink}`}
              aria-label="Search"
              aria-expanded={searchOpen}
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <Link
              href="/account"
              className={`hidden h-10 w-10 items-center justify-center transition-colors sm:flex ${inactiveLink}`}
              aria-label="Account"
            >
              <User className="h-[18px] w-[18px]" />
            </Link>
            <button
              type="button"
              onClick={openCart}
              className={`relative flex h-10 w-10 items-center justify-center transition-colors ${inactiveLink}`}
              aria-label="Cart"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {hydrated && totalItems > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center bg-[#A9472B] px-1 text-[9px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className={`flex h-10 w-10 items-center justify-center lg:hidden ${inactiveLink}`}
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-[#40555A] bg-[#10262C]">
            <form
              onSubmit={handleSearch}
              className="relative mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-10"
            >
              <Search className="absolute left-8 top-1/2 h-4 w-4 -translate-y-1/2 text-[#829491] sm:left-10 lg:left-14" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search vessels, testing tools, cleaning gear…"
                className="w-full border border-[#40555A] bg-[#17363C] py-3 pl-11 pr-24 text-sm text-[#F4EDDF] placeholder:text-[#829491] focus:border-[#E78A68] focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-8 top-1/2 -translate-y-1/2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#E78A68] sm:right-10 lg:right-14"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#40555A] bg-[#10262C] px-4 py-5 text-[#F4EDDF] lg:hidden"
          >
            <div className="mx-auto grid max-w-[1440px] gap-1">
              <Link
                href="/shop"
                onClick={closeMenus}
                className="border-b border-[#2F464B] px-2 py-3 text-sm font-bold"
              >
                All equipment
              </Link>
              {shopLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenus}
                  className="flex items-center justify-between px-2 py-2.5 text-sm text-[#B9C6C2]"
                >
                  {link.label}
                  <span className="font-mono text-[9px] text-[#718480]">
                    0{index + 1}
                  </span>
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 border-t border-[#2F464B] pt-3">
                <Link href="/learn" onClick={closeMenus} className="px-2 py-3 text-sm">
                  Learn
                </Link>
                <Link href="/about" onClick={closeMenus} className="px-2 py-3 text-sm">
                  Our Method
                </Link>
                <Link href="/community" onClick={closeMenus} className="px-2 py-3 text-sm">
                  Community
                </Link>
                <Link href="/account" onClick={closeMenus} className="px-2 py-3 text-sm">
                  Account
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>
      <div className="h-[76px]" />
    </>
  );
}
