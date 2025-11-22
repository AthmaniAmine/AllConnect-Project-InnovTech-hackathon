import React from "react";

export function Footer() {
  return (
    <footer
      className="bg-gradient-to-br from-blue-600 to-blue-700 text-white mt-12 "
      role="contentinfo"
    >
      <div className="container flex flex-col items-center  mx-auto px-6 py-12">
        <div className="w-full grid grid-cols-1 ml-20 md:grid-cols-3 gap-6 md:gap-12">
          {/* Column 1 */}
          <nav className="flex flex-col gap-3">
            <a className="hover:underline text-sm" href="#features">
              Features
            </a>
            <a className="hover:underline text-sm" href="#pricing">
              Pricing
            </a>
          </nav>

          {/* Column 2 */}
          <nav className="flex flex-col gap-3">
            <a className="hover:underline text-sm" href="#docs">
              Docs
            </a>
            <a className="hover:underline text-sm" href="#support">
              Support
            </a>
          </nav>

          {/* Column 3 */}
          <nav className="flex flex-col gap-3">
            <a className="hover:underline text-sm" href="#terms">
              Terms of Service
            </a>
            <a className="hover:underline text-sm" href="#privacy">
              Privacy Policy
            </a>
          </nav>
        </div>

        <div className="mt-10 border-white/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <a
            className="text-sm text-blue-100 hover:underline"
            href="#accessibility"
          >
            Accessibility Statement
          </a>
          <p className="text-sm text-blue-100">
            © {new Date().getFullYear()} SignConnect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
