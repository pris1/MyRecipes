import React, { useState } from 'react';

function RecipeImage({ src, alt, className }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src) {
    return <p>No image provided.</p>;
  }

  if (failedSrc === src) {
    return <p>Image could not be loaded.</p>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}

export default RecipeImage;
