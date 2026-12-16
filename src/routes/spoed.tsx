import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { practice } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/spoed")({
  head: () =>
    pageHead(
      "Spoed",
      "Bij levensgevaar 112. Overdag spoed: 030 251 61 41, toets 1. Buiten kantooruren: 088 130 9670.",
    ),
  component: Spoed,
});

function Spoed() {
  return (
    <Container className="py-12 md:py-16">
      <p className="text-lg text-signal">Spoed</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-bold md:text-6xl">Bel 112 bij levensgevaar</h1>
      <div className="mt-10 grid gap-3 md:grid-cols-3">
        <a href="tel:112" className="bg-signal px-6 py-8 text-paper">
          <span className="block text-lg font-bold">Levensbedreigend</span>
          <span className="mt-3 block text-4xl font-bold">112</span>
          <span className="mt-3 block">Altijd, ook als u twijfelt of iemand nog ademt.</span>
        </a>
        <a href={`tel:${practice.phoneTel}`} className="bg-pine px-6 py-8 text-paper">
          <span className="block text-lg font-bold">Overdag, andere spoed</span>
          <span className="mt-3 block text-4xl font-bold">Toets 1</span>
          <span className="mt-3 block">
            {practice.phoneDisplay}. Komt u meteen, bel dan dat u onderweg bent. De praktijk is werkdagen open van 08.00 tot 17.00 uur.
          </span>
        </a>
        <a href={`tel:${practice.hapPhoneTel}`} className="bg-oak px-6 py-8">
          <span className="block text-lg font-bold text-oak-deep">Avond, nacht, weekend</span>
          <span className="mt-3 block text-4xl font-bold">{practice.hapPhoneDisplay}</span>
          <span className="mt-3 block">
            {practice.hapName}, {practice.hapAddress}.{" "}
            <span className="underline">{practice.hapUrl.replace("https://", "")}</span>
          </span>
        </a>
      </div>
      <p className="mt-8 max-w-2xl">
        Hulp nodig met inloggen of andere digitale ondersteuning? Helpdesk Digitale Zorg,{" "}
        <a className="font-bold underline" href={`tel:${practice.digitalHelpTel}`}>
          {practice.digitalHelp}
        </a>
        . Dat is geen spoedlijn.
      </p>
    </Container>
  );
}
