import Image from "next/image";

const socialPlatforms = ["Instagram", "LinkedIn", "WhatsApp", "Facebook"] as const;

type SocialPlatform = (typeof socialPlatforms)[number];

const experiences = [
  {
    role: "Virtual Assistant to the CEO",
    organization: "Foodies and Fit Parfait",
    date: "2026 — Present",
    location: "Ibadan, Oyo State",
    details: [
      "Manage the CEO’s schedule, appointments, calendar, and business correspondence.",
      "Research business needs, equipment, and instruments to support purchasing and operational decisions.",
      "Coordinate bookings, meetings, travel arrangements, and day-to-day administrative tasks.",
      "Organize business records and provide remote and occasional in-person support.",
    ],
  },
  {
    role: "Social Media Support",
    organization: "Dominion Cakes Villa",
    date: "September — October 2026",
    details: [
      "Created and supported social media content to promote cakes and business offerings.",
      "Designed promotional flyers in Canva and prepared product captions.",
      "Assisted with content planning and post scheduling.",
    ],
  },
  {
    role: "Social Media Support",
    organization: "Buks Cakes",
    date: "February 2026",
    details: [
      "Designed promotional flyers in Canva and prepared captions for product promotion.",
      "Created social content suited to the business’s products and supported post planning.",
    ],
  },
  {
    role: "Retail Sales Assistant",
    organization: "Fabric Shops",
    date: "Customer service and sales",
    details: [
      "Helped customers select fabrics based on their needs and preferences.",
      "Answered product enquiries and supported sales through clear, helpful communication.",
      "Maintained an organized shopping environment and positive customer relations.",
    ],
  },
  {
    role: "Food Laboratory Experience",
    organization: "Biosafety Laboratory, Federal University of Technology, Akure",
    date: "Laboratory placement",
    details: [
      "Participated in food sample analysis and assisted with laboratory testing procedures.",
      "Supported analyses of antioxidants, phytochemicals, and antinutritional factors.",
      "Handled samples carefully and followed laboratory procedures when recording results.",
    ],
  },
];

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  if (platform === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="social-icon-dot" cx="17.5" cy="6.8" r="1" />
      </svg>
    );
  }

  if (platform === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.27 2.36 4.27 5.43v6.31ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .76 0 1.7v20.6C0 23.24.8 24 1.78 24h20.44c.98 0 1.78-.76 1.78-1.7V1.7c0-.94-.8-1.7-1.78-1.7Z" />
      </svg>
    );
  }

  if (platform === "WhatsApp") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 3.5A11.9 11.9 0 0 0 1.8 17.8L.3 23.2l5.5-1.4A11.9 11.9 0 0 0 20.5 3.5Zm-8.4 17.1a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.3.9.9-3.2-.3-.5a9.9 9.9 0 1 1 8.1 4.4Zm5.4-7.4c-.3-.2-1.7-.9-2-.9s-.5-.2-.7.2-.8.9-1 1.1-.4.2-.7.1a8.1 8.1 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6s-.7-1.7-.9-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.3a11 11 0 0 0 4.3 3.8c.6.3 1.1.5 1.5.6.6.2 1.2.2 1.7.1.5-.1 1.7-.7 2-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.6-.3Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.6V4.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.3v2.2H7.4V14h2.8v8h3.3Z" />
    </svg>
  );
}

function SocialProfiles() {
  return (
    <ul className="social-profiles" aria-label="Social profiles">
      {socialPlatforms.map((platform) => (
        <li className="social-profile" key={platform} title={`${platform} link can be added later`}>
          <SocialIcon platform={platform} />
          <span>{platform}</span>
        </li>
      ))}
    </ul>
  );
}

function StageSocials() {
  return (
    <div className="stage-socials" aria-label="Social media">
      {socialPlatforms.map((platform) => (
        <span
          aria-label={platform}
          className="stage-social-icon"
          key={platform}
          role="img"
          title={platform}
        >
          <SocialIcon platform={platform} />
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="site-main" id="home">
      <section className="portfolio-stage" aria-label="Osho Illerioluwa Hannah portfolio">
        <header className="stage-header">
          <a className="stage-brand" href="#home" aria-label="Osho Illerioluwa Hannah">
            <span>Osho</span>
            <span>Hannah</span>
          </a>
          <div className="stage-meta">
            <strong>Osho Illerioluwa Hannah</strong>
            <span>Customer Service · Administrative Support</span>
          </div>
          <nav className="stage-nav" aria-label="Portfolio navigation">
            <a href="#experience"><span />Experience</a>
            <a href="#contact"><span />Contact</a>
          </nav>
          <StageSocials />
          <details className="mobile-menu">
            <summary aria-label="Open portfolio navigation">
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label="Mobile portfolio navigation">
              <a href="#experience">Experience</a>
              <a href="#contact">Contact</a>
            </nav>
          </details>
        </header>

        <div className="stage-summary">
          <span className="summary-quote-mark" aria-hidden="true">“</span>
          <blockquote>
            <span className="summary-desktop">
              Clear communication, careful record keeping, and thoughtful support for
              customers and teams.
            </span>
            <span className="summary-mobile">
              Customer-first service and organized support.
            </span>
          </blockquote>
          <p>Professional focus</p>
        </div>

        <p className="stage-number" aria-label="Portfolio section one">01</p>
        <h1 className="stage-name" aria-label="Osho Hannah">
          <span>OSHO</span>
          <span>HANNAH</span>
        </h1>
        <div className="stage-portrait-frame">
          <Image
            alt="Portrait of Osho Illerioluwa Hannah"
            className="stage-portrait"
            fill
            priority
            sizes="(max-width: 700px) 90vw, 56vw"
            src="/osho-portrait-cutout.png"
          />
        </div>

        <div className="stage-skills">
          <span className="stage-card-label">Core strengths</span>
          <p>Customer relations<br />Admin support<br />Social media</p>
          <small className="stage-photo-credit">Portrait ©Kalos</small>
        </div>

        <aside className="stage-contact" aria-label="Contact details">
          <div className="stage-contact-top">
            <span className="contact-pill">Get in touch</span>
            <span>Akure, Nigeria</span>
          </div>
          <a href="mailto:ilerioluwaosho@gmail.com">ilerioluwaosho@gmail.com</a>
          <a href="tel:+2347015785927">+234 701 578 5927</a>
          <div className="stage-contact-bottom">
            <span>Customer Service</span>
            <span>Virtual Assistance</span>
          </div>
        </aside>
      </section>

      <div className="portfolio-content">
        <section className="intro-section content-section" id="about">
        <div className="section-label">
          <span>01</span>
          <span>About me</span>
        </div>
        <div className="intro-copy">
          <h2>Organized, attentive, and people-focused.</h2>
          <p>
            A Food Science and Technology graduate with hands-on experience supporting
            customers, business administration, social media promotion, and laboratory
            analysis. I bring clear communication, careful record handling, and practical
            digital skills to each role.
          </p>
        </div>
        <div className="education-note">
          <span className="education-note-icon" aria-hidden="true">✳</span>
          <span>
            <strong>B.Sc. Food Science and Technology</strong>
            <small>Federal University of Technology, Akure · 2026</small>
          </span>
        </div>
        </section>

      <section className="services-section content-section" id="services">
        <div className="section-heading">
          <div className="section-label">
            <span>02</span>
            <span>What I can help with</span>
          </div>
          <h2>Support that keeps the details moving.</h2>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <span className="service-number">01</span>
            <h3>Virtual assistance</h3>
            <p>
              Calendar and appointment management, correspondence, bookings, travel
              arrangements, research, and organized business records.
            </p>
            <span className="service-arrow" aria-hidden="true">↗</span>
          </article>
          <article className="service-card service-card-accent">
            <span className="service-number">02</span>
            <h3>Customer service & sales</h3>
            <p>
              Helpful responses to customer enquiries, product guidance, sales support,
              and positive customer relationships.
            </p>
            <span className="service-arrow" aria-hidden="true">↗</span>
          </article>
          <article className="service-card">
            <span className="service-number">03</span>
            <h3>Social media support</h3>
            <p>
              Canva promotional materials, product captions, content planning, and
              scheduling support for business pages.
            </p>
            <span className="service-arrow" aria-hidden="true">↗</span>
          </article>
        </div>
        </section>

      <section className="experience-section content-section" id="experience">
        <div className="experience-heading">
          <div className="section-label">
            <span>03</span>
            <span>Experience</span>
          </div>
          <h2>Where I’ve contributed.</h2>
          <p>
            A mix of administrative, customer-facing, creative, and laboratory experience.
          </p>
        </div>
        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-item" key={`${experience.organization}-${experience.role}`}>
              <span className="experience-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="experience-main">
                <div className="experience-title-row">
                  <div>
                    <h3>{experience.role}</h3>
                    <p className="experience-organization">{experience.organization}</p>
                  </div>
                  <span className="experience-date">{experience.date}</span>
                </div>
                {experience.location && (
                  <p className="experience-location">{experience.location}</p>
                )}
                <ul>
                  {experience.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        </section>

      <section className="skills-section content-section" id="skills">
        <div className="section-heading">
          <div className="section-label">
            <span>04</span>
            <span>Skills & tools</span>
          </div>
          <h2>Practical skills, thoughtfully applied.</h2>
        </div>
        <div className="skills-layout">
          <div>
            <h3>Core skills</h3>
            <ul className="skill-tags">
              <li>Customer service & relations</li>
              <li>Communication</li>
              <li>Problem-solving</li>
              <li>Organization & time management</li>
              <li>Record keeping & data entry</li>
              <li>Social media management</li>
              <li>Email management</li>
              <li>Scheduling & calendar management</li>
            </ul>
          </div>
          <div className="tools-panel">
            <h3>Digital tools</h3>
            <p>Tools I’ve used to support everyday business and communication tasks.</p>
            <ul className="tool-list">
              <li>Canva</li>
              <li>Google Workspace</li>
              <li>Microsoft Word & Excel</li>
              <li>Email platforms</li>
              <li>Social media platforms</li>
              <li>Meta Business Suite</li>
            </ul>
          </div>
        </div>
        </section>

      <section className="education-section content-section">
        <div className="section-label">
          <span>05</span>
          <span>Education & certification</span>
        </div>
        <div className="education-grid">
          <article>
            <span className="education-year">2026</span>
            <h3>Bachelor’s Degree</h3>
            <p>Food Science and Technology</p>
            <small>Federal University of Technology, Akure</small>
          </article>
          <article>
            <span className="education-year">Training</span>
            <h3>Virtual Assistance</h3>
            <p>Virtual Assistance Training</p>
            <small>Eltechra</small>
          </article>
          <article>
            <span className="education-year">Secondary</span>
            <h3>St. Louis Girls Grammar School</h3>
            <p>Akure</p>
          </article>
          <article>
            <span className="education-year">Primary</span>
            <h3>Bolafoluwa Primary School</h3>
          </article>
        </div>
        </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <div className="section-label section-label-light">
            <span>06</span>
            <span>Get in touch</span>
          </div>
          <h2>Let’s make work feel a little easier.</h2>
          <p>
            For customer service, administrative support, or social media enquiries,
            please get in touch.
          </p>
        </div>
        <div className="contact-details">
          <a href="mailto:ilerioluwaosho@gmail.com">
            <span className="contact-icon" aria-hidden="true">✉</span>
            ilerioluwaosho@gmail.com
          </a>
          <a href="tel:+2347015785927">
            <span className="contact-icon" aria-hidden="true">↗</span>
            +234 701 578 5927
          </a>
          <SocialProfiles />
          <p className="social-note">Social profile links can be added when available.</p>
        </div>
        </section>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#home">Osho Illerioluwa Hannah</a>
        <span>Akure, Ondo State, Nigeria</span>
        <a href="#home" className="back-to-top">Back to top ↑</a>
        </footer>
      </div>
    </main>
  );
}
