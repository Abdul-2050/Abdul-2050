import Link from 'next/link';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

const footerLinks = [
  { title: 'Shop', links: ['New arrivals', 'Best sellers', 'Gift cards', 'Outlet'] },
  { title: 'Support', links: ['Help center', 'Shipping', 'Returns', 'Track order'] },
  { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] }
];

export const Footer = () => (
  <footer className="mt-24 border-t border-slate-100 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
    <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-4">
      <div>
        <p className="text-2xl font-heading font-bold">LuxeCommerce</p>
        <p className="mt-4 text-sm text-muted">Luxury WooCommerce experiences powered by Next.js.</p>
        <div className="mt-6 flex gap-3 text-slate-500">
          {[FaInstagram, FaTwitter, FaFacebook, FaLinkedin].map((Icon) => (
            <Link key={Icon.name} href="#" className="rounded-full border border-slate-200 p-2 text-lg transition hover:text-accent dark:border-slate-700">
              <Icon />
            </Link>
          ))}
        </div>
      </div>

      {footerLinks.map((column) => (
        <div key={column.title}>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-muted">{column.title}</h4>
          <ul className="mt-4 space-y-3 text-sm">
            {column.links.map((link) => (
              <li key={link}>
                <Link href="#" className="transition hover:text-accent">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted">Stay updated</h4>
        <p className="mt-4 text-sm text-muted">Subscribe for curated drops and insider-only releases.</p>
        <form
          className="mt-4 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <input type="email" placeholder="Email address" className="flex-1 rounded-full border border-slate-200 px-4 py-3 text-sm focus:border-accent focus:outline-none" />
          <button type="submit" className="rounded-full bg-primary px-5 py-3 text-sm text-white transition hover:bg-slate-900">
            Join
          </button>
        </form>
      </div>
    </div>

    <div className="mx-auto mt-12 flex w-full max-w-7xl flex-col gap-4 border-t border-slate-100 px-6 pt-6 text-xs text-muted dark:border-slate-800 md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} LuxeCommerce. Built for WooCommerce.</p>
      <div className="flex gap-4">
        <Link href="#">Privacy</Link>
        <Link href="#">Terms</Link>
        <Link href="#">Cookies</Link>
      </div>
    </div>
  </footer>
);
