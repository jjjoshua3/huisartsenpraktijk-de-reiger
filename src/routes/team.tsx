import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { team, type Person } from "@/content/practice";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/team")({
  head: () =>
    pageHead(
      "Ons team",
      "Huisartsen, doktersassistentes en praktijkondersteuners van Huisartsenpraktijk De Reiger.",
    ),
  component: TeamPage,
});

const groups: Person["group"][] = ["Huisartsen", "Assistentes", "Praktijkondersteuners"];

function TeamPage() {
  return (
    <>
      <img
        src="/media/praktijk/park-vijver.jpg"
        alt="Park en vijver bij de Bloemstraat"
        className="h-56 w-full object-cover md:h-80"
      />
      <Container className="py-12 md:py-16">
        <p className="text-lg text-muted">Ons team</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-bold md:text-6xl">Mensen die u helpen</h1>
        <p className="mt-5 max-w-2xl text-xl">
          Praktijk Oudwijk-De Reiger is een duopraktijk. Huisartsen, assistentes en praktijkondersteuners werken samen, ook als uw eigen huisarts afwezig is.
        </p>

        {groups.map((group) => (
          <section key={group} className="mt-14" aria-labelledby={group}>
            <h2 id={group} className="text-3xl font-bold md:text-4xl">
              {group}
            </h2>
            <ul className="mt-8 grid gap-10 md:grid-cols-2">
              {team
                .filter((person) => person.group === group)
                .map((person) => (
                  <li key={person.name} className="grid grid-cols-[7.5rem_1fr] gap-4 sm:grid-cols-[9.5rem_1fr]">
                    <img
                      src={person.photo}
                      alt=""
                      className="aspect-square w-full bg-surface object-cover object-top"
                    />
                    <div>
                      <h3 className="text-2xl font-bold leading-tight">{person.name}</h3>
                      <p className="mt-1 text-muted">{person.formal}</p>
                      <p className="mt-1 font-bold">{person.role}</p>
                      <p className="mt-1">{person.days}</p>
                      <div className="prose-practice mt-3 text-base">
                        {person.bio.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </Container>
    </>
  );
}
