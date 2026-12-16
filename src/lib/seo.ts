export function pageHead(title: string, description: string) {
  const full = title.includes("De Reiger") ? title : `${title} – Huisartsenpraktijk De Reiger`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
    ],
  };
}
