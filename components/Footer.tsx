import { FooterSunset } from "@/components/Horizon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-horizon">
        <FooterSunset />
      </div>
      <p>
        Jason Li · Vancouver, golden hour · <span lang="ja">また明日</span>
      </p>
    </footer>
  );
}
