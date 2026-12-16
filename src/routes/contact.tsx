import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { practice } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Huisartsenpraktijk De Reiger, Bloemstraat 65, 3581 WD Utrecht. Telefoon 030 251 61 41.",
    ),
  component: Contact,
});

function Contact() {
  return (
    <Container className="py-12 md:py-16">
      <p className="text-lg text-muted">Contact</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-bold md:text-6xl">Bloemstraat 65</h1>
      <p className="mt-4 text-xl">{practice.place}</p>

      <div className="mt-10 grid gap-3 lg:grid-cols-2">
        <div className="bg-pine px-6 py-8 text-paper md:px-8">
          <p className="text-2xl font-bold">
            {practice.street}
            <br />
            {practice.postalCode} {practice.city}
          </p>
          <a className="mt-6 inline-flex text-3xl font-bold" href={`tel:${practice.phoneTel}`}>
            {practice.phoneDisplay}
          </a>
          <p className="mt-2">Spoednummer: dezelfde lijn, toets 1.</p>
          <a className="mt-4 inline-flex font-bold text-lime underline" href={`mailto:${practice.email}`}>
            {practice.email}
          </a>
          <p className="mt-6">
            Medische vragen stelt u bij voorkeur via een e-consult. Dat is een beveiligde omgeving.
          </p>
          <a
            href={practice.maps}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-12 items-center bg-lime px-5 font-bold text-ink"
          >
            Route naar de praktijk
          </a>
        </div>
        <ContactForm />
      </div>

      <img
        src="/media/praktijk/interieur-2.jpg"
        alt="Vijver in het Wilhelminapark, om de hoek van de Bloemstraat"
        className="mt-3 h-72 w-full object-cover md:h-96"
      />
    </Container>
  );
}
