import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { formatDate, news } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/nieuws")({
  head: () => pageHead("Nieuws", "Berichten van Huisartsenpraktijk De Reiger."),
  component: Nieuws,
});

function Nieuws() {
  return (
    <>
      <img
        src="/media/praktijk/speelweide.jpg"
        alt="Speelweide in het Wilhelminapark bij Huisartsenpraktijk De Reiger"
        className="h-56 w-full object-cover object-center md:h-80"
      />
      <Container className="py-12 md:py-16">
      <p className="text-lg text-muted">Nieuws</p>
      <h1 className="mt-2 text-4xl font-bold md:text-6xl">Van de praktijk</h1>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {news.map((item) => (
          <li key={item.slug}>
            <Link to="/nieuws/$slug" params={{ slug: item.slug }} className="block py-7">
              <span className="text-muted">{formatDate(item.date)}</span>
              <span className="mt-1 block text-2xl font-bold md:text-3xl">{item.title}</span>
              <span className="mt-2 block max-w-2xl text-muted">{item.paragraphs[0]}</span>
            </Link>
          </li>
        ))}
      </ul>
      </Container>
    </>
  );
}
