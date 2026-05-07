export default function MissingProtectionCard({ item }) {
  if (!item) return null;
  return (
    <article className="rounded-lg border border-dashed bg-muted/40 p-4">
      <h3 className="font-semibold">{item.topic}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{item.whyItMatters}</p>
    </article>
  );
}
