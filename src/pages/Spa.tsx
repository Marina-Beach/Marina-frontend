import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Clock } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ImageGallery from '@/components/ImageGallery'
import { useGalleryImages } from '@/hooks/useGallery'
import { api } from '@/utils/api'
import { formatAriary } from '@/utils/helpers'
import spaTreatments from '@/data/spa'
import type { SpaTreatment } from '@/types'

export default function Spa() {
  const { t, i18n } = useTranslation()
  const english = i18n.resolvedLanguage?.startsWith('en')
  // La carte s'affiche tout de suite avec les données locales ; celles du
  // back-office la remplacent dès que l'API répond.
  const [treatments, setTreatments] = useState<SpaTreatment[]>(spaTreatments)
  const poolImages = useGalleryImages('pool')
  const spaImages = useGalleryImages('spa')

  useEffect(() => {
    api.getSpa().then((response) => {
      if (response.data?.length) setTreatments(response.data)
    })
  }, [])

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
            alt={t('spa.poolAlt')}
            className="absolute right-0 top-0 h-[82%] w-[82%] rounded-2xl object-cover shadow-card"
            loading="lazy"
          />
          <img
            src="/images/Photo-Gallerie-2-1200.jpg"
            alt={t('spa.poolGardenAlt')}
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
              alt={t('spa.spaAlt')}
              className="absolute left-0 top-0 h-[82%] w-[82%] rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
            <img
              src="/images/Photo-Gallerie-4-1200.jpg"
              alt={t('spa.spaAmbianceAlt')}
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

      {/* Treatment menu */}
      <AnimatedSection id="soins" className="container-luxe scroll-mt-24 py-20 md:py-24">
        <SectionHeading eyebrow={t('spa.spaEyebrow')} title={t('spa.treatmentsTitle')} />
        <ul className="mx-auto mt-12 max-w-3xl divide-y divide-gray-200 border-y border-gray-200">
          {treatments.map((treatment) => (
            <li key={treatment.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
              <div>
                <h3 className="font-sans text-lg font-medium text-charcoal">
                  {(english ? treatment.nameEn : treatment.name) || t(`spa.${treatment.key}`)}
                </h3>
                <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                  <Clock size={14} className="text-gold-600" />
                  {(english ? treatment.durationEn : treatment.duration) || t(`spa.${treatment.durationKey}`)}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <span className="font-medium text-gold-700">{formatAriary(treatment.price, english ? 'en-GB' : 'fr-FR')}</span>
                <Link
                  to="/contact#booking"
                  className="text-xs uppercase tracking-widest2 text-gold-600 underline-offset-4 transition-colors hover:text-gold-500 hover:underline"
                >
                  {t('spa.bookTreatment')}
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-gray-500">{t('spa.treatmentsNotice')}</p>
      </AnimatedSection>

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
