import "./globals.css";
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "BizPro | Smart Business Solutions",
  description: "Professional Business Website built with Next.js 15 + Tailwind CSS",
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 min-h-screen flex flex-col">
        {/* Navbar */}
        <header className="bg-white shadow-md sticky top-0 z-50">
          <nav className="container mx-auto flex justify-between items-center p-5">
            <h1 className="text-2xl font-bold text-blue-600">BizPro</h1>
            <ul className="flex gap-8 font-medium">
              <li>
                <Link href="/" className="hover:text-blue-600 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600 transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* Page Content */}
        <main className="flex-grow container mx-auto px-4 py-10">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-10">
          <p>
            © {new Date().getFullYear()} BizPro. All Rights Reserved.
          </p>
        </footer>
      </body>
    </html>
  );
};

export default Layout;
