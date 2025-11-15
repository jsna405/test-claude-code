'use client';

export default function Footer() {
  const links = [
    { name: 'About', href: '#about' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
    { name: 'Instagram', href: 'https://instagram.com/motiveworks' },
  ];

  return (
    <footer className="px-6 md:px-12 py-16 bg-section-gray border-t border-neon-green/20">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Logo */}
        <h3 className="font-[var(--font-logo)] text-[clamp(2rem,6vw,3.5rem)] leading-none">
          MotiveWorks
        </h3>

        {/* Tagline */}
        <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-gray">
          We don't make goods. We craft your motive.
        </p>

        {/* Links */}
        <nav className="flex flex-wrap gap-6 md:gap-8 text-[clamp(0.875rem,2vw,1rem)] font-medium">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-white hover:text-neon-green transition-colors duration-300 cursor-hover relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-neon-green transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-sm text-dark-text-gray pt-8">
          © 2025 MotiveWorks. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
