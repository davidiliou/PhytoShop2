import { productPhoto, type Shot } from "../../data/photos";

interface Props {
  productId: string;
  alt: string;
  shot?: Shot;
  zoomable?: boolean;
  onZoom?: () => void;
}

export function ProductPhoto({ productId, alt, shot = "live", zoomable = false, onZoom }: Props) {
  const live = productPhoto(productId, "live");
  const studio = productPhoto(productId, "studio");
  if (!live && !studio) return null;

  const stack = (
    <>
      {live && (
        <img className={`product-photo is-live${shot === "live" ? " is-on" : ""}`} src={live} alt={shot === "live" ? alt : ""} />
      )}
      {studio && (
        <img
          className={`product-photo is-studio${shot === "studio" ? " is-on" : ""}`}
          src={studio}
          alt={shot === "studio" ? alt : ""}
        />
      )}
    </>
  );

  if (!zoomable) return stack;
  return (
    <button className="photo-zoom" type="button" onClick={onZoom} aria-label={`Agrandir la photo : ${alt}`}>
      {stack}
      <span>Agrandir</span>
    </button>
  );
}
