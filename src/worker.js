// Sends the old addresses to the right page. Only "/" runs this. Every other path is a file from public/.
const HOME = "https://jatinkumar.dev";

export default {
  async fetch(request, env) {
    const { hostname } = new URL(request.url);
    if (hostname.startsWith("cv.")) return Response.redirect(`${HOME}/cv`, 308);
    if (hostname.startsWith("www.")) return Response.redirect(`${HOME}/`, 308);
    return env.ASSETS.fetch(request);
  },
};
