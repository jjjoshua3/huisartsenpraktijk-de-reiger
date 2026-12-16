import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { formatDate, news } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/nieuws/$slug")({
  loader: ({ params }) => {
    const item = news.find((entry) => entry.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) => pageHead(loaderData?.title ?? "Nieuws", loaderData?.paragraphs[0] ?? ""),
  component: Artikel,
  notFoundComponent: () => (
    <Container className="py-16">
      <h1 className="text-4xl font-bold">Bericht niet gevonden</h1>
      <Link to="/nieuws" className="mt-6 inline-flex font-bold underline">
        Terug naar nieuws
      </Link>
    </Container>
  ),
});

function Artikel() {
  const item = Route.useLoaderData();
  return (
    <Container className="py-12 md:py-16">
      <Link to="/nieuws" className="font-bold underline decoration-signal decoration-2 underline-offset-4">
        Alle berichten
      </Link>
      <p className="mt-6 text-muted">{formatDate(item.date)}</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-bold md:text-5xl">{item.title}</h1>
      <div className="prose-practice mt-8 max-w-2xl text-xl">
        {item.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {item.links.length > 0 ? (
        <ul className="mt-8 flex flex-col gap-3">
          {item.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="font-bold underline" target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </Container>
  );
}
