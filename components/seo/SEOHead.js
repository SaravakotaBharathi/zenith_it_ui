import Head from 'next/head';

export default function SEOHead({ title, description, schema, faqSchema }) {
  return (
    <Head>
      <title>{title} | Zenith IT Solutions</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={`${title} | Zenith IT Solutions`} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </Head>
  );
}
