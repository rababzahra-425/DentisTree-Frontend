import React, { useEffect } from 'react';
import aboutImg from '../assets/img/patientimg.png';
import noprofileimg from '../assets/img/noprofile.jpg'
/* ── AOS-like lightweight hook ─────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-aos]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const doctors = [
  {
    name: 'Dr. Iqra Rasool',
    title: 'BDS (Nishter), R.D.S, C-Ortho',
    role: 'Female Dental Surgeon',
    bio: 'Expert in Family Dentistry and general dental surgery. Known for her gentle approach and expertise in aligning smiles.',
    experience: '8+ Years',
    patients: '2,500+',
    photo: noprofileimg,
  },
  {
    name: 'Dr. Hafiz Mashood Ahmed',
    title: 'BDS (Demont), R.D.S, C-Implant',
    role: 'Oral & Maxillofacial Surgeon',
    bio: 'Expert in complex dental implants and facial reconstructive surgeries at Mayo Hospital Lahore.',
    experience: '14+ Years',
    patients: '3,200+',
    photo: noprofileimg,
  },
  {
    name: 'Dr. Anum Mashood',
    title: 'BDS (Nishter), R.D.S, F.C.P.S, OMFS',
    role: 'Oral & Maxillofacial Surgeon',
    bio: 'Dedicated to providing high-end surgical care and advanced restorative treatments with precision.',
    experience: '10+ Years',
    patients: '2,800+',
    photo: noprofileimg,
  },
  {
    name: 'Dr. Qurat-ul-Ain Abdullah',
    title: 'BDS (FUI), R.D.S, M.S.P.H (HSA)',
    role: 'Public Health Specialist',
    bio: 'Expert in Family Dentistry. She focuses on preventive care and ensuring long-term oral hygiene.',
    experience: '8+ Years',
    patients: '2,000+',
    photo: noprofileimg,
  }
];

const AboutPage = () => {
  useScrollReveal();

  return (
    <div className="about-wrapper">
      <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@700;900&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />

      <style>{`
        /* ── AOS Animations ── */
        [data-aos] {
          opacity: 0;
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        [data-aos="fade-up"]   { transform: translateY(40px); }
        [data-aos="fade-left"] { transform: translateX(40px); }
        [data-aos="fade-right"]{ transform: translateX(-40px); }
        [data-aos="zoom-in"]   { transform: scale(0.88); }
        [data-aos].aos-animate {
          opacity: 1 !important;
          transform: none !important;
        }

        .about-wrapper { font-family: 'Poppins', sans-serif; background: #fff; color: #333; overflow-x: hidden; }

        /* ── SHARED HERO (matches Contact & Gallery) ── */
        .page-header {
          background: linear-gradient(rgba(0,30,60,0.84), rgba(0,30,60,0.84)),
            url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1920&q=80');
          background-size: cover;
          background-position: center;
          padding: clamp(80px, 9vw, 130px) 20px clamp(55px, 7vw, 100px);
          text-align: center;
          color: white;
          position: relative;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
        }
        .page-header::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 70% 60% at 50% 0%, rgba(0,151,178,0.18), transparent);
          pointer-events: none;
        }
        /* dot pattern */
        .page-header::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px);
          background-size: 30px 30px;
          pointer-events: none;
        }
        .page-header-inner {
          position: relative;
          z-index: 1;
          max-width: 860px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }
        .page-hero-eyebrow {
          font-size: clamp(0.66rem, 1.8vw, 0.74rem);
          font-weight: 700;
          letter-spacing: clamp(1.2px, 0.35vw, 2.8px);
          text-transform: uppercase;
          color: rgba(147,197,253,0.92);
          margin: 0 auto 12px;
          display: inline-block;
          max-width: 100%;
          line-height: 1.45;
          word-break: break-word;
          overflow-wrap: break-word;
        }
        .page-header h1 {
          font-family: 'Merriweather', serif;
          font-size: clamp(1.6rem, 4.5vw, 3.4rem);
          margin: 0 0 12px;
          font-weight: 900;
          line-height: 1.2;
          letter-spacing: -0.5px;
          word-break: break-word;
          overflow-wrap: break-word;
        }
        .page-header h1 span,
        .page-hero-subtitle {
          display: block;
          font-weight: 400;
          font-size: clamp(0.58em, 2.2vw, 0.7em);
          margin-top: 8px;
          line-height: 1.35;
          color: rgba(224, 242, 254, 0.95);
          letter-spacing: normal;
        }
        .page-header p {
          color: rgba(255,255,255,0.75);
          font-size: clamp(0.88rem, 2.2vw, 1.05rem);
          font-weight: 300;
          margin: 0 auto;
          max-width: 580px;
          line-height: 1.65;
          word-break: break-word;
          overflow-wrap: break-word;
        }
        .page-hero-divider {
          width: 50px;
          height: 3px;
          background: linear-gradient(90deg, #0097b2, #00aaff);
          border-radius: 2px;
          margin: 18px auto;
        }

        /* ── STORY ── */
        .main-story { padding: 90px 10% 60px; display: flex; align-items: center; gap: 60px; flex-wrap: wrap; }
        .story-img { flex: 1; min-width: 300px; position: relative; }
        .story-img img { width: 100%; border-radius: 20px; box-shadow: 0 15px 40px rgba(0,0,0,0.1); display: block; }
        .story-content { flex: 1.2; min-width: 300px; }
        .label-pill { background: #e0f2fe; color: #0097b2; padding: 6px 16px; border-radius: 50px; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; }
        .story-content h2 { font-family: 'Merriweather', serif; color: #003366; font-size: clamp(1.8rem, 3vw, 2.5rem); margin: 18px 0; line-height: 1.25; }
        .story-content p { line-height: 1.85; color: #555; font-size: 1rem; }

        /* ── WHATSAPP ── */
        .whatsapp-cta-panel {
          background: #f8fafc;
          border-top: 1px solid #edf2f7;
          border-bottom: 1px solid #edf2f7;
          padding: 60px 20px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .whatsapp-cta-panel h3 {
          font-family: 'Merriweather', serif;
          color: #003366;
          font-size: clamp(1.4rem, 4vw, 2rem);
          margin-bottom: 12px;
          line-height: 1.3;
          word-break: break-word;
          overflow-wrap: break-word;
        }
        .whatsapp-cta-panel p {
          color: #64748b;
          margin: 0 auto 28px;
          font-size: clamp(0.92rem, 2.5vw, 1.05rem);
          line-height: 1.7;
          max-width: 620px;
        }
        .btn-wa {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: #25D366;
          color: white !important;
          padding: 15px 38px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 700;
          font-size: 1rem;
          transition: all 0.3s ease;
          box-shadow: 0 10px 24px rgba(37,211,102,0.22);
          max-width: 100%;
          box-sizing: border-box;
          white-space: nowrap;
        }
        .btn-wa:hover {
          background: #1da851;
          transform: translateY(-3px);
          color: #fff !important;
          box-shadow: 0 14px 30px rgba(37,211,102,0.32);
        }
        .btn-wa i {
          font-size: 1.25rem;
          line-height: 1;
        }

        /* ── DOCTORS ── */
        .doctors-section { padding: 80px 10% 100px; background: #fff; }
        .section-header { text-align: center; margin-bottom: 60px; }
        .section-header h2 { font-family: 'Merriweather', serif; color: #003366; font-size: clamp(1.8rem, 3vw, 2.4rem); margin-top: 14px; }

        .docs-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          align-items: stretch;
        }

        .doc-card-v4 {
          background: #fff;
          border-radius: 18px;
          border: 1px solid #f1f5f9;
          display: flex;
          flex-direction: column;
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s;
          height: 100%;
          box-shadow: 0 4px 16px rgba(0,0,0,0.04);
          overflow: hidden;
        }
        .doc-card-v4:hover {
          transform: translateY(-10px);
          border-color: #0097b2;
          box-shadow: 0 20px 40px rgba(0,51,102,0.1);
        }

        /* ── FIXED: consistent square thumbnail ── */
        .doc-thumb {
          width: 100%;
          aspect-ratio: 1 / 1;       /* perfect square */
          overflow: hidden;
          flex-shrink: 0;
        }
        .doc-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;          /* fill the square, crop edges */
          object-position: top center; /* keep face in frame */
          display: block;
          transition: transform 0.5s ease;
        }
        .doc-card-v4:hover .doc-thumb img { transform: scale(1.05); }

        .doc-info { padding: 22px 20px 16px; text-align: center; flex-grow: 1; display: flex; flex-direction: column; }
        .doc-info h3 { font-family: 'Merriweather', serif; font-size: 1.05rem; color: #003366; margin-bottom: 6px; }
        .doc-info .title { color: #0097b2; font-size: 0.75rem; font-weight: 700; display: block; margin-bottom: 10px; line-height: 1.4; }
        .doc-info p { font-size: 0.82rem; color: #64748b; line-height: 1.65; margin: 0; }

        .stat-bar {
          display: flex;
          justify-content: space-around;
          padding: 16px 10px;
          background: #f8fafc;
          border-top: 1px solid #f1f5f9;
          margin-top: auto;
        }
        .stat-item b { display: block; font-size: 0.95rem; color: #003366; font-weight: 700; }
        .stat-item small { font-size: 0.65rem; color: #94a3b8; text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px; }

        /* ── RESPONSIVE ── */
        @media (max-width: 1200px) { .docs-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 767.98px) {
          [data-aos="fade-left"],
          [data-aos="fade-right"] {
            transform: translateY(22px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          [data-aos] {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }
        @media (max-width: 768px) {
          .docs-grid { grid-template-columns: 1fr; }
          .main-story { padding: 50px 5%; gap: 36px; }
          .whatsapp-cta-panel { padding: 45px 16px; }
          .page-header { padding: 75px 16px 52px; }
          .page-header h1 { font-size: clamp(1.48rem, 5.5vw, 2.1rem); line-height: 1.22; letter-spacing: -0.2px; }
          .page-hero-eyebrow { letter-spacing: 1.6px; margin-bottom: 10px; }
          .page-hero-divider { width: 42px; margin: 14px auto; }
        }
        @media (max-width: 480px) {
          .whatsapp-cta-panel { padding: 40px 14px; }
          .btn-wa {
            width: 100%;
            max-width: 320px;
            padding: 13px 20px;
            font-size: 0.95rem;
          }
          .page-header { padding: 60px 14px 42px; }
          .page-header h1 { font-size: clamp(1.28rem, 5.8vw, 1.65rem); }
          .page-header h1 span,
          .page-hero-subtitle { margin-top: 6px; font-size: 0.65em; }
          .page-hero-eyebrow { font-size: 0.64rem; letter-spacing: 1px; }
          .page-header p { font-size: 0.86rem; line-height: 1.55; }
        }
        @media (max-width: 340px) {
          .btn-wa {
            font-size: 0.88rem;
            padding: 12px 14px;
            gap: 8px;
          }
          .page-header { padding: 50px 10px 35px; }
          .page-header h1 { font-size: 1.18rem; }
          .page-hero-eyebrow { font-size: 0.6rem; letter-spacing: 0.5px; }
        }
      `}</style>

      {/* ── HERO ──────────────────────────────────────── */}
      <header className="page-header">
        <div className="page-header-inner">
          <span className="page-hero-eyebrow" data-aos="fade-up">About DentisTree — Best Dental Clinic in Sahiwal</span>
          <h1 data-aos="fade-up" data-aos-delay="80">
            Expert Dental Care in Sahiwal
            <span className="page-hero-subtitle">Female Dentist Available</span>
          </h1>
          <div className="page-hero-divider" data-aos="fade-up" data-aos-delay="140" />
          <p data-aos="fade-up" data-aos-delay="180">
            Compassionate care. Expert hands. Beautiful smiles — in Sahiwal, Punjab.
          </p>
        </div>
      </header>

      {/* ── STORY ─────────────────────────────────────── */}
      <section className="main-story">
        <div className="story-img" data-aos="fade-right">
          <img
            src={aboutImg}
            alt="Patient receiving dental treatment at DentisTree Clinic Sahiwal — best dental clinic in Sahiwal"
          />
        </div>
        <div className="story-content" data-aos="fade-left">
          <span className="label-pill">Best Dental Clinic in Sahiwal</span>
          <h2>Your Journey to a Healthy Smile in Sahiwal</h2>
          <p>
            DentisTree is built with a vision to provide professional and compassionate
            dental care in Sahiwal. We combine years of experience with digital
            dentistry to provide results that last. Our team — including qualified
            female dentists — ensures that every visit is comfortable, safe, and
            tailored to your specific dental needs.
          </p>
        </div>
      </section>

      {/* ── WHATSAPP CTA ──────────────────────────────── */}
      <section className="whatsapp-cta-panel" aria-label="Book appointment at DentisTree Sahiwal via WhatsApp">
        <h3 data-aos="fade-up">Ready to Meet Our Team in Sahiwal?</h3>
        <p data-aos="fade-up" data-aos-delay="80">Expert consultants are just a message away. Get same-week appointments easily at our Sahiwal clinic.</p>
        <a
          href="https://wa.me/923217450249"
          className="btn-wa"
          data-aos="zoom-in"
          data-aos-delay="160"
          aria-label="Book a dental appointment at DentisTree Sahiwal via WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-whatsapp" aria-hidden="true"></i> Book via WhatsApp
        </a>
      </section>

      {/* ── DOCTORS ───────────────────────────────────── */}
      <section className="doctors-section" aria-label="Dental team at DentisTree Clinic Sahiwal">
        <div className="section-header" data-aos="fade-up">
          <span className="label-pill">Our Specialists</span>
          <h2>Qualified Dentists in Sahiwal — Female Doctors Available</h2>
        </div>

        <div className="docs-grid">
          {doctors.map((doc, idx) => (
            <div
              key={idx}
              className="doc-card-v4"
              data-aos="fade-up"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="doc-thumb">
                <img
                  src={doc.photo}
                  alt={`${doc.name} — ${doc.role} at DentisTree Dental Clinic Sahiwal`}
                />
              </div>
              <div className="doc-info">
                <h3>{doc.name}</h3>
                <span className="title">{doc.title}</span>
                <p>{doc.bio}</p>
              </div>
              <div className="stat-bar">
                <div className="stat-item">
                  <b>{doc.experience}</b>
                  <small>Experience</small>
                </div>
                <div className="stat-item">
                  <b>{doc.patients}</b>
                  <small>Patients</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;