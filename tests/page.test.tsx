import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Home from "../app/page";

test("la page d'accueil affiche Bonjour", () => {
  const html = renderToStaticMarkup(<Home />);
  expect(html).toContain("Bonjour");
});
