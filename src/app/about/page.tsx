import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Award, Shield, Users, MapPin } from 'lucide-react';
import styles from './about.module.css';

export default function AboutPage() {
    return (
        <main>
            <Navbar />

            <section className={styles.aboutHero}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        <div className={styles.imageCol}>
                            <div className={styles.imageFrame}>
                                <Image
                                    src="/images/emmanuel-degoh.jpg"
                                    alt="Emmanuel Degoh"
                                    fill
                                    className={styles.profileImg}
                                />
                            </div>
                        </div>
                        <div className={styles.contentCol}>
                            <label>Meet Emmanuel Degoh</label>
                            <h1>Ho's Most Experienced <span className={styles.highlight}>Real Estate Broker</span></h1>
                            <p>
                                With over 9 years of hands-on experience in the Ghanaian real estate market,
                                Emmanuel Degoh has built a reputation based on trust, transparency, and results.
                            </p>
                            <p>
                                Having successfully served over 900 clients across lease, rent, and property acquisition,
                                Emmanuel understands the unique nuances of the Volta Region's property landscape like no other.
                            </p>

                            <div className={styles.badgeGrid}>
                                <div className={styles.badgeItem}>
                                    <Award size={32} />
                                    <div>
                                        <strong>9+ Years</strong>
                                        <span>Professional Experience</span>
                                    </div>
                                </div>
                                <div className={styles.badgeItem}>
                                    <Users size={32} />
                                    <div>
                                        <strong>900+ Clients</strong>
                                        <span>Satisfied Homeowners & Tenants</span>
                                    </div>
                                </div>
                                <div className={styles.badgeItem}>
                                    <Shield size={32} />
                                    <div>
                                        <strong>100% Verified</strong>
                                        <span>Secure Property Deals</span>
                                    </div>
                                </div>
                                <div className={styles.badgeItem}>
                                    <MapPin size={32} />
                                    <div>
                                        <strong>Local Expert</strong>
                                        <span>Primary focus on Ho & Volta</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.mission}>
                <div className={styles.container}>
                    <div className={styles.missionBox}>
                        <h2>Mission & Vision</h2>
                        <p>
                            My goal is to simplify the complex journey of property ownership and tenancy in Ghana.
                            I believe that everyone deserves a place they can call home without the fear of legal
                            disputes or unverified listings. By combining local knowledge with modern professional
                            standards, I am raising the bar for real estate services in the Volta Region.
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
