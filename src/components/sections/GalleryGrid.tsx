const galleryItems = [
  "Before & After: Master Bathroom Transformation",
  "Luxury Bathroom Remodel with Warm Wood Vanity",
  "Frameless Walk-In Shower and Niche Detail",
  "Tub-to-Shower Conversion Project",
  "Custom Tile Installation with Statement Wall",
  "Floating Vanity and Layered Lighting Upgrade",
];

export function GalleryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {galleryItems.map((item, index) => (
        <article
          key={item}
          className="group rounded-3xl border border-[var(--wood)]/60 bg-[linear-gradient(180deg,#ffffff,#f6efe7)] p-5 shadow-[0_10px_30px_rgba(17,28,40,0.07)]"
        >
          <div className="flex h-44 items-end rounded-2xl bg-[linear-gradient(135deg,rgba(10,42,74,0.87),rgba(36,42,50,0.85))] p-4 text-white">
            <p className="text-sm leading-snug">Image Placeholder {index + 1}</p>
          </div>
          <p className="mt-3 text-sm font-medium text-[var(--charcoal)]">{item}</p>
        </article>
      ))}
    </div>
  );
}
