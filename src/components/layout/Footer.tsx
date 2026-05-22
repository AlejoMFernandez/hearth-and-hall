import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="font-accent text-[10px] uppercase tracking-[0.3em] text-wood-700">
        {title}
      </h4>
      <ul className="mt-5 space-y-3 font-body text-[15px] text-wood-800">
        {children}
      </ul>
    </div>
  )
}

function InternalLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link
        to={to}
        className="transition-colors duration-300 hover:text-candle-500"
      >
        {children}
      </Link>
    </li>
  )
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <a
        href={href}
        className="transition-colors duration-300 hover:text-candle-500"
      >
        {children}
      </a>
    </li>
  )
}

/* Decorative wax seal — a circle with the H&H monogram. Pure SVG so it stays
 * crisp at any size. Animates a subtle pulse via CSS in later phases. */
function WaxSeal() {
  return (
    <svg
      width="68"
      height="68"
      viewBox="0 0 80 80"
      aria-hidden
      className="text-burgundy"
    >
      <circle cx="40" cy="40" r="36" fill="currentColor" opacity="0.9" />
      <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(244,234,213,0.35)" strokeWidth="0.8" />
      <text
        x="40"
        y="48"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', serif"
        fontStyle="italic"
        fontSize="30"
        fill="#f4ead5"
      >
        H&amp;H
      </text>
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 border-t border-wood-900/10 bg-parchment-50/60 sm:mt-32">
      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-20">
        {/* Top — manifesto + columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <p className="font-display text-4xl text-wood-900">
              Hearth <span className="amp">&amp;</span> Hall
            </p>
            <p className="mt-5 max-w-md font-body text-[15px] leading-relaxed text-wood-800">
              Furniture forged in a workshop that smells of pine smoke and
              beeswax. Each piece signed, dated, and sent on a slow road.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-10 md:col-span-7">
            <Column title="Halls">
              <InternalLink to="/category/thrones">Throne Room</InternalLink>
              <InternalLink to="/category/banquet-hall">Banquet Hall</InternalLink>
              <InternalLink to="/category/workshop">Workshop</InternalLink>
              <InternalLink to="/category/hearth">Hearth</InternalLink>
            </Column>

            <Column title="Workshop">
              <InternalLink to="/about">The Maker</InternalLink>
              <ExternalLink href="#">Commissions</ExternalLink>
              <ExternalLink href="#">Materials</ExternalLink>
              <ExternalLink href="#">Care &amp; Repair</ExternalLink>
            </Column>

            <Column title="Correspondence">
              <ExternalLink href="#">Letters</ExternalLink>
              <ExternalLink href="#">Instagram</ExternalLink>
              <ExternalLink href="#">Pinterest</ExternalLink>
            </Column>
          </div>
        </div>

        {/* Bottom — seal + colophon */}
        <div className="mt-20 flex flex-col items-center gap-4 border-t border-wood-900/10 pt-10 text-center">
          <WaxSeal />
          <p className="font-accent text-[10px] uppercase tracking-[0.32em] text-wood-700">
            Forged · Anno MMXXVI
          </p>
          <p className="font-body text-xs text-wood-700">
            © {year} Hearth &amp; Hall — A template by Alejo Fernandez
          </p>
        </div>
      </div>
    </footer>
  )
}
