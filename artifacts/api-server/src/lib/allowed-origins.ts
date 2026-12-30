const productionOrigins = new Set(["https://www.builtboxcontainer.com", "https://builtboxcontainer.com"]);

export function isAllowedOrigin(origin: string) {
  if (productionOrigins.has(origin)) return true;
  const previewHosts = [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL];
  if (previewHosts.some(host => host && origin === "https://" + host)) return true;
  return (process.env.ALLOWED_ORIGINS ?? "").split(",").some(value => value.trim() === origin);
}
