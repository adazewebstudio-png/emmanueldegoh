import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { Bed, Bath, MapPin, ArrowUpRight } from 'lucide-react';
import styles from './listings.module.css';

// This would normally be a Sanity query
const DUMMY_LISTINGS = [
    {
        id: '1',
        title: 'Modern 3-Bedroom Executive Home',
        location: 'Airport Residential, Ho',
        price: 'GHS 4,500 / month',
        beds: 3,
        baths: 2,
        image: '/images/listing-sample.jpg',
        type: 'Rent'
    },
    {
        id: '2',
        title: 'Premium Office Space - Volta Plaza',
        location: 'Ho Central',
        price: 'GHS 8,000 / month',
        beds: 0,
        baths: 1,
        image: '/images/listing-sample.jpg',
        type: 'Lease'
    },
    {
        id: '3',
        title: '4-Bedroom Luxury Villa',
        location: 'Adaklu Hills View',
        price: 'GHS 1,200,000',
        beds: 4,
        baths: 4,
        image: '/images/listing-sample.jpg',
        type: 'Sale'
    }
];

export default function ListingsPage() {
    return (
        <main>
            <Navbar />

            <section className={styles.listingsHero}>
                <div className={styles.container}>
                    <div className={styles.heading}>
                        <label>Exclusive Collection</label>
                        <h1>Premium Property <span className={styles.highlight}>Listings</span></h1>
                        <p>Explore our carefully curated selection of homes, offices, and land in Ho.</p>
                    </div>

                    <div className={styles.filterBar}>
                        <div className={styles.filterGroup}>
                            <label>Property Type</label>
                            <select><option>All Types</option></select>
                        </div>
                        <div className={styles.filterGroup}>
                            <label>Location</label>
                            <select><option>All Locations</option></select>
                        </div>
                        <div className={styles.filterGroup}>
                            <label>Price Range</label>
                            <select><option>All Prices</option></select>
                        </div>
                        <button className={styles.searchBtn}>Filter Results</button>
                    </div>
                </div>
            </section>

            <section className={styles.listingsGridSection}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {DUMMY_LISTINGS.map((listing) => (
                            <div key={listing.id} className={styles.card}>
                                <div className={styles.imageContainer}>
                                    <Image src={listing.image} alt={listing.title} fill className={listing.image} />
                                    <span className={styles.typeTag}>{listing.type}</span>
                                </div>
                                <div className={styles.cardContent}>
                                    <div className={styles.location}>
                                        <MapPin size={16} /> {listing.location}
                                    </div>
                                    <h3>{listing.title}</h3>
                                    <p className={styles.price}>{listing.price}</p>

                                    <div className={styles.stats}>
                                        {listing.beds > 0 && (
                                            <div className={styles.stat}>
                                                <Bed size={18} /> {listing.beds} Beds
                                            </div>
                                        )}
                                        <div className={styles.stat}>
                                            <Bath size={18} /> {listing.baths} {listing.baths === 1 ? 'Bath' : 'Baths'}
                                        </div>
                                    </div>

                                    <Link href={`/listings/${listing.id}`} className={styles.viewBtn}>
                                        View Details <ArrowUpRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
