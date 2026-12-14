import { createServerFn } from "@tanstack/react-start";

export const obterOrigem = createServerFn({ method: "GET" }).handler(async () => {
  const { getRequestUrl } = await import("@tanstack/react-start/server");
  return new URL(getRequestUrl()).origin;
});
