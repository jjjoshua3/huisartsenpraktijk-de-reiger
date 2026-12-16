import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { usefulLinks } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/links")({
  head: () => pageHead("Handige links", "Thuisarts, patiëntenportaal, uitslagen en andere links van Huisartsenpraktijk De Reiger."),
  component: LinksPage,
});

function LinksPage() {
  return (
    <Container className="py-12 md:py-16">
      <p className="text-lg text-muted">Hyperlinks</p>
      <h1 className="mt-2 text-4xl font-bold md:text-6xl">Handige links</h1>
      <p className="mt-5 max-w-2xl text-xl">
        Op thuisarts.nl vindt u betrouwbare adviezen over ziekte en gezondheid, gemaakt door het Nederlands Huisartsen Genootschap.
      </p>
      <ul className="mt-10 grid gap-3 md:grid-cols-2">
        {usefulLinks.map((link) => (
          <li key={link.label} className="bg-surface">
            <a href={link.href} target="_blank" rel="noreferrer" className="block px-6 py-6">
              <span className="block text-2xl font-bold">{link.label}</span>
              <span className="mt-2 block text-muted">{link.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </Container>
  );
}
