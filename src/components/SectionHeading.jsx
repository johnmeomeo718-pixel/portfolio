export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      {subtitle && <p className="mt-2 max-w-xl text-muted">{subtitle}</p>}
    </div>
  );
}
