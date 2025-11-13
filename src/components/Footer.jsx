import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-bold text-white">Impulse — Reimagined</h4>
          <p className="mt-2 text-sm">Made with love. Indian beans, global vibes.</p>
        </div>
        <div>
          <h5 className="font-semibold">Links</h5>
          <ul className="mt-2 text-sm space-y-1">
            <li>Privacy Policy</li>
            <li>Shipping & Returns</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold">Subscribe</h5>
          <p className="mt-2 text-sm">Get offers and stories in your inbox.</p>
          <div className="mt-3 flex gap-2">
            <input className="px-3 py-2 rounded-md text-sm text-black" placeholder="your email" />
            <button className="px-3 py-2 bg-amber-400 rounded-md font-semibold text-black">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 text-xs text-gray-500">© {new Date().getFullYear()} Impulse — Reimagined. All rights reserved.</div>
    </footer>
  );
}
