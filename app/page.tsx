import Image from "next/image";

const socialPlatforms = ["Instagram", "LinkedIn", "WhatsApp", "Facebook"] as const;

type SocialPlatform = (typeof socialPlatforms)[number];

const socialProfileUrls: Record<SocialPlatform, string> = {
  Instagram: "https://www.instagram.com/promisehannah7?dmpr=MWVvZXZ6OHhrd3R2YQ==",
  LinkedIn:
    "https://www.linkedin.com/in/ilerioluwa-osho?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  WhatsApp: "https://wa.me/2347015785927",
  Facebook: "https://www.facebook.com/promiseosho.francis.1",
};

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
    <ul className="profile-links" aria-label="Social profiles">
      {socialPlatforms.map((platform) => (
        <li key={platform}>
          <a
            className="profile-link"
            href={socialProfileUrls[platform]}
            rel="noopener noreferrer"
            target="_blank"
          >
            <SocialIcon platform={platform} />
            <span>{platform}</span>
          </a>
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

      <div className="portfolio-content website-content">
        <nav className="content-navigation" aria-label="Portfolio sections">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <section className="website-section about-section" id="about">
          <div className="section-heading">
            <span className="section-kicker">01 / Introduction</span>
            <h2>About</h2>
          </div>
          <div className="about-grid">
            <article className="about-main-card">
              <p className="about-lead">
                Reliable support, thoughtful communication, and a genuine focus on
                helping people and businesses stay organized.
              </p>
              <p className="about-detail">
                My background in Food Science and Technology has shaped a careful,
                process-driven approach to customer service and administrative work.
              </p>
            </article>
            <article className="about-status-card">
              <span className="status-dot" aria-hidden="true" />
              <p>Based in</p>
              <h3>Akure, Nigeria</h3>
              <span className="availability">Available for remote opportunities</span>
            </article>
            <article className="about-principles-card">
              <span>How I work</span>
              <p>Clear · Organized · Responsive</p>
            </article>
          </div>
        </section>

        <section className="website-section services-section" id="services">
          <div className="section-heading">
            <span className="section-kicker">02 / What I Do</span>
            <h2>Services</h2>
            <p className="section-intro">
              Practical support built around clear communication and consistent results.
            </p>
          </div>
          <div className="service-list">
            <article className="service-card">
              <span className="service-number">01</span>
              <h3>Virtual Assistance</h3>
              <p>Calendar management, appointments, correspondence, bookings, research and business records.</p>
              <a href="#contact" aria-label="Discuss virtual assistance">Let&apos;s work together <span aria-hidden="true">↗</span></a>
            </article>
            <article className="service-card">
              <span className="service-number">02</span>
              <h3>Customer Service</h3>
              <p>Customer enquiries, product guidance, sales support and customer relations.</p>
              <a href="#contact" aria-label="Discuss customer service">Let&apos;s work together <span aria-hidden="true">↗</span></a>
            </article>
            <article className="service-card">
              <span className="service-number">03</span>
              <h3>Social Media Support</h3>
              <p>Canva flyers, product captions, content planning and post scheduling.</p>
              <a href="#contact" aria-label="Discuss social media support">Let&apos;s work together <span aria-hidden="true">↗</span></a>
            </article>
          </div>
        </section>

        <section className="website-section experience-section" id="experience">
          <div className="section-heading">
            <span className="section-kicker">03 / Experience</span>
            <h2>Selected Work</h2>
          </div>
          <div className="work-list">
            {experiences.map((experience) => (
              <article
                className="work-item"
                key={`${experience.organization}-${experience.role}`}
              >
                <span className="work-index" aria-hidden="true">
                  {String(experiences.indexOf(experience) + 1).padStart(2, "0")}
                </span>
                <div className="work-item-heading">
                  <div>
                    <h3>{experience.role}</h3>
                    <p>{experience.organization}</p>
                  </div>
                  <span>{experience.date}</span>
                </div>
                {experience.location && <p className="work-location">{experience.location}</p>}
                <ul>
                  {experience.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="website-section skills-section" id="skills">
          <div className="section-heading">
            <span className="section-kicker">04 / Capabilities</span>
            <h2>Skills</h2>
          </div>
          <div className="skills-grid">
            <article className="skills-card skills-core">
              <h3>Core skills</h3>
              <div className="skill-tags" aria-label="Core skills">
                <span>Customer Service</span>
                <span>Communication</span>
                <span>Problem-solving</span>
                <span>Organization</span>
                <span>Time Management</span>
                <span>Data Entry</span>
              </div>
            </article>
            <article className="skills-card skills-tools">
              <h3>Digital tools</h3>
              <div className="tool-grid">
                <span>Canva</span>
                <span>Google Workspace</span>
                <span>Microsoft Office</span>
                <span>Meta Business Suite</span>
              </div>
            </article>
          </div>
        </section>

        <section className="website-section education-section" id="education">
          <div className="section-heading">
            <span className="section-kicker">05 / Learning</span>
            <h2>Education</h2>
          </div>
          <div className="education-list">
            <article className="education-card">
              <span>2026</span>
              <h3>Bachelor’s Degree in Food Science and Technology</h3>
              <p>Federal University of Technology, Akure</p>
            </article>
            <article className="education-card">
              <span>Training</span>
              <h3>Virtual Assistance Training</h3>
              <p>Eltechra</p>
            </article>
            <article className="education-card">
              <span>Secondary</span>
              <h3>St. Louis Girls Grammar School</h3>
              <p>Akure</p>
            </article>
            <article className="education-card">
              <span>Primary</span>
              <h3>Bolafoluwa Primary School</h3>
            </article>
          </div>
        </section>

        <section className="website-section website-contact" id="contact">
          <div className="section-heading">
            <span className="section-kicker">06 / Contact</span>
            <h2>Let&apos;s Connect</h2>
          </div>
          <div className="contact-card">
            <p className="contact-lead">Have a role or project in mind?</p>
            <h3>I&apos;m ready to help.</h3>
            <a className="contact-email" href="mailto:ilerioluwaosho@gmail.com">
              ilerioluwaosho@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <a className="contact-phone" href="tel:+2347015785927">+234 701 578 5927</a>
            <SocialProfiles />
          </div>
        </section>

        <footer className="website-footer">
          <span>Osho Illerioluwa Hannah · Akure, Ondo State, Nigeria</span>
          <a href="#home">Back to top</a>
        </footer>
      </div>
    </main>
  );
}
