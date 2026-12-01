import React from "react";
import { imageAssets } from "../../data/petaGambar.js";

/** Stable-size image region; once an asset is added under public/assets it replaces the fallback automatically. */
export function ImageSlot({ src, alt, fallback = "＋", className = "" }) {
  const [failed, setFailed] = React.useState(false);
  return (
    <div className={`image-slot ${className}`} aria-label={alt} role="img">
      {src && !failed ? (
        <img src={src} alt={alt} onError={() => setFailed(true)} />
      ) : (
        <span className="image-slot-fallback" aria-hidden="true">
          {fallback}
        </span>
      )}
    </div>
  );
}
export { imageAssets };
