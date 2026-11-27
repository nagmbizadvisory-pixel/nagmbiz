import { useEffect } from 'react';

export default function PageHead({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | NAGMBIZ Advisory`
      : 'NAGMBIZ Advisory | Your Business. Our Expertise.';
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute('content', fullTitle);
      }
      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        ogDesc.setAttribute('content', description);
      }
    }
  }, [title, description]);

  return null;
}
