import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { practice } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/praktijk")({
  head: () =>
    pageHead(
      "Praktijkinformatie",
      "Spreekuur, herhaalrecepten, visites, inschrijving en medisch dossier van Huisartsenpraktijk De Reiger.",
    ),
  component: Praktijk,
});

function Praktijk() {
  return (
    <>
      <Container className="pt-12 md:pt-16">
        <p className="text-lg text-muted">Praktijkinformatie</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-bold md:text-6xl">Hoe de praktijk werkt</h1>
        <p className="mt-5 max-w-2xl text-xl">
          De praktijk is het hele jaar open, ook tijdens de schoolvakanties. Is uw eigen huisarts met vakantie, dan helpt een waarnemer of dokter B. van de Berg.
        </p>
      </Container>

      <figure className="mt-10">
        <img
          src="/media/praktijk/interieur-1.jpg"
          alt="Vijver met fontein in het Wilhelminapark, om de hoek van de Bloemstraat"
          className="h-64 w-full object-cover object-center md:h-96"
        />
      </figure>

      <Container className="pb-12 md:pb-16">
      <div className="mt-12 grid gap-3 md:grid-cols-2">
        <article id="afspraak" className="bg-surface px-6 py-8 md:px-8">
          <h2 className="text-3xl font-bold">Afspraak maken</h2>
          <div className="prose-practice mt-4 max-w-prose">
            <p>
              Het spreekuur is op iedere werkdag. U maakt altijd vooraf een afspraak. Bel op werkdagen tussen 08.00 en 10.30 uur en tussen 13.00 en 16.00 uur, of gebruik het patiëntenportaal.
            </p>
            <p>
              Tussen 10.30 en 13.00 uur en tussen 16.00 en 17.00 uur zijn we alleen bereikbaar voor spoed: zaken die niet tot de volgende dag kunnen wachten.
            </p>
            <p>
              De assistente vraagt naar de reden van uw contact. Zij is daartoe opgeleid en schat de aard en spoedeisendheid in. Net als de huisarts gaat zij vertrouwelijk met uw informatie om.
            </p>
            <p>
              Heeft u meerdere klachten of vragen? Zeg dat bij het maken van de afspraak, dan houden we er rekening mee in de agenda.
            </p>
          </div>
        </article>

        <article className="bg-oak px-6 py-8 md:px-8">
          <h2 className="text-3xl font-bold">Spreekuurtijden</h2>
          <div className="prose-practice mt-4 max-w-prose">
            <p>De praktijk is op werkdagen geopend van 07.45 tot 17.00 uur.</p>
            <p>Telefonisch bereikbaar van 08.00 tot 11.30 uur en van 13.00 tot 17.00 uur.</p>
            <p>
              Buiten kantooruren belt u de Huisartsenpost Utrecht:{" "}
              <a className="font-bold underline" href={`tel:${practice.hapPhoneTel}`}>
                {practice.hapPhoneDisplay}
              </a>
              .
            </p>
            <p>
              Heeft u een vraag voor een huisarts en kan de assistente u niet verder helpen, dan kunt u vragen of de arts u terugbelt op het nummer dat u doorgeeft.
            </p>
          </div>
        </article>

        <article className="bg-pine-soft px-6 py-8 md:px-8">
          <h2 className="text-3xl font-bold">Herhaalrecepten</h2>
          <div className="prose-practice mt-4 max-w-prose">
            <p>Onze voorkeur is bestellen via het patiëntenportaal.</p>
            <p>Bestelt u voor 10.30 uur, dan kunt u de medicatie de volgende dag na 11.00 uur afhalen bij uw apotheek.</p>
            <p>Lukt het portaal niet, dan kunt u ook telefonisch bestellen. Recepten vóór 10.30 uur gaan dezelfde dag door naar de apotheek.</p>
            <p>Recepten besteld na 11.00 uur haalt u de volgende dag na 15.00 uur op. U kunt het recept ook op de praktijk afhalen en zelf naar de apotheek brengen.</p>
            <p>Houd bij het aanvragen de gegevens van het recept bij de hand.</p>
          </div>
        </article>

        <article className="bg-mint-soft px-6 py-8 md:px-8">
          <h2 className="text-3xl font-bold">Visites en wegblijven</h2>
          <div className="prose-practice mt-4 max-w-prose">
            <p>
              Kunt u niet zelf naar de praktijk komen, dan kan de huisarts u thuis bezoeken. De assistente beoordeelt, eventueel met de huisarts, of een visite nodig is. Een huisbezoek is niet bedoeld voor mensen die geen tijd of geen vervoer hebben. Maak de afspraak liefst vóór 10.00 uur, in verband met de planning.
            </p>
            <p>
              Bent u verhinderd, bel dan uiterlijk 24 uur van tevoren af. Komt u zonder bericht niet, dan rekenen we 15 euro. Was er een bijzondere reden, laat dat dan aan de assistente weten. Meldt u zich niet af voor een afspraak bij de POH-GGZ, dan ontvangt u een rekening van 45 euro.
            </p>
            <p>Voor uitslagen belt u tussen 8.00 en 10.30 uur of tussen 13.00 en 16.00 uur.</p>
          </div>
        </article>
      </div>

      <section id="inschrijven" className="mt-3 bg-surface px-6 py-8 md:px-8">
        <h2 className="text-3xl font-bold">Inschrijven</h2>
        <p className="mt-4 max-w-3xl">
          De praktijk is geopend voor mensen die wonen in postcodegebied {practice.postcodes.join(", ")}.
        </p>
        <p className="mt-3 max-w-3xl">
          Meld u aan met het inschrijfformulier. Stuur het op of mail het naar het adres op het formulier. U kunt het ook op de praktijk invullen. Laat bij inschrijving eenmalig een geldig legitimatiebewijs zien en vraag uw oude huisarts het dossier over te dragen. Ziekenhuispasjes laat u zo nodig aanpassen.
        </p>
        <p className="mt-3 max-w-3xl">
          Om goede zorg te kunnen blijven bieden, nemen wij op dit moment geen nieuwe patiënten aan die al staan ingeschreven bij een huisarts in het postcodegebied waarin zij wonen. Woont u buiten deze postcodes, zoek dan een huisarts bij u in de buurt via{" "}
          <a className="font-bold underline" href="https://www.zorgkaartnederland.nl/" target="_blank" rel="noreferrer">
            Zorgkaart Nederland
          </a>
          .
        </p>
        <a
          href={practice.formUrl}
          className="mt-6 inline-flex min-h-12 items-center bg-pine px-5 font-bold text-paper"
          target="_blank"
          rel="noreferrer"
        >
          Download het inschrijfformulier
        </a>
      </section>

      <section className="mt-3 grid gap-3 lg:grid-cols-2">
        <article className="bg-oak px-6 py-8 md:px-8">
          <h2 className="text-3xl font-bold">Medisch dossier</h2>
          <div className="prose-practice mt-4">
            <p>
              U heeft het recht uw dossier in te zien of een afschrift te vragen. Dat geldt ook voor schriftelijke informatie van andere behandelaars, niet als daardoor de privacy van anderen wordt geschaad. Persoonlijke werkaantekeningen van de arts horen niet bij het dossier.
            </p>
            <p>
              Nabestaanden hebben geen recht het dossier van een overleden familielid in te zien. Heeft u vragen, bespreek die dan met de huisarts. Vaak levert een gesprek meer op dan inzage.
            </p>
            <p>
              Wilt u uw dossier inzien, maak dan een afspraak op het spreekuur. Een kopie vraagt u aan bij de doktersassistente. Het verstrekken duurt minimaal een week. Tot 100 kopieën kost dat € 0,23 per kopie, met een maximum van € 4,50 per verzoek. Bij het ophalen legitimeert u zich met paspoort, identiteitskaart of rijbewijs.
            </p>
            <p>
              Kiest u een nieuwe huisarts, dan draagt uw oude huisarts het dossier over, persoonlijk of per aangetekende post. Het origineel krijgt u niet mee.
            </p>
          </div>
        </article>
        <article className="bg-pine px-6 py-8 text-paper md:px-8">
          <h2 className="text-3xl font-bold">Keuringen en bloedprikken</h2>
          <div className="mt-4 space-y-3">
            <p>
              Op de dinsdagmiddag, eens per maand, verricht dokter Arja Kleijkamp keuringen, zoals rijbewijs- en adoptiekeuringen. Maak daarvoor via de assistente een afspraak.
            </p>
            <p>
              Bloedprikken kan op de eerste etage, naast de fysiotherapie, iedere ochtend van 8.00 tot 11.30 uur zonder afspraak, met een verwijzing van ons. Star-shl verzorgt dit. De uitslag is meestal binnen 1 tot 3 dagen klaar.
            </p>
            <p>
              Medische vragen stelt u het liefst via een e-consult in het{" "}
              <a className="font-bold text-lime underline" href={practice.portal}>
                patiëntenportaal
              </a>
              . Lukt dat niet, mail dan naar {practice.email}.
            </p>
            <Link to="/spoed" className="inline-flex min-h-12 items-center bg-signal px-5 font-bold text-paper">
              Spoed en 112
            </Link>
          </div>
        </article>
      </section>
    </Container>
    </>
  );
}
