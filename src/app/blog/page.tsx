import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';
import styles from './blog.module.css';

const DUMMY_POSTS = [
    {
        id: '1',
        title: '5 Things to Look for When Buying Land in Ho',
        excerpt: 'The real estate market in the Volta Region is booming. Here is what you need to know before making an investment.',
        author: 'Emmanuel Degoh',
        date: 'Jan 24, 2026',
        image: '/images/listing-sample.jpg',
        category: 'Guides'
    },
    {
        id: '2',
        title: 'Understanding Tenancy Laws in Ghana',
        excerpt: 'Know your rights as a tenant and a landlord. A comprehensive guide to the Rent Control Act.',
        author: 'Emmanuel Degoh',
        date: 'Jan 15, 2026',
        image: '/images/listing-sample.jpg',
        category: 'Legal'
    }
];

export default function BlogPage() {
    return (
        <main>
            <Navbar />

            <section className={styles.blogHero}>
                <div className={styles.container}>
                    <div className={styles.heading}>
                        <label>Real Estate Insights</label>
                        <h1>Knowledge Center & <span className={styles.highlight}>Blog</span></h1>
                        <p>Expert advice and market updates from Emmanuel Degoh.</p>
                    </div>
                </div>
            </section>

            <section className={styles.blogGridSection}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {DUMMY_POSTS.map((post) => (
                            <article key={post.id} className={styles.postCard}>
                                <div className={styles.imageBox}>
                                    <Image src={post.image} alt={post.title} fill className={styles.img} />
                                    <span className={styles.category}>{post.category}</span>
                                </div>
                                <div className={styles.content}>
                                    <div className={styles.meta}>
                                        <span><Calendar size={14} /> {post.date}</span>
                                        <span><User size={14} /> {post.author}</span>
                                    </div>
                                    <h3>{post.title}</h3>
                                    <p>{post.excerpt}</p>
                                    <Link href={`/blog/${post.id}`} className={styles.readMore}>
                                        Read Article <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
