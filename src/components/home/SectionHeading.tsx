export default function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl space-y-2 text-center">
      <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl tracking-tight">
        {title}
      </h2>
      <p className="text-zinc-300 font-light">{subtitle}</p>
    </div>
  );
}
