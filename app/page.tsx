import Link from "next/link";
import Avatar from "@/components/Avatar";
import SectionHeading from "@/components/SectionHeading";
import { SectionDivider, SunLines } from "@/components/Horizon";
import { openSourceProjects, workProjects } from "@/data/projects";
import { getAllPosts, formatDate } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();
  const latestPost = posts[0];

  const tiles = [
    {
      href: "/projects/",
      kana: "オープンソース",
      title: "Projects",
      meta: `${openSourceProjects.length} open-source projects`,
      text: "Things I've built in the open, and the tools behind them.",
    },
    {
      href: "/work/",
      kana: "仕事",
      title: "Work",
      meta: `${workProjects.length} shipped at work`,
      text: "What I've built professionally, and the impact it had.",
    },
    {
      href: "/blog/",
      kana: "ブログ",
      title: "Blog",
      meta: latestPost ? `Latest: ${formatDate(latestPost.date)}` : "No posts yet",
      text: latestPost
        ? `“${latestPost.title}”`
        : "Notes on things I learn along the way.",
    },
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-scene">
          <Avatar size={280} />
          <SunLines />
        </div>
        <h1>Jason&nbsp;Li</h1>
        <p className="hero-role">
          Software Engineer · <span className="nowrap">Vancouver, BC</span>
        </p>
        <p className="kana" lang="ja">
          ジェイソン・リー
        </p>
        <p className="tagline">
          Building software with care, one golden hour at a time.
        </p>
        <div className="hero-links">
          <Link className="btn" href="/projects/">
            See my projects
          </Link>
          <a className="btn ghost" href="#contact">
            Say hello
          </a>
        </div>
      </section>

      <SectionDivider />

      <section className="section">
        <SectionHeading kana="案内">Explore</SectionHeading>
        <div className="tiles">
          {tiles.map((tile) => (
            <Link className="tile" href={tile.href} key={tile.href}>
              <h3>
                {tile.title}
                <span className="tile-kana" lang="ja" aria-hidden="true">
                  {tile.kana}
                </span>
              </h3>
              <p className="tile-meta">{tile.meta}</p>
              <p>{tile.text}</p>
              <span className="tile-go">Take a look →</span>
            </Link>
          ))}
        </div>
      </section>

      <SectionDivider />

      <section id="about" className="section">
        <SectionHeading kana="自己紹介">About</SectionHeading>
        <p>
          I&apos;m Jason (Haotian) Li, a software engineer based in Vancouver. I
          consider myself a doer — once I set my mind on something, I execute
          fast and give it everything I&apos;ve got.
        </p>
        <p>
          {/* Placeholder bio — replace with real info. */}
          More about me coming soon: what I&apos;m building, what I&apos;m
          listening to, and where I&apos;m headed.
        </p>
      </section>

      <SectionDivider />

      <section id="contact" className="section">
        <SectionHeading kana="連絡先">Contact</SectionHeading>
        <p className="contact-lead">
          Always happy to talk — projects, music, or a good drive.
        </p>
        <ul className="contact-list">
          <li>
            <a href="mailto:haotian-li@outlook.com">haotian-li@outlook.com</a>
          </li>
          <li>
            <a
              href="https://github.com/JasonLi-9933"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/haotian-jason-li-365963200/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
