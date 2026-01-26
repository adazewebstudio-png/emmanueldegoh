import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, ArrowRight } from 'lucide-react';
import styles from './services-details.module.css';

const SERVICES_DATA: any = {
    'property-acquisition': {
        title: 'Property Acquisition',
        subtitle: 'Secure your future with verified lands and buildings.',
        description: 'Acquiring property in Ghana can be complex. Emmanuel Degoh provides a seamless, transparent experience to help you find and own the perfect property without legal headaches.',
        longText: 'With nearly a decade of experience, I have developed a rigorous verification process to ensure every property I represent is free from litigation and has verifiable title deeds. Whether you are looking for a residential plot, a commercial building, or a retirement home, I guide you through every step—from site viewing to final documentation and land registration.',
        benefits: [
            'Thorough due diligence and title verification',
            'Negotiation support to get the best market value',
            'Assistance with legal documentation and indenture',
            'Guidance on land registration processes',
            'Personalized site tours in Ho and surrounding areas'
        ],
        image: '/images/listing-sample.jpg'
    },
    'lease-rent': {
        title: 'Lease & Rent Services',
        subtitle: 'Finding the right space for your lifestyle or business.',
        description: 'From luxury residential apartments to strategic commercial spaces in Ho Central, we match you with properties that meet your specific needs and budget.',
        longText: 'Renting or leasing shouldn’t be a gamble. I work with a network of verified landlords to ensure you move into a space that is well-maintained and legally protected by a fair tenancy agreement. For businesses, I assist in finding high-traffic locations that drive growth. For individuals, I find homes that offer peace, security, and proximity to essential services.',
        benefits: [
            'Wide range of residential and commercial options',
            'Transparent tenancy agreement mediation',
            'Pre-occupation inspection and site reports',
            'Utility verification (Water, Electricity, Internet)',
            'Flexible lease terms management'
        ],
        image: '/images/listing-sample.jpg'
    },
    'property-management': {
        title: 'Property Management',
        subtitle: 'Maximizing the value of your real estate investments.',
        description: 'For property owners (especially Ghanaians in the diaspora), I provide professional oversight to ensure your assets are maintained, occupied, and profitable.',
        longText: 'Owning property from afar is stressful. My management service handles everything: tenant sourcing/screening, rent collection, routine maintenance, and legal compliance. I provide regular reports and ensure your property maintains its aesthetic and structural integrity, allowing you to enjoy your investment without the day-to-day management burden.',
        benefits: [
            'Expert tenant screening and profiling',
            'Timely rent collection and remittance',
            'Regular maintenance and repair supervision',
            'Detailed monthly financial and site reports',
            'Litigation prevention through professional management'
        ],
        image: '/images/listing-sample.jpg'
    }
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const service = SERVICES_DATA[slug] || SERVICES_DATA['property-acquisition'];

    return (
        <main>
            <Navbar />

            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.heroContent}>
                        <h1>{service.title}</h1>
                        <p className={styles.subtitle}>{service.subtitle}</p>
                        <div className={styles.heroActions}>
                            <Link href="/contact" className={styles.primaryBtn}>Request Consultation</Link>
                            <a href="tel:+233244042449" className={styles.secondaryBtn}>Call Emmanuel</a>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.details}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        <div className={styles.textContent}>
                            <h2>Overview</h2>
                            <p className={styles.intro}>{service.description}</p>
                            <div className={styles.longText}>{service.longText}</div>

                            <div className={styles.benefitsSection}>
                                <h3>What You Get</h3>
                                <ul className={styles.benefitsList}>
                                    {service.benefits.map((benefit: string, i: number) => (
                                        <li key={i}><CheckCircle size={24} className={styles.checkIcon} /> {benefit}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className={styles.sidebar}>
                            <div className={styles.imageBox}>
                                <Image src={service.image} alt={service.title} fill className={styles.sideImg} />
                            </div>

                            <div className={styles.ctaCard}>
                                <h3>Need Expert Advice?</h3>
                                <p>Schedule a free 15-minute consultation with Emmanuel Degoh to discuss your requirements.</p>
                                <Link href="/contact" className={styles.ctaBtn}>Book Appointment <ArrowRight size={18} /></Link>
                            </div>

                            <div className={styles.otherServices}>
                                <h4>Other Services</h4>
                                <ul>
                                    {Object.keys(SERVICES_DATA).filter(k => k !== slug).map(k => (
                                        <li key={k}>
                                            <Link href={`/services/${k}`}>{SERVICES_DATA[k].title}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
