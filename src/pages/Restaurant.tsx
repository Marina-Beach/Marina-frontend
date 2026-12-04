import { useTranslation } from 'react-i18next'
import { Clock, ChefHat } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ImageGallery from '@/components/ImageGallery'
import { useGalleryImages } from '@/hooks/useGallery'

export default function Restaurant() {
  const { t } = useTranslation()
  const restaurantImages = useGalleryImages('restaurant')

  const specialties = ['specialty1', 'specialty2', 'specialty3', 'specialty4']

  return (
    <>
      <PageHero
        image="/images/Photo-Bar-et-Restaurants-1200.jpg"
        title={t('restaurant.heroTitle')}
        subtitle={t('restaurant.heroSubtitle')}
        expanded
      />

      {/* Section intro */}
      <AnimatedSection className="container-luxe py-16 md:py-20">
        <div className="mx-auto max-w-6xl rounded-2xl border border-gold-200/70 bg-white px-6 py-12 text-center md:px-16 md:py-14">
          <div className="mx-auto mb-7 h-1 w-16 rounded-full bg-gold-500" />
          <div className="mb-4 text-xs font-medium uppercase tracking-widest2 text-gold-600 md:text-sm">
            {t('restaurant.sectionEyebrow')}
          </div>
          <h2 className="mx-auto max-w-4xl text-balance font-sans text-4xl font-medium leading-[1.12] text-charcoal md:text-5xl">
            {t('restaurant.sectionTitle')}
          </h2>
          <p className="mx-auto mt-7 max-w-4xl text-center text-base leading-8 text-gray-600 md:text-lg md:leading-8">
            {t('restaurant.sectionText')}
          </p>
        </div>
      </AnimatedSection>

      {/* Warm table + Dishes + Bar (3-column feature) */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { titleKey: 'warmTableTitle', textKey: 'warmTableText', img: '/images/restaurant/terrace-real.jpg' },
            { titleKey: 'dishesTitle', textKey: 'dishesText', img: '/images/restaurant/dish-real.jpg' },
            { titleKey: 'barTitle', textKey: 'barText', img: '/images/restaurant/cocktails-real.jpg' },
          ].map((item, idx) => (
            <AnimatedSection key={item.titleKey} delay={idx * 0.1} className="bg-white rounded-md overflow-hidden shadow-card">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={item.img} alt={t(`restaurant.${item.titleKey}`)} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg mb-2">{t(`restaurant.${item.titleKey}`)}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{t(`restaurant.${item.textKey}`)}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Hours + Specialties */}
      <AnimatedSection className="bg-cream py-16 md:py-20">
        <div className="container-luxe grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-7 shadow-card md:p-10">
            <h3 className="mb-9 flex items-center gap-4 font-sans text-2xl font-medium text-charcoal md:text-3xl">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream">
                <Clock className="text-gold-600" size={25} strokeWidth={1.7} />
              </span>
              {t('restaurant.hoursTitle')}
            </h3>
            <div>
              {[
                ['breakfast', 'breakfastHours'],
                ['lunch', 'lunchHours'],
                ['dinner', 'dinnerHours'],
              ].map(([label, hours], idx) => (
                <div
                  key={label}
                  className={`flex items-center justify-between gap-4 py-5 ${
                    idx < 2 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <span className="font-medium text-charcoal">{t(`restaurant.${label}`)}</span>
                  <span className="shrink-0 font-medium text-gold-700">{t(`restaurant.${hours}`)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-7 shadow-card md:p-10">
            <h3 className="mb-9 flex items-center gap-4 font-sans text-2xl font-medium text-charcoal md:text-3xl">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream">
                <ChefHat className="text-gold-600" size={25} strokeWidth={1.7} />
              </span>
              {t('restaurant.specialtiesTitle')}
            </h3>
            <ul className="space-y-5">
              {specialties.map((key) => (
                <li key={key} className="flex items-start gap-4 text-charcoal">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold-500" />
                  <span className="leading-6">{t(`restaurant.${key}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AnimatedSection>

      {/* Menu temporarily disabled */}
      {/*
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading title={t('restaurant.menuTitle')} text={t('restaurant.menuText')} />

          <div className="mt-14 max-w-5xl mx-auto overflow-hidden rounded-md shadow-card bg-white">
            <img
              src="/images/restaurant/menu-snack-hd.png"
              alt={t('restaurant.menuTitle')}
              className="w-full h-auto"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="mt-14 max-w-4xl mx-auto space-y-12">
            {menuSections.length > 0 ? menuSections.map((section) => (
              <div key={section.id}>
                <h3 className="font-serif text-2xl text-gold-600 mb-6 text-center">
                  {lang === 'en' ? section.titleEn : section.title}
                </h3>
                <div className="space-y-4">
                  {section.items.map((item) => (
                    <div key={item.id} className="border-b border-gray-200 pb-3">
                      <div>
                        <div className="font-medium text-charcoal">{lang === 'en' ? item.nameEn : item.name}</div>
                        <div className="text-sm text-gray-500">{lang === 'en' ? item.descriptionEn : item.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )) : (
              <p className="text-center text-gray-600">Menu not available at the moment.</p>
            )}
          </div>
        </div>
      </section>
      */}

      {/* Gallery + CTA */}
      <AnimatedSection className="container-luxe py-20 md:py-24">
        <SectionHeading title={t('restaurant.ctaTitle')} />
        <div className="mt-14">
          <ImageGallery images={restaurantImages} columns={4} />
        </div>
      </AnimatedSection>
    </>
  )
}
