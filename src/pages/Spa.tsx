import { useTranslation } from 'react-i18next'
import { Clock } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ImageGallery from '@/components/ImageGallery'
import { useGalleryImages } from '@/hooks/useGallery'

export default function Spa() {
  const { t } = useTranslation()
  const poolImages = useGalleryImages('pool')
  const spaImages = useGalleryImages('spa')

  return (
    <>
      <PageHero
        image="/images/spa/5.webp"
        title={t('spa.heroTitle')}
        subtitle={t('spa.heroSubtitle')}
        expanded
      />

      {/* Pool section */}
      <AnimatedSection className="container-luxe grid grid-cols-1 items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <div className="mb-5 h-1 w-14 rounded-full bg-gold-500" />
          <div className="section-eyebrow">{t('spa.poolEyebrow')}</div>
          <h2 className="mb-6 font-sans text-3xl font-medium leading-tight text-charcoal md:text-4xl">{t('spa.poolTitle')}</h2>
          <p className="text-base leading-8 text-gray-600">{t('spa.poolText')}</p>
          <div className="mt-8 inline-flex items-center gap-4 rounded-xl bg-cream px-5 py-4 text-sm font-medium text-charcoal">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
              <Clock size={20} className="text-gold-600" strokeWidth={1.7} />
            </span>
            {t('spa.poolHours')}
          </div>
        </div>
        <div className="relative mx-auto h-[390px] w-full max-w-[560px] sm:h-[480px]">
          <img
            src="/images/Photo-Spa-et-Detente-2.jpg"
            alt="Piscine"
            className="absolute right-0 top-0 h-[82%] w-[82%] rounded-2xl object-cover shadow-card"
            loading="lazy"
          />
          <img
            src="/images/Photo-Gallerie-2-1200.jpg"
            alt="Piscine et jardin"
            className="absolute bottom-0 left-0 h-[56%] w-[52%] rounded-2xl border-[6px] border-white object-cover shadow-card"
            loading="lazy"
          />
        </div>
      </AnimatedSection>

      {/* Spa section */}
      <section className="bg-cream">
        <div className="container-luxe grid grid-cols-1 items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 mx-auto h-[390px] w-full max-w-[560px] sm:h-[480px] lg:order-1">
            <img
              src="/images/Photo-Gallerie-3-1200.jpg"
              alt="Spa"
              className="absolute left-0 top-0 h-[82%] w-[82%] rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
            <img
              src="/images/Photo-Gallerie-4-1200.jpg"
              alt="Ambiance spa"
              className="absolute bottom-0 right-0 h-[56%] w-[52%] rounded-2xl border-[6px] border-cream object-cover shadow-card"
              loading="lazy"
            />
          </div>
          <div className="order-1 max-w-xl lg:order-2">
            <div className="mb-5 h-1 w-14 rounded-full bg-gold-500" />
            <div className="section-eyebrow">{t('spa.spaEyebrow')}</div>
            <h2 className="mb-6 font-sans text-3xl font-medium leading-tight text-charcoal md:text-4xl">{t('spa.spaTitle')}</h2>
            <p className="text-base leading-8 text-gray-600">{t('spa.spaText')}</p>
            <div className="mt-8 inline-flex items-center gap-4 rounded-xl bg-white px-5 py-4 text-sm font-medium text-charcoal">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream">
                <Clock size={20} className="text-gold-600" strokeWidth={1.7} />
              </span>
              {t('spa.spaHours')}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow={t('home.galleryEyebrow')} title={t('spa.heroTitle')} />
          <div className="mt-14">
            <ImageGallery images={[...poolImages, ...spaImages]} columns={4} />
          </div>
        </div>
      </section>
    </>
  )
}
