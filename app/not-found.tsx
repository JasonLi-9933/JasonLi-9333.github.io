import Link from "next/link";
import { FooterSunset } from "@/components/Horizon";

export default function NotFound() {
  return (
    <section className="nf">
      <div className="nf-sun">
        <FooterSunset />
      </div>
      <h1>This road ends here</h1>
      <p className="nf-kana" lang="ja">
        この道は行き止まり
      </p>
      <p className="nf-lead">
        The page you&apos;re looking for doesn&apos;t exist — it may have moved
        when this site was rebuilt.
      </p>
      <div className="hero-links">
        <Link className="btn" href="/">
          Back home
        </Link>
        <Link className="btn ghost" href="/blog/">
          Read the blog
        </Link>
      </div>
    </section>
  );
}
