import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            Emmanuel<span>Degoh</span>
                        </Link>
                        <p className={styles.description}>
                            Professional Real Estate Broker in Ho, Ghana. Over 9 years of experience
                            helping clients find their dream homes and property investments.
                        </p>
                    </div>

                    <div className={styles.links}>
                        <h3>Quick Links</h3>
                        <ul>
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/listings">Property Listings</Link></li>
                            <li><Link href="/about">About Emmanuel</Link></li>
                            <li><Link href="/blog">Real Estate Blog</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className={styles.contact}>
                        <h3>Get In Touch</h3>
                        <ul>
                            <li>
                                <Phone size={18} />
                                <a href="tel:+233244042449">+233 244 042 449</a>
                            </li>
                            <li>
                                <Mail size={18} />
                                <a href="mailto:info@emmanueldegoh.com">info@emmanueldegoh.com</a>
                            </li>
                            <li>
                                <MapPin size={18} />
                                <span>Ho, Volta Region, Ghana</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {currentYear} Emmanuel Degoh Real Estate. All rights reserved.</p>
                    <div className={styles.legal}>
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
