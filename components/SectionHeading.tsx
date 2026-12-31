export default function SectionHeading({
  kana,
  children,
}: {
  kana: string;
  children: React.ReactNode;
}) {
  return (
    <h2>
      {children}
      <span className="section-kana" lang="ja" aria-hidden="true">
        {kana}
      </span>
    </h2>
  );
}
