import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20 absolute  w-full">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Logo + Description */}
        <div>
          <h2 className="text-2xl font-bold text-fuchsia-400">MyStore</h2>
          <p className="mt-3 text-gray-400">
            Best place to find amazing products with great prices.
          </p>
        </div>

        {/* Links */}
        <div className="">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link className="hover:text-white cursor-pointer" href={"/"}>Home</Link></li>
            <li><Link className="hover:text-white cursor-pointer" href={""}>Products</Link></li>
            <li><Link className="hover:text-white cursor-pointer" href={""}>About</Link></li>
            <li><Link className="hover:text-white cursor-pointer" href={""}>Contact</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <i className="fa-brands fa-facebook hover:text-fuchsia-400 cursor-pointer"></i>
            <i className="fa-brands fa-instagram hover:text-fuchsia-400 cursor-pointer"></i>
            <i className="fa-brands fa-twitter hover:text-fuchsia-400 cursor-pointer"></i>
            <i className="fa-brands fa-linkedin hover:text-fuchsia-400 cursor-pointer"></i>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-500">
        © 2026 MyStore. All rights reserved.
      </div>
    </footer>
  );
}