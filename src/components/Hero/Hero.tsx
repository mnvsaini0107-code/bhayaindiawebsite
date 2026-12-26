"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";
import { useLanguage } from "@/context/LanguageContext";

interface HeroSlide {
  id: number;
  eyebrowEn: string;
  eyebrowHi: string;
  headlineEn: string;
  headlineHi: string;
  subheadlineEn: string;
  subheadlineHi: string;
  image: string;
  tagEn: string;
  tagHi: string;
  categoryHref: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    eyebrowEn: "BHAYA INDIA — DIRECT TO CONSUMER STORE",
    eyebrowHi: "BHAYA INDIA — आपका अपना ऑनलाइन स्टोर",
    headlineEn: "Authentic Indian Festive, Ritual & Gift Collections",
    headlineHi: "असली भारतीय पूजा, त्योहार और शादी का कलेक्शन",
    subheadlineEn:
      "Shop handcrafted Puja Malas, Wedding Essentials, Festive Garlands, and Indian Handicrafts — quality-checked and delivered across India.",
    subheadlineHi:
      "हाथ से बनी पूजा माला, शादी का सामान, जयमाला और हैंडीक्राफ्ट ऑनलाइन खरीदें — अच्छी क्वालिटी और पूरे भारत में डिलीवरी के साथ।",
    image: "/assets/products/shubh-vivah-soop-okhali-set.jpg",
    tagEn: "Wedding & Ritual Essentials",
    tagHi: "शादी और पूजा सामग्री",
    categoryHref: "/products?category=wedding-marriage-items",
  },
  {
    id: 2,
    eyebrowEn: "HANDCRAFTED FESTIVE & CEREMONIAL GARLANDS",
    eyebrowHi: "हाथ से बनी त्योहार और पूजा मालाएं",
    headlineEn: "Grand Festive Garlands & Sacred Deity Malas",
    headlineHi: "सुंदर त्योहार मालाएं और भगवान जयमाला",
    subheadlineEn:
      "Vibrant tiered flower garlands, moti malas, and royal dulha haars crafted with timeless Indian artisan skill.",
    subheadlineHi:
      "कारीगरों की बनाई सुंदर फूल मालाएं, मोती माला और दूल्हा हार सीधे अपने घर मंगाएं।",
    image: "/assets/products/large-flower-garland-grand-multicolour.jpg",
    tagEn: "Festive Garlands",
    tagHi: "त्योहार मालाएं",
    categoryHref: "/products?category=large-flower-garlands",
  },
  {
    id: 3,
    eyebrowEn: "AUTHENTIC PUJA SAMAGRI & HANDICRAFT",
    eyebrowHi: "शुद्ध पूजा सामग्री और हैंडीक्राफ्ट",
    headlineEn: "Artisanal Puja Kalash & Sacred Ritual Ensembles",
    headlineHi: "सुंदर पूजा कलश और पूजा थाली सेट",
    subheadlineEn:
      "Bring home handcrafted ceremonial kalash, decorative ritual thaals, and auspicious gifts rooted in Indian tradition.",
    subheadlineHi:
      "अपने घर और त्योहारों के लिए हाथ से बने पूजा कलश, थाली सेट और खास गिफ्ट्स मंगाएं।",
    image: "/assets/products/puja-kalash-and-thali-ensemble.jpg",
    tagEn: "Puja Samagri",
    tagHi: "पूजा सामग्री",
    categoryHref: "/products?category=puja-samagri",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t, language } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section className={styles.heroSection} aria-label="Welcome to Bhaya India Store">
      <div className="container">
        <div className={styles.heroLayout}>
          {/* Shopping-Focused Copy Column */}
          <div className={styles.heroCopy}>
            <div className="eyebrow eyebrow--gold">
              <span className="eyebrow-line" />
              {language === "hi" ? slide.eyebrowHi : slide.eyebrowEn}
            </div>

            <h1 className={styles.heroHeading}>
              {language === "hi" ? slide.headlineHi : slide.headlineEn}
            </h1>

            <p className={styles.heroSubtext}>
              {language === "hi" ? slide.subheadlineHi : slide.subheadlineEn}
            </p>

            <div className={styles.heroCtas}>
              <Link
                href="/products"
                className="btn btn-primary"
                id="hero-shop-now-btn"
              >
                {t("heroShopNowCta")}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>

              <Link
                href="/#categories"
                className="btn btn-secondary"
                id="hero-explore-categories-btn"
              >
                {t("heroExploreCategoriesCta")}
              </Link>
            </div>

            <div className={styles.heroNote}>
              <span className={styles.heroNoteDot} />
              <span className="font-devanagari">जहाँ भाया, वहाँ भरोसा</span>
              <span className={styles.heroNoteSep}>·</span>
              <span>
                {language === "hi"
                  ? "असली भारतीय प्रोडक्ट्स • आसान ऑनलाइन शॉपिंग"
                  : "Authentic Indian Products • Direct Online Shopping"}
              </span>
            </div>
          </div>

          {/* Visual Carousel Column */}
          <div className={styles.heroVisualCol}>
            <div className={styles.imageFrame}>
              <Image
                src={slide.image}
                alt={language === "hi" ? slide.headlineHi : slide.headlineEn}
                fill
                priority
                className={styles.heroImage}
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div className={styles.imageOverlay} />

              {/* Clickable Floating Collection Tag */}
              <Link href={slide.categoryHref} className={styles.floatingTag}>
                <span className={styles.tagDot} />
                <span>{language === "hi" ? slide.tagHi : slide.tagEn}</span>
              </Link>

              {/* Slider Arrow Controls */}
              <div className={styles.sliderArrows}>
                <button
                  type="button"
                  onClick={prevSlide}
                  className={styles.arrowBtn}
                  aria-label={t("previous")}
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className={styles.arrowBtn}
                  aria-label={t("next")}
                >
                  ›
                </button>
              </div>

              {/* Slider Dots */}
              <div className={styles.sliderDots} role="tablist" aria-label="Hero carousel navigation">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    onClick={() => setCurrentSlide(idx)}
                    className={`${styles.dot} ${idx === currentSlide ? styles.dotActive : ""}`}
                    aria-label={`Slide ${idx + 1}`}
                    aria-selected={idx === currentSlide}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
