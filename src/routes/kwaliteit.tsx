import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { practice } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/kwaliteit")({
  head: () =>
    pageHead(
      "Kwaliteit, privacy en klachten",
      "NHG-praktijkaccreditatie, privacyreglement en klachtenregeling van Huisartsenpraktijk De Reiger.",
    ),
  component: Kwaliteit,
});

function Kwaliteit() {
  return (
    <Container className="py-12 md:py-16">
      <p className="text-lg text-muted">Kwaliteit</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-bold md:text-6xl">NHG-praktijkaccreditatie</h1>
      <p className="mt-5 max-w-2xl text-xl">
        De kwaliteit van zorg is beoordeeld door het NHG, de wetenschappelijke vereniging van huisartsen.
      </p>

      <div className="prose-practice mt-10 max-w-3xl">
        <h2 className="text-3xl font-bold">Waarom een keurmerk?</h2>
        <p className="mt-4">
          Hoe zit het met de wachttijden? Worden uw gegevens goed beheerd? En hebben de medewerkers genoeg medische kennis? Het NHG-keurmerk laat zien dat de praktijk kwaliteit belangrijk vindt en blijvend en systematisch werkt aan verbetering.
        </p>
        <h2 className="mt-10 text-3xl font-bold">Hoe werkt het?</h2>
        <p className="mt-4">
          De praktijk wordt doorgelicht. Er worden gegevens verzameld over de organisatie, de medische zorg en de mening van patiënten. Een onafhankelijk adviseur maakt een rapport. De huisarts stelt een verbeterplan op. Een NHG-accrediteur bezoekt de praktijk en beoordeelt of de gegevens kloppen, de plannen aan de eisen voldoen en de uitvoering is begonnen. Het keurmerk geldt telkens voor één jaar. Elk jaar komt de accrediteur terug. Het certificaat is niet van toepassing op ooglidcorrecties.
        </p>
        <p>
          Een gekeurde praktijk heeft naar haar patiënten geluisterd. Het keurmerk is geen garantie dat er nooit klachten zijn. De mening van patiënten blijft belangrijk. Ideeën over de manier van werken of de vakbekwaamheid kunt u kwijt bij de praktijkassistente.
        </p>
      </div>

      <section className="mt-14 max-w-3xl" aria-labelledby="privacy">
        <h2 id="privacy" className="text-3xl font-bold md:text-4xl">
          Privacyreglement
        </h2>
        <div className="prose-practice mt-4">
          <p>
            Door u in te schrijven gaat u akkoord met de manier waarop wij uw gegevens verwerken, en verklaart u de privacy van andere patiënten en zorgverleners te respecteren. Wilt u niet dat uw gegevens voor onderzoek worden gedeeld, dan kunt u dat aangeven.
          </p>
          <p>
            Praktijk Oudwijk-De Reiger is een duopraktijk aan de Bloemstraat 65. Huisartsen, assistenten, praktijkondersteuners en waarnemers hebben een beroepsgeheim of een geheimhoudingsplicht. Wie het digitale dossier opent, wordt vastgelegd.
          </p>
          <p>Wij zijn wettelijk verplicht een medisch dossier bij te houden. We verwerken gegevens voor:</p>
          <ul>
            <li>reguliere zorg tussen u en de huisarts (WGBO);</li>
            <li>spoedzorg tussen u, de huisarts en Spoedpost Utrecht Stad;</li>
            <li>chronische zorg en regionale programma’s met Huisartsen Utrecht Stad / Sterkz.org;</li>
            <li>wetenschappelijk onderzoek via het Julius Huisartsen Netwerk en het Nivel, na pseudonimisering.</li>
          </ul>
          <p>
            In het dossier staan administratieve gegevens (naam, adres, geboortedatum, BSN, apotheek, verzekering), medische gegevens van visites, afspraken, telefoon en online consulten, medicijnen, laboratorium- en röntgenuitslagen, en brieven van andere behandelaars.
          </p>
          <p>
            Wij bewaren gegevens niet langer dan nodig. Het medisch dossier bewaren we ten minste twintig jaar na de laatste wijziging. Verlaat u de praktijk, dan sturen we het dossier na uw akkoord en dat van de nieuwe huisarts beveiligd door. De bewaarplicht verhuist mee.
          </p>
          <p>U heeft recht op inzage en afschrift, correctie, aanvulling of verwijdering, een eigen verklaring in het dossier, en in bepaalde gevallen verzet tegen verwerking. Bespreek dat met uw huisarts. Via het patiëntenportaal kunt u uw dossier inzien; de assistente helpt u aan inloggegevens.</p>
          <p>
            We delen gegevens met een specialist of andere zorgverlener via de verwijsbrief, met medebehandelaars om zorg af te stemmen, met uw apotheek bij een recept (inclusief bekende nier- en leverwaarden), met Dedalus (MicroHis) als bewerker in Nederland, en met Calculus voor declaraties. Verzoeken van derden, zoals een arboarts of advocaat, gaan alleen met uw toestemming.
          </p>
          <p>
            Van elk bezoek aan de spoedpost ontvangen wij een bericht. Dat voegen we toe aan uw dossier. Daar is geen aparte toestemming voor nodig.
          </p>
          <p>
            Voor diabetes, COPD, hart- en vaatziekten, ouderenzorg en GGZ werken we met Huisartsen Utrecht Stad / Sterkz.org. U beslist samen met uw huisarts of u meedoet. Declaraties lopen via Calculus en de regio-organisatie, met naam, adres, BSN en het zorgprogramma.
          </p>
          <p>
            Onderzoek van het Julius Huisartsen Netwerk en het Nivel gebruikt gepseudonimiseerde dossiers die niet tot u herleidbaar zijn. Wilt u dat niet, zeg dat tegen de assistente. Zij noteert het in uw dossier.
          </p>
          <p>
            Ga zorgvuldig om met uw portaalwachtwoord. Gebruik geen openbaar wifi, laat apparaten niet automatisch verbinden, en omzeil geen beveiliging.
          </p>
        </div>
      </section>

      <section className="mt-14 bg-signal-soft px-6 py-8 md:px-8" aria-labelledby="klacht">
        <h2 id="klacht" className="text-3xl font-bold">
          Klachten
        </h2>
        <div className="prose-practice mt-4 max-w-3xl">
          <p>
            Heeft u een klacht, dan horen we dat het liefst rechtstreeks, zodat we samen naar het probleem kijken. Een goed gesprek werkt meestal het best.
          </p>
          <p>
            U kunt het klachtenformulier aanvragen bij de balie of downloaden. Lever het per post of persoonlijk in. We nemen de klacht zo spoedig mogelijk in behandeling en nemen contact met u op.
          </p>
          <p>
            De praktijk is aangesloten bij de Stichting Klachten en Geschillen Eerstelijnszorg (SKGE). U kunt gratis terecht bij een onafhankelijke klachtenfunctionaris.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={practice.complaintForm}
            className="inline-flex min-h-12 items-center justify-center bg-pine px-5 font-bold text-paper"
            target="_blank"
            rel="noreferrer"
          >
            Klachtenformulier
          </a>
          <a
            href="https://www.skge.nl"
            className="inline-flex min-h-12 items-center justify-center border border-ink px-5 font-bold"
            target="_blank"
            rel="noreferrer"
          >
            www.skge.nl
          </a>
        </div>
      </section>
    </Container>
  );
}
