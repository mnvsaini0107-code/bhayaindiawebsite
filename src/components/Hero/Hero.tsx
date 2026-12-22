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
    eyebrowHi: "BHAYA INDIA — सीधे ग्राहकों के लिए ऑनलाइन स्टोर",
    headlineEn: "Authentic Indian Festive, Ritual & Gift Collections",
    headlineHi: "प्रामाणिक भारतीय पूजा, उत्सव एवं विवाह संग्रह",
    subheadlineEn:
      "Shop handcrafted Puja Malas, Wedding Essentials, Festive Garlands, and Indian Handicrafts — quality-checked and delivered across India.",
    subheadlineHi:
      "हस्तनिर्मित पूजा माला, विवाह सामग्री, भव्य जयमाला और भारतीय हस्तशिल्प की सीधी ऑनलाइन खरीदारी — पारदर्शी गुणवत्ता और भरोसेमंद सेवा के साथ।",
    image: "/assets/products/shubh-vivah-soop-okhali-set.jpg",
    tagEn: "Wedding & Ritual Essentials",
    tagHi: "विवाह एवं संस्कार सामग्री",
    categoryHref: "/products?category=wedding-marriage-items",
  },
  {
    id: 2,
    eyebrowEn: "HANDCRAFTED FESTIVE & CEREMONIAL GARLANDS",
    eyebrowHi: "हस्तनिर्मित उत्सव एवं धार्मिक जयमाला",
    headlineEn: "Grand Festive Garlands & Sacred Deity Malas",
    headlineHi: "भव्य उत्सव मालाएं एवं पावन जयमाला संग्रह",
    subheadlineEn:
      "Vibrant tiered flower garlands, moti malas, and royal dulha haars crafted with timeless Indian artisan skill.",
    subheadlineHi:
      "पारंपरिक कारीगरी से निर्मित भव्य पुष्प मालाएं, मोती मालाएं और राजसी दूल्हा हार सीधे अपने घर मंगाएं।",
    image: "/assets/products/large-flower-garland-grand-multicolour.jpg",
    tagEn: "Festive Garlands",
    tagHi: "भव्य पुष्प मालाएं",
    categoryHref: "/products?category=large-flower-garlands",
  },
  {
    id: 3,
    eyebrowEn: "AUTHENTIC PUJA SAMAGRI & HANDICRAFT",
    eyebrowHi: "पवित्र पूजा सामग्री एवं हस्तशिल्प धरोहर",
    headlineEn: "Artisanal Puja Kalash & Sacred Ritual Ensembles",
    headlineHi: "कलात्मक पूजा कलश एवं पावन अनुष्ठान सामग्री",
    subheadlineEn:
      "Bring home handcrafted ceremonial kalash, decorative ritual thaals, and auspicious gifts rooted in Indian tradition.",
    subheadlineHi:
      "भारतीय परंपरा, आस्था और शुद्धता से परिपूर्ण हस्तनिर्मित पूजा कलश, थाली सेट व पारंपरिक उपहार।",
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
                  ? "प्रामाणिक भारतीय उत्पाद • सीधी ऑनलाइन खरीदारी"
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
