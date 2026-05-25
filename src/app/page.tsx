"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ProductTabId = "application" | "feature" | "hardware";

type ProductItem = {
  title: string;
  description: string;
  image: string;
  tag: string;
  videoSrc?: string;
};

const heroSlides = [
  {
    src: "/images/placeholder.jpeg",
    alt: "Smart Technology Solution",
  },
  {
    src: "/images/Core-banking.png",
    alt: "Core Banking System",
  },
  {
    src: "/images/Mobile-banking.png",
    alt: "Mobile Banking Solution",
  },
];
const LOGO_IMAGE = "/images/Logo-MTD.png";

const productTabs: {
  id: ProductTabId;
  label: string;
  href: string;
}[] = [
  {
    id: "application",
    label: "Application",
    href: "#application",
  },
  {
    id: "feature",
    label: "Feature",
    href: "#feature",
  },
  {
    id: "hardware",
    label: "Hardware",
    href: "#hardware",
  },
];

const applications: ProductItem[] = [
  {
    title: "Core Banking System",
    image: "/images/Core-banking.png",
    tag: "Application",
    description:
      "Smart banking platform designed to support secure, scalable, and efficient financial operations.",
  },
  {
    title: "Switching ATM",
    image: "/images/Switch-Atm.png",
    tag: "Application",
    description:
      "Integrated ATM switching solution to connect banking transactions across reliable digital channels.",
  },
  {
    title: "Mobile Banking",
    image: "/images/Mobile-banking.png",
    tag: "Application",
    videoSrc: "/video/bayar_listrik.mp4",
    description:
      "Modern mobile banking experience built for customer convenience, speed, and transaction security.",
  },
  {
    title: "Collector System",
    image: "/images/Collector-system.png",
    tag: "Application",
    description:
      "Digital collection system that helps field teams manage customer visits, payment tracking, and reporting.",
  },
];

const features: ProductItem[] = [
  {
    title: "Notification",
    image: "/images/Notif_rev.png",
    tag: "Feature",
    description:
      "Real-time notification feature to keep users informed about transactions, updates, and activities.",
  },
  {
    title: "Video Call",
    image: "/images/Video-call.jpeg",
    tag: "Feature",
    videoSrc: "/video/Chicken_deposito.mp4",
    description:
      "Secure video call feature to support remote verification, consultation, and customer service.",
  },
  {
    title: "Chatting",
    image: "/images/ayam-chat.png",
    tag: "Feature",
    videoSrc: "/video/Chicken_chat.mp4",
    description:
      "Interactive chat feature for communication between users, customers, and support teams.",
  },
  {
    title: "NFC",
    image: "/images/nfc.png",
    tag: "Feature",
    description:
      "NFC-based technology support for faster identity reading, card interaction, and digital processes.",
  },
];

const hardware: ProductItem[] = [
  {
    title: "ATM Machine",
    image: "/images/ATM-machine.png",
    tag: "Hardware",
    description:
      "Automated Teller Machine solution prepared for banking access, cash services, and transaction needs.",
  },
];

const others = [
  "App Kepegawaian",
  "App Akuntansi",
  "App PO/SO",
  "App Delivery",
  "App Chain",
  "App Produksi",
  "App Kasir",
  "App UMKM / E-Commerce",
  "App Ticket Order",
  "App MLM",
  "App Q&A",
];

function ProductNavigation({
  activeTab,
  onNavigate,
}: {
  activeTab: ProductTabId;
  onNavigate?: (id: ProductTabId) => void;
}) {
  return (
    <div className="product-nav">
      {productTabs.map((tab) => (
        <a
          key={tab.id}
          href={tab.href}
          onClick={() => onNavigate?.(tab.id)}
          className={
            activeTab === tab.id
              ? "product-nav-item active"
              : "product-nav-item"
          }
        >
          {tab.label}
        </a>
      ))}
    </div>
  );
}

function HeaderDropdown({
  open,
  activeTab,
  onNavigate,
  onClose,
}: {
  open: boolean;
  activeTab: ProductTabId;
  onNavigate: (id: ProductTabId) => void;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="header-dropdown">
      <div className="header-dropdown-card">
        <p className="header-dropdown-label">Feature Product</p>

        <div className="header-dropdown-list">
          {productTabs.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={
                activeTab === item.id
                  ? "header-dropdown-item active"
                  : "header-dropdown-item"
              }
              onClick={() => {
                onNavigate(item.id);
                onClose();
              }}
            >
              <span>{item.label}</span>
              <span className="header-dropdown-arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ImageBox({
  src,
  alt,
  priority = false,
  large = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  large?: boolean;
}) {
  return (
    <div className={large ? "image-box image-box-large" : "image-box"}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="image-box-img"
        sizes={
          large
            ? "(max-width: 768px) 100vw, 560px"
            : "(max-width: 768px) 100vw, 360px"
        }
      />
      <div className="image-box-overlay" />
    </div>
  );
}

function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  const goToNext = () => {
    setActiveIndex((current) =>
      current === heroSlides.length - 1 ? 0 : current + 1
    );
  };

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1
    );
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      goToNext();
    }, 4500);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div
      className="hero-slider"
      onPointerDown={(event) => {
        touchStartX.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (touchStartX.current === null) return;

        const diff = touchStartX.current - event.clientX;

        if (Math.abs(diff) > 45) {
          if (diff > 0) {
            goToNext();
          } else {
            goToPrevious();
          }
        }

        touchStartX.current = null;
      }}
      onPointerCancel={() => {
        touchStartX.current = null;
      }}
    >
      <div
        className="hero-slider-track"
        style={{
          transform: `translateX(-${activeIndex * 100}%)`,
        }}
      >
        {heroSlides.map((slide, index) => (
          <div className="hero-slider-slide" key={`${slide.src}-${index}`}>
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              className="hero-slider-image"
              sizes="(max-width: 768px) 100vw, 560px"
            />
            <div className="hero-slider-overlay" />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="hero-slider-control hero-slider-control-left"
        aria-label="Previous hero image"
        onClick={goToPrevious}
      >
        ‹
      </button>

      <button
        type="button"
        className="hero-slider-control hero-slider-control-right"
        aria-label="Next hero image"
        onClick={goToNext}
      >
        ›
      </button>

      <div className="hero-slider-dots" aria-label="Hero slider pagination">
        {heroSlides.map((slide, index) => (
          <button
            type="button"
            key={slide.src}
            aria-label={`Go to hero slide ${index + 1}`}
            className={
              activeIndex === index
                ? "hero-slider-dot active"
                : "hero-slider-dot"
            }
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}

function ProductCard({
  item,
  onOpenVideo,
}: {
  item: ProductItem;
  onOpenVideo: (videoSrc: string, title: string) => void;
}) {
  const hasVideo = Boolean(item.videoSrc);

  return (
    <article className={`product-card ${hasVideo ? "product-card-clickable" : ""}`}>
      <button
        type="button"
        className="product-image-button"
        disabled={!hasVideo}
        onClick={() => {
          if (item.videoSrc) {
            onOpenVideo(item.videoSrc, item.title);
          }
        }}
        aria-label={hasVideo ? `Play video ${item.title}` : item.title}
      >
        <ImageBox src={item.image} alt={item.title} />

        {hasVideo ? (
          <span className="play-video-badge">
            <span className="play-video-icon">▶</span>
            <span>Play Video</span>
          </span>
        ) : null}
      </button>

      <div className="product-tag-row">
        <span className="product-tag-dot" />
        <span className="product-tag">{item.tag}</span>
      </div>

      <div className="product-content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>

        <button type="button" className="btn btn-green">
          Learn More
        </button>
      </div>
    </article>
  );
}

function VideoModal({
  open,
  title,
  videoSrc,
  onClose,
}: {
  open: boolean;
  title: string;
  videoSrc: string;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="video-modal" role="dialog" aria-modal="true">
      <button
        type="button"
        className="video-modal-backdrop"
        aria-label="Close video"
        onClick={onClose}
      />

      <div className="video-modal-card">
        <div className="video-modal-header">
          <div>
            <p className="video-modal-label">Feature Preview</p>
            <h3>{title}</h3>
          </div>

          <button
            type="button"
            className="video-modal-close"
            aria-label="Close video"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <video
          className="video-player"
          src={videoSrc}
          controls
          autoPlay
          playsInline
        >
          Browser kamu tidak mendukung pemutar video.
        </video>
      </div>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export default function Home() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeProductTab, setActiveProductTab] =
    useState<ProductTabId>("application");
  const [showFloatingTabs, setShowFloatingTabs] = useState(false);
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    videoSrc: string;
  } | null>(null);

  useEffect(() => {
    let ticking = false;

    const getCurrentSection = (): ProductTabId => {
      const headerOffset = 150;
      const checkPoint = window.scrollY + headerOffset;

      const sections = productTabs
        .map((tab) => {
          const element = document.getElementById(tab.id);

          if (!element) return null;

          return {
            id: tab.id,
            top: element.offsetTop,
            bottom: element.offsetTop + element.offsetHeight,
          };
        })
        .filter(Boolean) as {
        id: ProductTabId;
        top: number;
        bottom: number;
      }[];

      const currentSection = sections.find(
        (section) => checkPoint >= section.top && checkPoint < section.bottom
      );

      if (currentSection) return currentSection.id;

      const nearestSection = sections
        .slice()
        .reverse()
        .find((section) => checkPoint >= section.top);

      return nearestSection?.id ?? "application";
    };

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        setShowFloatingTabs(window.scrollY > 420);
        setActiveProductTab(getCurrentSection());
        ticking = false;
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!activeVideo) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  const handleOpenVideo = (videoSrc: string, title: string) => {
    setActiveVideo({ videoSrc, title });
  };

  return (
    <main className="page">
      <header className="navbar">
        <div className="container navbar-inner">
          <a
            href="#"
            className="brand-link brand-link-with-text"
            onClick={() => setDropdownOpen(false)}
          >
            <span className="brand-logo-wrap">
              <Image
                src={LOGO_IMAGE}
                alt="PT Media Transaksi Digital"
                width={150}
                height={48}
                priority
                className="brand-logo"
              />
            </span>

            <span className="brand-text">
              <span className="brand-name">PT Media Transaksi Digital</span>
            </span>
          </a>

          <button
            type="button"
            aria-label={dropdownOpen ? "Close menu" : "Open menu"}
            className={`menu-button ${dropdownOpen ? "menu-button-open" : ""}`}
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>

          <HeaderDropdown
            open={dropdownOpen}
            activeTab={activeProductTab}
            onNavigate={setActiveProductTab}
            onClose={() => setDropdownOpen(false)}
          />
        </div>
      </header>

      {showFloatingTabs ? (
        <div className="mobile-floating-product-nav">
          <div className="container">
            <ProductNavigation
              activeTab={activeProductTab}
              onNavigate={setActiveProductTab}
            />
          </div>
        </div>
      ) : null}

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="eyebrow">Smart Technology Solution</p>

            <h1>
              Cutting-Edge <br />
              Technology
            </h1>

            <p>
              Smart technology solutions built to solve today’s digital
              challenges and unlock new opportunities.
            </p>

            <div className="hero-product-nav">
              <ProductNavigation
                activeTab={activeProductTab}
                onNavigate={setActiveProductTab}
              />
            </div>
          </div>

          <div className="hero-image-wrap">
            <HeroSlider />
          </div>
        </div>
      </section>

      <section className="purpose-section">
        <div className="container">
          <div className="purpose-card">
            <p className="eyebrow eyebrow-green">Our Purpose</p>

            <h2>
              Building reliable digital products for finance, business, and
              enterprise operations.
            </h2>

            <p>
              We provide application, feature, and hardware solutions that help
              companies modernize business processes through secure technology.
            </p>
          </div>
        </div>
      </section>

      <section id="application" className="section scroll-section">
        <div className="container">
          <SectionHeader
            eyebrow="Application"
            title="Apps Solution"
            description="Digital application products designed to support modern business and banking needs."
          />

          <div className="product-list">
            {applications.map((item) => (
              <ProductCard
                key={item.title}
                item={item}
                onOpenVideo={handleOpenVideo}
              />
            ))}
          </div>

          <div className="center">
            <button type="button" className="btn btn-outline">
              See All Apps Solution
            </button>
          </div>
        </div>
      </section>

      <section id="feature" className="section section-soft scroll-section">
        <div className="container">
          <SectionHeader
            eyebrow="Our Feature"
            title="Smart Features"
            description="Supporting features that make digital products more interactive, connected, and useful."
          />

          <div className="product-list">
            {features.map((item) => (
              <ProductCard
                key={item.title}
                item={item}
                onOpenVideo={handleOpenVideo}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="hardware" className="section scroll-section">
        <div className="container">
          <SectionHeader
            eyebrow="Hardware"
            title="Device Solution"
            description="Hardware support for banking and transaction infrastructure."
          />

          <div className="product-list product-list-single">
            {hardware.map((item) => (
              <ProductCard
                key={item.title}
                item={item}
                onOpenVideo={handleOpenVideo}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Others"
            title="More Solutions"
            description="Additional application products for enterprise, retail, operation, and digital commerce."
          />

          <div className="other-list">
            {others.map((item) => (
              <div key={item} className="other-card">
                <div>
                  <p className="other-title">{item}</p>
                  <p className="other-description">
                    Smart application solution prepared for business process
                    optimization and digital transformation.
                  </p>
                </div>

                <span className="other-dot" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-top-line" />

        <div className="container footer-container">
          <div className="footer-main">
            <div className="footer-brand">
              <Image
                src={LOGO_IMAGE}
                alt="PT Media Transaksi Digital"
                width={170}
                height={64}
                className="footer-logo"
              />

              <p className="footer-description">
                We develop intelligent digital platforms that drive efficiency,
                inspire innovation, and support sustainable growth in a connected
                digital world.
              </p>
            </div>

            <div className="footer-links">
              <h3>Quick Links</h3>

              <ul>
                <li>
                  <a href="#">Home</a>
                </li>
                <li>
                  <a href="#application">About Us</a>
                </li>
                <li>
                  <a href="#feature">Services</a>
                </li>
              </ul>
            </div>

            <div className="footer-newsletter">
              <h3>News Letter</h3>

              <p>Stay updated with the latest innovations in MTD</p>

              <form
                className="newsletter-form"
                onSubmit={(event) => event.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Your Email Address"
                  aria-label="Your Email Address"
                />

                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <p>© 2026 MTD. All rights reserved.</p>

            <div className="footer-policy-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      <VideoModal
        open={Boolean(activeVideo)}
        title={activeVideo?.title ?? ""}
        videoSrc={activeVideo?.videoSrc ?? ""}
        onClose={() => setActiveVideo(null)}
      />
    </main>
  );
}