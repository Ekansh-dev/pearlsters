interface Props {
  title: string;
  subtitle: string;
}

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="text-center mb-16">
      <p className="uppercase tracking-[0.3em] text-[#c8a24a] text-sm">
        {subtitle}
      </p>

      <h2 className="text-5xl mt-4">
        {title}
      </h2>
    </div>
  );
}