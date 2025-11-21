export default function ImageWrapper({ src, alt }) {
  return (
    <div className="w-full overflow-hidden rounded-xl shadow-md">
      <img src={src} alt={alt} className="w-full h-64 object-cover" />
    </div>
  );
}
