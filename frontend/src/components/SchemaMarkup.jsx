import { useEffect } from 'react';

export function SchemaMarkup({ type, data }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    
    let schema = {};

    if (type === 'SoftwareApplication') {
      schema = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": data.name,
        "operatingSystem": "Web Browser",
        "applicationCategory": data.category || "DeveloperApplication",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": data.description,
        "featureList": data.features,
        "screenshot": "https://quickdevtools.store/logo.jpg"
      };
    } else if (type === 'Article') {
      schema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": data.title,
        "description": data.description,
        "author": {
          "@type": "Person",
          "name": data.author || "Core Architecture Team"
        },
        "publisher": {
          "@type": "Organization",
          "name": "QuickDevToolsHub"
        },
        "datePublished": data.date || new Date().toISOString()
      };
    }

    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [type, data]);

  return null;
}
