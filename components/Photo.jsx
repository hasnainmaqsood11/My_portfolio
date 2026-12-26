/** Responsive <img> for files with a smaller sibling (name-640.webp etc.). */
export default function Photo({ base, small, large, sizes, width, height, alt, eager = false, className }) {
  return (
    <img
      className={className}
      src={`${base}.webp`}
      srcSet={`${base}-${small}.webp ${small}w, ${base}.webp ${large}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}

export const shot = (file) => ({ base: `/images/projects/${file}`, small: 640, large: 1280, width: 1280, height: 800 });
