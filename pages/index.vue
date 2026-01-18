<template>
  <Banner />
  <OffersSection />
  <TextBanner />
  <WhyOffline />
  <MediaSection />
  <TrustedBrandsSection />
  <ContactSection />
</template>

<script setup>
    useHead({
    title: 'Off Painéis',
    meta: [
      { name: 'description', content: '' },
      { property: 'og:title', content: '' },
      { property: 'og:description', content: '' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: '' }, 
      // { property: 'og:image', content: 'https://site.com.br/images/social-share-image.jpg' }, 
      { name: 'twitter:card', content: 'summary_large_image' },
      // { name: 'twitter:image', content: 'https://site.com.br/images/twitter-share-image.jpg' },
    ],
    link: [
      {
        rel: 'canonical',
        href: '',
      }
    ]
  });
</script>