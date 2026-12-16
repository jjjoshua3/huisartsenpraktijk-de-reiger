import { Link } from "@tanstack/react-router";
import { practice } from "@/content/practice";

export function SiteFooter() {
  return (
    <footer className="bg-pine-deep text-paper">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <p className="text-lg font-bold">{practice.name}</p>
          <p className="mt-3">
            {practice.street}
            <br />
            {practice.postalCode} {practice.city}
          </p>
          <p className="mt-3 text-lime">{practice.place}</p>
        </div>
        <div>
          <p className="font-bold">Overdag</p>
          <a className="mt-2 inline-flex text-2xl font-bold" href={`tel:${practice.phoneTel}`}>
            {practice.phoneDisplay}
          </a>
          <p className="mt-2">Spoed: toets 1. Levensgevaar: 112.</p>
          <a className="mt-3 inline-flex underline decoration-lime underline-offset-4" href={`mailto:${practice.email}`}>
            {practice.email}
          </a>
        </div>
        <div>
          <p className="font-bold">Avond, nacht en weekend</p>
          <a className="mt-2 inline-flex text-2xl font-bold text-lime" href={`tel:${practice.hapPhoneTel}`}>
            {practice.hapPhoneDisplay}
          </a>
          <p className="mt-2">
            {practice.hapName}
            <br />
            {practice.hapAddress}
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-5 text-sm md:flex-row md:items-center md:justify-between md:px-6">
          <p>© {new Date().getFullYear()} {practice.name}</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Voettekst">
            <Link to="/links" className="underline decoration-lime/70 underline-offset-4">
              Handige links
            </Link>
            <Link to="/kwaliteit" className="underline decoration-lime/70 underline-offset-4">
              Privacy en klachten
            </Link>
            <a
              href={practice.hapUrl}
              className="underline decoration-lime/70 underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              Spoedpost Utrecht Stad
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
