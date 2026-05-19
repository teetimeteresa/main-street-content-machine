import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-navy-900 pb-8 pt-14 text-navy-300">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link href="/" className="mb-4 inline-block text-xl font-bold text-white">
              🏪 Main Street Content Machine
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-navy-300">
              Automated monthly marketing kits for businesses that make Main Street special.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-white">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/pricing" className="transition hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/free-generator" className="transition hover:text-white">
                  Free Generator
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="transition hover:text-white">
                  Quiz
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-white">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/faq" className="transition hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition hover:text-white">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-white">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-navy-700 pt-6 text-center text-xs text-navy-400">
          © {currentYear} Main Street Content Machine · Built for busy local business owners.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
