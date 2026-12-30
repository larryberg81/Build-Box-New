import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import sharp from "sharp";

const imageReference = /\/images\/([a-z0-9_-]+\.(?:png|jpe?g))/gi;
export function optimizedImages(root: string, outDir: string): Plugin {
  let ssr = false;
  const source = join(root, "public", "images");
  return {
    name: "optimized-built-box-images",
    apply: "build",
    transform(code, id) {
      if (!id.startsWith(join(root, "src")) || !/\.[jt]sx?$/.test(id)) return null;
      const withHero = id.endsWith("/pages/home.tsx") ? code.replace('src="/images/hero.png"', 'src="/images/hero.webp" srcSet="/images/hero-mobile.webp 720w, /images/hero.webp 1408w" sizes="100vw"') : code;
      const transformed = withHero.replace(imageReference, (url, file: string) =>
        existsSync(join(source, file)) ? "/images/optimized/" + file + ".webp" : url);
      return transformed === code ? null : { code: transformed, map: null };
    },
    configResolved(config) { ssr = Boolean(config.build.ssr); },
    async closeBundle() {
      if (ssr) return;
      if (!existsSync(join(outDir, "index.html"))) return;
      const dest = join(outDir, "images", "optimized");
      mkdirSync(dest, { recursive: true });
      const files = readdirSync(source).filter(file => /\.(?:png|jpe?g)$/i.test(file));
      for (let i = 0; i < files.length; i += 8) {
        await Promise.all(files.slice(i, i + 8).map(file => sharp(join(source, file))
          .rotate().resize({ width: 1200, withoutEnlargement: true })
          .webp({ quality: 78 }).toFile(join(dest, file + ".webp"))));
      }
      await sharp(join(source, "hero.png")).webp({ quality: 82 }).toFile(join(outDir, "images", "hero.webp"));
      await sharp(join(source, "hero.png")).resize({ width: 720 }).webp({ quality: 79 }).toFile(join(outDir, "images", "hero-mobile.webp"));
    },
  };
}
