import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { formatDate, news, patientActions, practice, team } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Huisartsenpraktijk De Reiger",
      "Huisartsenpraktijk De Reiger aan de Bloemstraat 65 in Utrecht Oost. Overdag 030 251 61 41. Avond, nacht en weekend: Huisartsenpost Stad Utrecht, 088 130 9670.",
    ),
  component: Home,
});

function Home() {
  const doctors = team.filter((person) => person.group === "Huisartsen").slice(0, 4);
  const latest = news.slice(0, 3);

  return (
    <>
      <section>
        <img
          src="/media/praktijk/park-vijver-fietsen.jpg"
          alt="Wilhelminapark bij Huisartsenpraktijk De Reiger: vijver, bomen en fietsen"
          className="h-[52vh] min-h-[260px] w-full object-cover object-center lg:h-[68vh]"
        />
        <Container className="py-8 md:py-12">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-lg text-muted">{practice.place}</p>
              <h1 className="mt-2 max-w-xl text-4xl leading-none font-bold sm:text-5xl lg:text-6xl">
                Huisartsenpraktijk
                <br />
                De Reiger
              </h1>
              <p className="mt-5 max-w-lg text-xl leading-snug">
                Een duopraktijk aan de Bloemstraat. U houdt uw eigen huisarts.
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lg">
                {practice.street}
                <br />
                {practice.postalCode} {practice.city}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={practice.portal}
                  className="inline-flex min-h-12 items-center justify-center bg-pine px-5 font-bold text-paper"
                  target="_blank"
                  rel="noreferrer"
                >
                  Patiëntenportaal
                </a>
                <a
                  href={`tel:${practice.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center bg-mint px-5 font-bold text-paper"
                >
                  Bel {practice.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="grid lg:grid-cols-2" aria-label="Het Wilhelminapark">
        <figure>
          <img
            src="/media/praktijk/interieur-1.jpg"
            alt="Vijver met fontein in het Wilhelminapark"
            className="h-72 w-full object-cover lg:h-full lg:min-h-[420px]"
          />
        </figure>
        <figure>
          <img
            src="/media/praktijk/speelweide.jpg"
            alt="Speelweide en bomen bij de praktijk"
            className="h-72 w-full object-cover lg:h-full lg:min-h-[420px]"
          />
        </figure>
      </section>

      <section className="bg-paper" aria-labelledby="helpen">
        <Container className="py-14 md:py-20">
          <h2 id="helpen" className="max-w-3xl text-4xl font-bold md:text-5xl">
            Waar kunnen we u mee helpen?
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {patientActions.map((action, index) => {
              const tone = ["bg-mint-soft", "bg-oak", "bg-lime", "bg-pine-soft"][index] ?? "bg-surface";
              return (
                <li key={action.id} className={tone}>
                  <a
                    href={action.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block px-6 py-8 md:px-8"
                  >
                    <span className="block text-2xl font-bold">{action.title}</span>
                    <span className="mt-3 block max-w-md text-ink">{action.text}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-lime text-ink" aria-labelledby="zelftriage">
        <Container className="grid items-end gap-8 py-14 md:grid-cols-12 md:py-16">
          <div className="md:col-span-8">
            <h2 id="zelftriage" className="max-w-3xl text-4xl font-bold md:text-5xl">
              Twijfelt u of u naar de dokter moet?
            </h2>
            <p className="mt-4 max-w-xl text-xl leading-snug">
              Op Moet ik naar de dokter beantwoordt u een paar korte vragen. U krijgt advies, zodat u weet wat u moet doen en niet onnodig wacht.
            </p>
            <p className="mt-3 max-w-xl">
              Dit is de openbare zelftriage. Uw antwoorden komen niet vanzelf bij deze praktijk binnen. Voor een afspraak gebruikt u het patiëntenportaal of u belt. Bij levensgevaar belt u 112.
            </p>
          </div>
          <div className="md:col-span-4">
            <a
              href="https://www.moetiknaardedokter.nl/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center bg-pine px-6 text-xl font-bold text-paper"
            >
              Start de zelftriage
              <span className="sr-only"> (opent in een nieuw venster)</span>
            </a>
          </div>
        </Container>
      </section>

      <section aria-label="Bereikbaarheid">
        <Container className="grid gap-3 py-12 md:grid-cols-3 md:py-16">
          <div className="bg-mint px-6 py-8 text-paper">
            <h2 className="text-lg font-bold">Overdag</h2>
            <p className="mt-4 text-3xl font-bold">07.45 tot 17.00</p>
            <a className="mt-3 inline-flex text-2xl font-bold" href={`tel:${practice.phoneTel}`}>
              {practice.phoneDisplay}
            </a>
            <p className="mt-2">Werkdagen. Spoed: toets 1.</p>
          </div>
          <div className="bg-oak px-6 py-8">
            <h2 className="text-lg font-bold text-oak-deep">Telefonisch spreekuur</h2>
            <p className="mt-4 text-3xl font-bold">8.00–10.30 en 13.00–16.00</p>
            <p className="mt-3 max-w-xs">
              Daarbuiten, tot sluitingstijd, zijn wij alleen bereikbaar voor spoed die niet tot de volgende dag kan wachten.
            </p>
          </div>
          <div className="bg-pine px-6 py-8 text-paper">
            <h2 className="text-lg font-bold">Avond, nacht en weekend</h2>
            <a className="mt-4 inline-flex text-3xl font-bold text-lime" href={`tel:${practice.hapPhoneTel}`}>
              {practice.hapPhoneDisplay}
            </a>
            <p className="mt-3 max-w-xs">
              {practice.hapName}. {practice.hapAddress}.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-mint-soft" aria-labelledby="huisartsen">
        <Container className="py-14 md:py-20">
          <h2 id="huisartsen" className="text-4xl font-bold md:text-5xl">
            Uw huisartsen
          </h2>
          <p className="mt-4 max-w-xl text-xl">
            Marieke van Rijnsoever en Hester ten Dam zijn samen praktijkhouder. Arja Kleijkamp en Sanne van den Berg horen bij het team.
          </p>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {doctors.map((person) => (
              <li key={person.name}>
                <Link to="/team" className="block">
                  <img src={person.photo} alt="" className="aspect-square w-full object-cover object-top bg-surface" />
                  <span className="mt-4 block text-xl font-bold leading-tight">{person.name}</span>
                  <span className="mt-1 block text-muted">{person.role}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12">
            <Link to="/team" className="font-bold underline decoration-signal decoration-2 underline-offset-4">
              Het hele team
            </Link>
          </p>
        </Container>
      </section>

      <section aria-labelledby="nieuws-kop">
        <Container className="py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="nieuws-kop" className="text-4xl font-bold md:text-5xl">
              Nieuws
            </h2>
            <Link to="/nieuws" className="font-bold underline decoration-signal decoration-2 underline-offset-4">
              Alle berichten
            </Link>
          </div>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {latest.map((item) => (
              <li key={item.slug}>
                <Link to="/nieuws/$slug" params={{ slug: item.slug }} className="block py-6">
                  <span className="text-muted">{formatDate(item.date)}</span>
                  <span className="mt-1 block text-2xl font-bold">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
