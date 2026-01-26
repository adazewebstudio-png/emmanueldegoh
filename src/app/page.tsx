import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Home, Key, Users, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <main className={styles.main}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>Ho's Trusted Real Estate Expert</span>
            <h1 className={styles.title}>
              Helping You Find Your <span className={styles.highlight}>Dream Property</span> in Volta Region
            </h1>
            <p className={styles.subtitle}>
              With over 9 years of dedicated experience and 900+ successful property acquisitions,
              Emmanuel Degoh is your premier partner for renting, leasing, and buying in Ghana.
            </p>
            <div className={styles.ctaGroup}>
              <Link href="/listings" className={styles.primaryBtn}>
                Explore Listings <ArrowRight size={20} />
              </Link>
              <Link href="/contact" className={styles.secondaryBtn}>
                Contact Emmanuel
              </Link>
            </div>

            <div className={styles.statsRow}>
              <div className={styles.statItem}>
                <strong>9+</strong>
                <span>Years Experience</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <strong>900+</strong>
                <span>Clients Served</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <strong>100%</strong>
                <span>Satisfaction</span>
              </div>
            </div>
          </div>

          <div className={styles.heroImageContainer}>
            <div className={styles.imageWrapper}>
              <Image
                src="/images/emmanuel-degoh.jpg"
                alt="Emmanuel Degoh"
                fill
                priority
                className={styles.heroImage}
              />
              <div className={styles.experienceCard}>
                <Star className={styles.starIcon} fill="currentColor" />
                <div>
                  <p className={styles.experienceTitle}>Premium Choice</p>
                  <p className={styles.experienceSub}>Verified Broker in Ho</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.services}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <label>Our Expertise</label>
            <h2>Comprehensive Real Estate Services</h2>
            <p>Tailored solutions for every property need in the Volta Region.</p>
          </div>

          <div className={styles.serviceGrid}>
            <Link href="/services/property-acquisition" className={styles.serviceCard}>
              <div className={styles.iconBox}><Home size={32} /></div>
              <h3>Property Acquisition</h3>
              <p>Secure premium land and buildings with verified titles and hassle-free documentation.</p>
              <div className={styles.learnMore}>Learn More <ArrowRight size={16} /></div>
            </Link>
            <Link href="/services/lease-rent" className={styles.serviceCard}>
              <div className={styles.iconBox}><Key size={32} /></div>
              <h3>Lease & Rent</h3>
              <p>From commercial spaces to luxury homes, we find the perfect match for your lifestyle or business.</p>
              <div className={styles.learnMore}>Learn More <ArrowRight size={16} /></div>
            </Link>
            <Link href="/services/property-management" className={styles.serviceCard}>
              <div className={styles.iconBox}><Users size={32} /></div>
              <h3>Property Management</h3>
              <p>Expert management services to preserve and increase the value of your real estate investments.</p>
              <div className={styles.learnMore}>Learn More <ArrowRight size={16} /></div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className={styles.whyChoose}>
        <div className={styles.container}>
          <div className={styles.whyGrid}>
            <div className={styles.whyContent}>
              <label>The Advantage</label>
              <h2>Why Partner With Emmanuel?</h2>
              <p>Choosing the right broker is the most important step in your property journey.</p>

              <ul className={styles.benefitList}>
                <li>
                  <CheckCircle size={24} className={styles.checkIcon} />
                  <div>
                    <h4>Local Expertise</h4>
                    <p>Deep knowledge of Ho and the surrounding Volta Region market trends.</p>
                  </div>
                </li>
                <li>
                  <CheckCircle size={24} className={styles.checkIcon} />
                  <div>
                    <h4>Verified Listings</h4>
                    <p>Every property in our portfolio is thoroughly vetted for authenticity.</p>
                  </div>
                </li>
                <li>
                  <CheckCircle size={24} className={styles.checkIcon} />
                  <div>
                    <h4>End-to-End Support</h4>
                    <p>From viewing to closing, we handle the paperwork and negotiations.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className={styles.whyImage}>
              {/* This could be another image or a showcase of listings */}
              <div className={styles.placeholderImage}>
                <Image
                  src="/images/listing-sample.jpg"
                  alt="Premium Property"
                  fill
                  style={{ objectFit: 'cover', borderRadius: 'var(--radius)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaBanner}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <h2>Ready to find your next property?</h2>
            <p>Call Emmanuel today for a free consultation and property tour.</p>
            <div className={styles.ctaActions}>
              <a href="tel:+233244042449" className={styles.ctaPrimary}>Call +233 244 042 449</a>
              <Link href="/contact" className={styles.ctaSecondary}>Send a Message</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
