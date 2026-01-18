
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T

interface _GlobalComponents {
  'Banner': typeof import("../../components/Banner.vue")['default']
  'BaseModal': typeof import("../../components/BaseModal.vue")['default']
  'BrandCard': typeof import("../../components/BrandCard.vue")['default']
  'ContactForm': typeof import("../../components/ContactForm.vue")['default']
  'ContactItem': typeof import("../../components/ContactItem.vue")['default']
  'ContactSection': typeof import("../../components/ContactSection.vue")['default']
  'LogoSite': typeof import("../../components/LogoSite.vue")['default']
  'MediaCard': typeof import("../../components/MediaCard.vue")['default']
  'MediaSection': typeof import("../../components/MediaSection.vue")['default']
  'Numbers': typeof import("../../components/Numbers.vue")['default']
  'OffersCarousel': typeof import("../../components/OffersCarousel.vue")['default']
  'OffersSection': typeof import("../../components/OffersSection.vue")['default']
  'TextBanner': typeof import("../../components/TextBanner.vue")['default']
  'TrustedBrandsSection': typeof import("../../components/TrustedBrandsSection.vue")['default']
  'WhyOffline': typeof import("../../components/WhyOffline.vue")['default']
  'PrimaryButton': typeof import("../../components/primaryButton.vue")['default']
  'TituloPrimary': typeof import("../../components/tituloPrimary.vue")['default']
  'TituloSecondary': typeof import("../../components/tituloSecondary.vue")['default']
  'NuxtWelcome': typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']
  'NuxtLayout': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  'NuxtErrorBoundary': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  'ClientOnly': typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']
  'DevOnly': typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']
  'ServerPlaceholder': typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']
  'NuxtLink': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']
  'NuxtLoadingIndicator': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  'NuxtTime': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  'NuxtRouteAnnouncer': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  'NuxtImg': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
  'NuxtPicture': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
  'NuxtPage': typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']
  'NoScript': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']
  'Link': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']
  'Base': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']
  'Title': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']
  'Meta': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']
  'Style': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']
  'Head': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']
  'Html': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']
  'Body': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']
  'NuxtIsland': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']
  'LazyBanner': LazyComponent<typeof import("../../components/Banner.vue")['default']>
  'LazyBaseModal': LazyComponent<typeof import("../../components/BaseModal.vue")['default']>
  'LazyBrandCard': LazyComponent<typeof import("../../components/BrandCard.vue")['default']>
  'LazyContactForm': LazyComponent<typeof import("../../components/ContactForm.vue")['default']>
  'LazyContactItem': LazyComponent<typeof import("../../components/ContactItem.vue")['default']>
  'LazyContactSection': LazyComponent<typeof import("../../components/ContactSection.vue")['default']>
  'LazyLogoSite': LazyComponent<typeof import("../../components/LogoSite.vue")['default']>
  'LazyMediaCard': LazyComponent<typeof import("../../components/MediaCard.vue")['default']>
  'LazyMediaSection': LazyComponent<typeof import("../../components/MediaSection.vue")['default']>
  'LazyNumbers': LazyComponent<typeof import("../../components/Numbers.vue")['default']>
  'LazyOffersCarousel': LazyComponent<typeof import("../../components/OffersCarousel.vue")['default']>
  'LazyOffersSection': LazyComponent<typeof import("../../components/OffersSection.vue")['default']>
  'LazyTextBanner': LazyComponent<typeof import("../../components/TextBanner.vue")['default']>
  'LazyTrustedBrandsSection': LazyComponent<typeof import("../../components/TrustedBrandsSection.vue")['default']>
  'LazyWhyOffline': LazyComponent<typeof import("../../components/WhyOffline.vue")['default']>
  'LazyPrimaryButton': LazyComponent<typeof import("../../components/primaryButton.vue")['default']>
  'LazyTituloPrimary': LazyComponent<typeof import("../../components/tituloPrimary.vue")['default']>
  'LazyTituloSecondary': LazyComponent<typeof import("../../components/tituloSecondary.vue")['default']>
  'LazyNuxtWelcome': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  'LazyNuxtLayout': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  'LazyNuxtErrorBoundary': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  'LazyClientOnly': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']>
  'LazyDevOnly': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']>
  'LazyServerPlaceholder': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  'LazyNuxtLink': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  'LazyNuxtLoadingIndicator': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  'LazyNuxtTime': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  'LazyNuxtRouteAnnouncer': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  'LazyNuxtImg': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
  'LazyNuxtPicture': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
  'LazyNuxtPage': LazyComponent<typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']>
  'LazyNoScript': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  'LazyLink': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']>
  'LazyBase': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']>
  'LazyTitle': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']>
  'LazyMeta': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']>
  'LazyStyle': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']>
  'LazyHead': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']>
  'LazyHtml': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']>
  'LazyBody': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']>
  'LazyNuxtIsland': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
