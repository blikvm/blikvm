import React from 'react';
import { useLocation } from '@docusaurus/router';
import images from './images.json';
import './detail.css';

export function useShopMode() {
  const { search } = useLocation();
  const [shop, setShop] = React.useState(false);
  React.useEffect(() => {
    setShop(new URLSearchParams(search).has('shop'));
  }, [search]);
  return shop;
}

export default function ProductMedia({ src, alt, hero = false, shop, ...props }) {
  const file = src.split('/').pop();
  const { width, height, variants = [] } = images[file] || {};
  const url = (w) => '/assets/images/detail/' + file.slice(0, -4) + '-' + w + '.webp';
  const responsive = variants.length > 1 && !shop;
  return (
    <img
      {...props}
      width={width || props.width}
      height={height || props.height}
      alt={alt}
      loading={hero || shop ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : undefined}
      decoding="async"
      src={variants.length ? url(variants[variants.length - 1]) : src}
      srcSet={responsive ? variants.map((w) => url(w) + ' ' + w + 'w').join(', ') : undefined}
      sizes={responsive ? '(max-width: 980px) 90vw, 560px' : undefined}
    />
  );
}
