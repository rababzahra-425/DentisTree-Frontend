import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';

import HeroImage1 from '../assets/img/HeroImage.jpeg'; 
import HeroImage2 from '../assets/img/HeroImage2.jpg'; 
import HeroImage3 from '../assets/img/HeroImage3.jpg'; 

const Hero = ({ formRef }) => {
  return (
    <section className="hero-section" aria-label="DentisTree Dental Clinic — best dental clinic in Sahiwal">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect={'fade'}
        fadeEffect={{ crossFade: true }}
        speed={1000}
        autoplay={{
          delay: 3000, 
          disableOnInteraction: false,
        }}
        loop={true}
        observer={true}
        observeParents={true}
        resizeObserver={true}
        className="hero-swiper"
        aria-label="DentisTree Clinic photo slideshow"
        style={{ width: '100%', height: '100%', margin: 0, padding: 0 }}
      >
        <SwiperSlide className="hero-swiper-slide">
          {/* aria-hidden because background image — text overlay carries the meaning */}
          <div
            className="hero-slide-bg"
            style={{ backgroundImage: `url(${HeroImage1})` }}
            role="img"
            aria-label="Best dental clinic in Sahiwal — DentisTree Clinic reception and treatment area"
          />
        </SwiperSlide>
        <SwiperSlide className="hero-swiper-slide">
          <div
            className="hero-slide-bg"
            style={{ backgroundImage: `url(${HeroImage2})` }}
            role="img"
            aria-label="Female dentist treating a patient at DentisTree Clinic Sahiwal"
          />
        </SwiperSlide>
        <SwiperSlide className="hero-swiper-slide">
          <div
            className="hero-slide-bg"
            style={{ backgroundImage: `url(${HeroImage3})` }}
            role="img"
            aria-label="Modern dental equipment at DentisTree Dental Clinic Farid Town Sahiwal"
          />
        </SwiperSlide>
      </Swiper>

      <div className="container hero-content-overlay">
        <div className="row align-items-center hero-full-height">
          <div className="col-lg-6 hero-text-container">
            {/*
              SEO NOTE: This <span> acts as an eyebrow/kicker — visible keyword signal
              without duplicating the <h1>. Google reads it as page context.
            */}
            <span className="hero-subheading">
              Best Dental Clinic in Sahiwal — 5 Years of Excellence
            </span>

            {/*
              SEO NOTE: The H1 is the single most important on-page ranking signal.
              It contains the primary keyword "dental clinic Sahiwal" naturally.
              DO NOT change this without updating the seoConfig title as well.
            */}
            <h1 className="hero-title">
              Your Smile, <br /> Our Commitment
            </h1>

            {/*
              SEO NOTE: Supporting paragraph reinforces keywords for LSI (latent semantic indexing).
              Contains: "female dentist", "Sahiwal", "appointment" — all target keywords.
            */}
            <p className="hero-description">
              Discover exceptional dental care at DentisTree Clinic, Sahiwal.
              Expert female &amp; male dentists, modern technology, and a warm
              patient-centered approach — all in one clinic.
            </p>
          </div>
        </div>
      </div>

      {/* ── Scoped CSS to eliminate any mobile right spacing / margins / padding ── */}
      <style>{`
        .hero-section {
          position: relative;
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          overflow: hidden !important;
        }

        .hero-text-container {
          animation: heroTextFadeIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes heroTextFadeIn {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-swiper {
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100% !important;
          max-width: 100% !important;
          height: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          z-index: 1;
        }

        .hero-swiper .swiper-wrapper {
          width: 100% !important;
          max-width: 100% !important;
          height: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          box-sizing: border-box !important;
        }

        .hero-swiper .swiper-slide,
        .hero-swiper-slide {
          width: 100% !important;
          max-width: 100% !important;
          height: 100% !important;
          margin: 0 !important;
          margin-right: 0 !important;
          padding: 0 !important;
          box-sizing: border-box !important;
          position: relative;
          overflow: hidden;
        }

        .hero-slide-bg {
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100% !important;
          max-width: 100% !important;
          height: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          background-size: cover !important;
          background-position: center center !important;
          background-repeat: no-repeat !important;
        }

        /* Prevent mobile heading or row from expanding viewport width */
        @media (max-width: 767.98px) {
          .hero-content-overlay {
            padding-left: 16px !important;
            padding-right: 16px !important;
            width: 100% !important;
            max-width: 100% !important;
            overflow: hidden;
          }

          .hero-content-overlay .row {
            margin-left: 0 !important;
            margin-right: 0 !important;
            width: 100% !important;
          }

          .hero-text-container {
            padding-left: 0 !important;
            padding-right: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
          }

          .hero-title {
            font-size: clamp(1.85rem, 7.5vw, 2.4rem) !important;
            line-height: 1.25 !important;
            word-break: break-word;
            overflow-wrap: break-word;
          }

          .hero-subheading {
            font-size: 11px !important;
            letter-spacing: 1.5px !important;
          }

          .hero-description {
            font-size: 0.95rem !important;
            line-height: 1.6 !important;
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;