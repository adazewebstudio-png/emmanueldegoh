import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { Bed, Bath, MapPin, Share2, Printer, Check, Phone, MessageSquare } from 'lucide-react';
import styles from './property-details.module.css';

const PROPERTIES: any = {
    '1': {
        id: '1',
        title: 'Modern 3-Bedroom Executive Home',
        location: 'Airport Residential, Ho',
        price: 'GHS 4,500 / month',
        beds: 3,
        baths: 2,
        image: '/images/listing-sample.jpg',
        type: 'Rent',
        description: 'This stunning executive home offers the perfect blend of modern luxury and comfort. Located in the prestigious Airport Residential area of Ho, it features high ceilings, natural light, and premium finishes throughout.',
        features: ['Fully Fenced', 'Standby Generator', 'Water Reservoir', 'AC in all rooms'],
        gallery: ['/images/listing-sample.jpg', '/images/listing-sample.jpg']
    },
    '2': {
        id: '2',
        title: 'Premium Office Space - Volta Plaza',
        location: 'Ho Central',
        price: 'GHS 8,000 / month',
        beds: 0,
        baths: 1,
        image: '/images/listing-sample.jpg',
        type: 'Lease',
        description: 'Highly visible commercial space in the heart of Ho. Perfect for banks, corporate offices, or premium retail outlets. Features modern architecture and high foot traffic.',
        features: ['Elevator Access', '24/7 Security', 'Ample Parking', 'Fibre Internet Ready'],
        gallery: ['/images/listing-sample.jpg', '/images/listing-sample.jpg']
    },
    '3': {
        id: '3',
        title: '4-Bedroom Luxury Villa',
        location: 'Adaklu Hills View',
        price: 'GHS 1,200,000',
        beds: 4,
        baths: 4,
        image: '/images/listing-sample.jpg',
        type: 'Sale',
        description: 'Experience luxury living with breathtaking views of the Adaklu Hills. This villa features expansive living areas, a private garden, and top-of-the-line fixtures.',
        features: ['Swimming Pool', 'Master Suite with Walk-in Closet', 'Gourmet Kitchen', 'Smart Home Ready'],
        gallery: ['/images/listing-sample.jpg', '/images/listing-sample.jpg']
    }
};

export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const property = PROPERTIES[id] || PROPERTIES['1'];

    return (
        <main>
            <Navbar />

            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.breadcrumb}>
                        <a href="/listings">Listings</a> / <span>{property.title}</span>
                    </div>

                    <div className={styles.header}>
                        <div className={styles.headerInfo}>
                            <span className={styles.badge}>{property.type}</span>
                            <h1>{property.title}</h1>
                            <p className={styles.location}><MapPin size={18} /> {property.location}</p>
                        </div>
                        <div className={styles.pricing}>
                            <p className={styles.priceLabel}>Price</p>
                            <p className={styles.priceValue}>{property.price}</p>
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <button className={styles.actionBtn}><Share2 size={18} /> Share</button>
                        <button className={styles.actionBtn}><Printer size={18} /> Download PDF</button>
                    </div>
                </div>
            </section>

            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        <div className={styles.detailsCol}>
                            <div className={styles.mainImage}>
                                <Image
                                    src={property.image}
                                    alt={property.title}
                                    fill
                                    className={styles.img}
                                />
                            </div>

                            <div className={styles.gallery}>
                                {property.gallery.map((img: string, i: number) => (
                                    <div key={i} className={styles.galleryThumb}>
                                        <Image src={img} alt={`${property.title} - ${i}`} fill className={styles.img} />
                                    </div>
                                ))}
                            </div>

                            <div className={styles.section}>
                                <h3>Description</h3>
                                <p className={styles.descriptionText}>{property.description}</p>
                            </div>

                            <div className={styles.statsRow}>
                                {property.beds > 0 && (
                                    <div className={styles.statBox}>
                                        <Bed size={24} />
                                        <div>
                                            <strong>{property.beds}</strong>
                                            <span>Bedrooms</span>
                                        </div>
                                    </div>
                                )}
                                <div className={styles.statBox}>
                                    <Bath size={24} />
                                    <div>
                                        <strong>{property.baths}</strong>
                                        <span>Bathrooms</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.section}>
                                <h3>Key Features</h3>
                                <ul className={styles.featuresList}>
                                    {property.features.map((feature: string, i: number) => (
                                        <li key={i}><Check size={18} className={styles.checkIcon} /> {feature}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className={styles.sidebar}>
                            <div className={styles.stickyBox}>
                                <div className={styles.agentCard}>
                                    <div className={styles.agentImage}>
                                        <Image src="/images/emmanuel-degoh.jpg" alt="Emmanuel Degoh" fill className={styles.img} />
                                    </div>
                                    <div className={styles.agentInfo}>
                                        <h4>Emmanuel Degoh</h4>
                                        <p>Professional Broker</p>
                                    </div>
                                </div>

                                <div className={styles.contactButtons}>
                                    <a href="tel:+233244042449" className={styles.primaryContact}>
                                        <Phone size={20} /> Call Agent
                                    </a>
                                    <a href={`https://wa.me/233244042449?text=Hello, I am interested in ${property.title}`} className={styles.secondaryContact}>
                                        <MessageSquare size={20} /> WhatsApp
                                    </a>
                                </div>

                                <form className={styles.sideForm}>
                                    <h4>Inquiry Form</h4>
                                    <input type="text" placeholder="Your Name" required />
                                    <input type="email" placeholder="Email Address" required />
                                    <textarea rows={4} placeholder="I'm interested in this property..."></textarea>
                                    <button type="submit">Send Message</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
