type PageHeadArtProps = {
  name:
    | "about"
    | "certification"
    | "contact"
    | "ecosystem"
    | "join"
    | "members"
    | "working-groups";
};

export default function PageHeadArt({ name }: PageHeadArtProps) {
  const src = `/assets/img/engraving/head-${name}`;
  return (
    <picture>
      <source media="(max-width: 64rem)" srcSet={`${src}-small.avif`} />
      <img src={`${src}.avif`} alt="" fetchPriority="high" className="page-head-art" />
    </picture>
  );
}
