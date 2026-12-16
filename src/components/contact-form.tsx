import { useState, type FormEvent } from "react";
import { practice } from "@/content/practice";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const subject = encodeURIComponent(`Bericht via de website van ${name || "een patiënt"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${practice.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 bg-surface px-6 py-8 md:px-8">
      <h2 className="text-3xl font-bold">Stuur een bericht</h2>
      <p>
        Medische vragen horen in een e-consult via het patiëntenportaal. Dit formulier opent uw eigen e-mailprogramma. Er wordt niets op deze site bewaard.
      </p>
      <label className="grid gap-2 font-bold">
        Naam
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="min-h-12 border border-line bg-paper px-3 font-normal"
          autoComplete="name"
        />
      </label>
      <label className="grid gap-2 font-bold">
        E-mail
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-h-12 border border-line bg-paper px-3 font-normal"
          autoComplete="email"
        />
      </label>
      <label className="grid gap-2 font-bold">
        Bericht
        <textarea
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          className="border border-line bg-paper px-3 py-3 font-normal"
        />
      </label>
      <button type="submit" className="inline-flex min-h-12 items-center justify-center bg-pine px-5 font-bold text-paper">
        Open e-mail naar de praktijk
      </button>
      {opened ? (
        <p role="status">
          Uw e-mailprogramma zou nu open moeten gaan, gericht aan {practice.email}. Gebeurt dat niet, mail dan zelf.
        </p>
      ) : null}
    </form>
  );
}
