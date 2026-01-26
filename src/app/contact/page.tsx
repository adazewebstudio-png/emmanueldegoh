import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import styles from './contact.module.css';

export default function ContactPage() {
    return (
        <main>
            <Navbar />

            <section className={styles.contactHero}>
                <div className={styles.container}>
                    <div className={styles.heading}>
                        <h1>Get In Touch</h1>
                        <p>Ready to start your property journey? Emmanuel is just a message away.</p>
                    </div>

                    <div className={styles.grid}>
                        <div className={styles.infoCol}>
                            <div className={styles.infoCard}>
                                <div className={styles.iconCircle}><Phone size={24} /></div>
                                <div>
                                    <h3>Phone</h3>
                                    <p><a href="tel:+233244042449">+233 244 042 449</a></p>
                                </div>
                            </div>

                            <div className={styles.infoCard}>
                                <div className={styles.iconCircle}><Mail size={24} /></div>
                                <div>
                                    <h3>Email</h3>
                                    <p><a href="mailto:info@emmanueldegoh.com">info@emmanueldegoh.com</a></p>
                                </div>
                            </div>

                            <div className={styles.infoCard}>
                                <div className={styles.iconCircle}><MapPin size={24} /></div>
                                <div>
                                    <h3>Location</h3>
                                    <p>Ho, Volta Region, Ghana</p>
                                </div>
                            </div>
                        </div>

                        <div className={styles.formCol}>
                            <form className={styles.form}>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>Full Name</label>
                                        <input type="text" placeholder="John Doe" required />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Email Address</label>
                                        <input type="email" placeholder="john@example.com" required />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Service Interested In</label>
                                    <select required>
                                        <option value="">Select a service</option>
                                        <option value="buy">Property Acquisition</option>
                                        <option value="rent">Rent / Lease</option>
                                        <option value="consult">Consultation</option>
                                    </select>
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Your Message</label>
                                    <textarea rows={6} placeholder="How can Emmanuel help you today?" required></textarea>
                                </div>

                                <button type="submit" className={styles.submitBtn}>
                                    Send Message <Send size={18} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
