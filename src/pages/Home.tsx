import { Trans, useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { BedDouble, UtensilsCrossed, Waves, PartyPopper, Sparkles, Leaf, HeartHandshake, Heart, CalendarDays } from 'lucide-react'
import Hero from '@/components/Hero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ImageGallery from '@/components/ImageGallery'
import { useGalleryImages } from '@/hooks/useGallery'

const services = [
  { key: 'service1', icon: BedDouble, image: '/images/Photo-chambre.jpg', link: '/chambres-suites' },
  { key: 'service2', icon: UtensilsCrossed, image: '/images/Photo-Bar-et-Restaurants-1200.jpg', link: '/restaurant' },
  { key: 'service3', icon: Waves, image: '/images/Photo-Gallerie-2-1200.jpg', link: '/piscine-bien-etre' },
  { key: 'service4', icon: PartyPopper, image: '/images/Photo-Evenements-1200.jpg', link: '/reunions-evenements' },
]

const highlights = [
  { key: 'highlight1', icon: Sparkles },
  { key: 'highlight2', icon: Leaf },
  { key: 'highlight3', icon: HeartHandshake },
]

const sisterHotels = [
  { key: 'sister1', image: '/images/homefond.png', link: 'https://www.hotel-la-colongette.com' },
  { key: 'sister2', image: '/images/3.jpg', link: 'https://www.hotel-royal-palace.com' },
  { key: 'sister3', image: '/images/images.jpg', link: 'https://www.hotel-vezobeach.com' },
]

const offerIcons = [Heart, Sparkles, CalendarDays]

export default function Home() {
  const { t } = useTranslation()

  const homeGallery = useGalleryImages()
    .filter((img) => ['rooms', 'restaurant', 'pool', 'discover'].includes(img.category))
    .slice(0, 8)

  return (
    <>
      <Hero />
      {/* Spacer for floating booking bar overlap */}
      <div className="h-16 md:h-14" />

      {/* Introduction */}
      <AnimatedSection className="container-luxe py-16 md:py-20">
        <div className="mx-auto max-w-6xl rounded-2xl border border-gold-200/70 bg-white px-6 py-12 text-center md:px-16 md:py-14">
          <div className="mx-auto mb-7 h-1 w-16 rounded-full bg-gold-500" />
          <div className="mb-4 text-xs font-medium uppercase tracking-widest2 text-gold-600 md:text-sm">
            {t('home.introEyebrow')}
          </div>
          <h2 className="mx-auto max-w-4xl text-balance font-sans text-4xl font-medium leading-[1.12] text-charcoal md:text-5xl">
            {t('home.introTitle')}
          </h2>
          <div className="mx-auto mt-7 max-w-4xl text-center text-base leading-8 text-gray-600 md:text-lg md:leading-8">
            <Trans i18nKey="home.introText" components={{ initial: <span /> }} />
          </div>
        </div>
      </AnimatedSection>

      {/* Services showcase */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.servicesEyebrow')} title={t('home.servicesTitle')} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {services.map((s, idx) => (
              <AnimatedSection key={s.key} delay={idx * 0.1}>
                <Link to={s.link} className="group block h-full overflow-hidden bg-white border border-transparent transition-all duration-300 hover:border-gold-500/40 hover:shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={s.image}
                      alt={t(`home.${s.key}Title`)}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-7 pb-8 pt-6">
                    <s.icon className="mb-4 text-gold-500 transition-transform duration-300 group-hover:translate-x-1" size={24} />
                    <h3 className="mb-3 font-serif text-xl text-charcoal">{t(`home.${s.key}Title`)}</h3>
                    <p className="text-sm leading-6 text-gray-600">{t(`home.${s.key}Text`)}</p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights
      <AnimatedSection className="container-luxe py-20 md:py-28">
        <SectionHeading eyebrow={t('home.highlightsEyebrow')} title={t('home.highlightsTitle')} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mt-14">
          {highlights.map((h) => (
            <div key={h.key} className="text-center">
              <div className="w-14 h-14 rounded-full bg-gold-50 flex items-center justify-center mx-auto mb-5">
                <h.icon className="text-gold-500" size={26} />
              </div>
              <h3 className="font-serif text-lg mb-2">{t(`home.${h.key}`)}</h3>
              <p className="text-sm text-gray-600">{t(`home.${h.key}Text`)}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>
      */}

      {/* Special offers */}
      <section className="relative bg-charcoal py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <SectionHeading eyebrow={t('home.offersEyebrow')} title={t('home.offersTitle')} light />
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {['offer1', 'offer2', 'offer3'].map((key, idx) => (
              <AnimatedSection key={key} delay={idx * 0.1} className="h-full">
                <div
                  className={`group flex h-full min-h-[334px] flex-col rounded-xl border px-8 py-8 transition-all duration-300 md:px-10 md:py-10 ${
                    idx === 1
                      ? 'border-gold-500/50 bg-white/[0.085]'
                      : 'border-white/15 bg-white/[0.025] hover:border-gold-500/60'
                  }`}
                >
                  <div className="mb-8 flex items-start justify-between">
                    <span className="font-serif text-[38px] leading-none text-gold-400">0{idx + 1}</span>
                    {(() => {
                      const Icon = offerIcons[idx]
                      return (
                        <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-gold-500/20 bg-gold-500/20 text-gold-400">
                          <Icon size={23} strokeWidth={1.5} />
                        </span>
                      )
                    })()}
                  </div>
                  <h3 className="mb-4 font-sans text-[26px] font-normal leading-tight text-white">{t(`home.${key}Title`)}</h3>
                  <p className="mb-8 max-w-[330px] text-[15px] leading-7 text-white/75">{t(`home.${key}Text`)}</p>
                  <div className="mt-auto">
                    <Link
                      to={key === 'offer2' ? '/piscine-bien-etre#soins' : '/contact#booking'}
                      className="inline-flex items-center gap-3 border-b border-gold-500/50 pb-2 text-xs uppercase tracking-widest2 text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300"
                    >
                      {t('common.discoverMore')}
                      <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <AnimatedSection className="container-luxe py-24 md:py-32">
        <SectionHeading eyebrow={t('home.galleryEyebrow')} title={t('home.galleryTitle')} />
        <div className="mt-16">
          <ImageGallery images={homeGallery} columns={4} />
        </div>
      </AnimatedSection>

      {/* Sister hotels */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.sisterEyebrow')} title={t('home.sisterTitle')} text={t('home.sisterText')} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {sisterHotels.map((h) => (
              <div key={h.key} className="group bg-white overflow-hidden border border-transparent transition-all duration-300 hover:border-gold-500/40">
                <div className="aspect-[4/3] overflow-hidden">
                  <a href={h.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                    <img src={h.image} alt={t(`home.${h.key}Name`)} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
                  </a>
                </div>
                <div className="px-7 pb-8 pt-6">
                  <h3 className="font-serif text-xl mb-2">{t(`home.${h.key}Name`)}</h3>
                  <div className="text-gold-600 text-xs uppercase tracking-widest2 mb-3">{t(`home.${h.key}Location`)}</div>
                  <p className="text-sm text-gray-600">{t(`home.${h.key}Text`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 overflow-hidden">
        <img src="/images/Photo-Gallerie-2-1200.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 container-luxe text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">{t('home.ctaTitle')}</h2>
          <p className="text-white/80 mb-8">{t('home.ctaText')}</p>
          <Link to="/contact#booking" className="btn-gold">
            {t('common.bookNow')}
          </Link>
        </div>
      </section>
    </>
  )
}
