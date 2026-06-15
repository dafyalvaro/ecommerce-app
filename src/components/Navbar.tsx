"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingCart, User, Menu, X, Package } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (session?.user) {
      fetch("/api/cart")
        .then((r) => r.json())
        .then((data) => {
          if (Array.isArray(data)) setCartCount(data.length);
        })
        .catch(() => {});
    } else {
      setCartCount(0);
    }
  }, [session]);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600">
            <Package className="w-6 h-6" />
            <span>TokoKita</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-600 hover:text-indigo-600 transition-colors">
              Produk
            </Link>
            {session?.user && (
              <Link href="/orders" className="text-gray-600 hover:text-indigo-600 transition-colors">
                Pesanan
              </Link>
            )}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            {session?.user ? (
              <>
                <Link href="/cart" className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors">
                  <ShoppingCart className="w-6 h-6" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-gray-500" />
                  <span className="text-sm text-gray-700">{session.user.name}</span>
                </div>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-sm px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm text-gray-600 hover:text-indigo-600 transition-colors">
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="text-sm px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-3">
          <Link href="/" className="block text-gray-700 hover:text-indigo-600" onClick={() => setMenuOpen(false)}>
            Produk
          </Link>
          {session?.user && (
            <>
              <Link href="/cart" className="flex items-center gap-2 text-gray-700 hover:text-indigo-600" onClick={() => setMenuOpen(false)}>
                <ShoppingCart className="w-5 h-5" />
                Keranjang {cartCount > 0 && `(${cartCount})`}
              </Link>
              <Link href="/orders" className="block text-gray-700 hover:text-indigo-600" onClick={() => setMenuOpen(false)}>
                Pesanan Saya
              </Link>
              <button
                onClick={() => { signOut({ callbackUrl: "/" }); setMenuOpen(false); }}
                className="block w-full text-left text-gray-700 hover:text-red-600"
              >
                Keluar
              </button>
            </>
          )}
          {!session?.user && (
            <>
              <Link href="/login" className="block text-gray-700 hover:text-indigo-600" onClick={() => setMenuOpen(false)}>
                Masuk
              </Link>
              <Link href="/register" className="block text-gray-700 hover:text-indigo-600" onClick={() => setMenuOpen(false)}>
                Daftar
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
