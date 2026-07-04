interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: Props) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-20">

      <p
        className="
        uppercase
        tracking-[0.4em]
        text-[#B68D40]
        text-sm
        "
      >
        {eyebrow}
      </p>

      <h2
        className="
        mt-6
        text-5xl
        md:text-6xl
        leading-tight
        "
      >
        {title}
      </h2>

      {description && (
        <p className="mt-6 text-lg text-gray-600">
          {description}
        </p>
      )}

    </div>
  );
}