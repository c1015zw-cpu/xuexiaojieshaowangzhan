const notFound = () =>
  new Response("Not found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });

export default {
  async fetch(request, env) {
    if (env?.ASSETS?.fetch) {
      const url = new URL(request.url);
      if (url.pathname === "/") {
        url.pathname = "/index.html";
        return env.ASSETS.fetch(new Request(url, request));
      }

      const response = await env.ASSETS.fetch(request);
      if (response.status !== 404) {
        return response;
      }

      return notFound();
    }

    return notFound();
  },
};
