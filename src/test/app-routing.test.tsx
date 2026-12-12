import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    ["/es", "/es"],
    ["/en", "/en"],
    ["/es/grimoire/test-post", "/es_/grimoire/test-post"],
    ["/en/grimoire/test-post", "/en_/grimoire/test-post"],
    ...["es", "en"].flatMap(language => ["personal", "grimoire", "notice-board", "cv", "portfolio"].map(section => [`/${language}/${section}`, `/${language}_/${section}${section === "grimoire" ? "_" : ""}`])),
  ])("matches %s to its own page", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(routeId);
  });
  it.each(["es", "en"])("keeps %s articles outside the Grimoire placeholder", language => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(`/${language}/grimoire/test-post`).map(match => match.routeId)).toEqual([rootRouteId, `/${language}_/grimoire/test-post`]);
  });
});
