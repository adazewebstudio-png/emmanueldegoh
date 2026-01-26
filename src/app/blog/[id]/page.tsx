import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import styles from './blog-post.module.css';

const BLOG_POSTS: any = {
    '1': {
        id: '1',
        title: '5 Things to Look for When Buying Land in Ho',
        author: 'Emmanuel Degoh',
        date: 'Jan 24, 2026',
        image: '/images/listing-sample.jpg',
        category: 'Guides',
        content: `
      <p>The real estate market in the Volta Region, particularly in Ho, is experiencing unprecedented growth. As the "Oxygen City" continues to develop, more people are looking to secure their piece of paradise here. However, buying land in Ghana requires diligence.</p>
      
      <h3>1. Title Verification</h3>
      <p>The first and most critical step is to verify the title. Ensure the seller is the rightful owner and the land is not under litigation.</p>
      
      <h3>2. Zoning and Land Use</h3>
      <p>What do you intend to build? Check with the local planning authority in Ho to ensure the land is zoned for your intended use.</p>
      
      <h3>3. Site Inspection</h3>
      <p>Never buy land without a physical inspection. Check for soil quality, topography, and accessibility to utilities.</p>
    `
    },
    '2': {
        id: '2',
        title: 'Understanding Tenancy Laws in Ghana',
        author: 'Emmanuel Degoh',
        date: 'Jan 15, 2026',
        image: '/images/listing-sample.jpg',
        category: 'Legal',
        content: `
      <p>Renting or leasing property in Ghana is governed by the Rent Act. Both landlords and tenants have specific rights and responsibilities.</p>
      
      <h3>The Rent Control Card</h3>
      <p>Every rented premises should have a rent control card. This tracks payments and ensures compliance.</p>
      
      <h3>Maintenance Responsibilities</h3>
      <p>Generally, the landlord is responsible for structural repairs, while the tenant handles day-to-day maintenance.</p>
    `
    }
};

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = BLOG_POSTS[id] || BLOG_POSTS['1'];

    return (
        <main>
            <Navbar />

            <article className={styles.article}>
                <header className={styles.header}>
                    <div className={styles.container}>
                        <Link href="/blog" className={styles.backLink}>
                            <ArrowLeft size={18} /> Back to Blog
                        </Link>
                        <span className={styles.categoryBadge}>{post.category}</span>
                        <h1>{post.title}</h1>
                        <div className={styles.meta}>
                            <div className={styles.metaItem}><User size={18} /> {post.author}</div>
                            <div className={styles.metaItem}><Calendar size={18} /> {post.date}</div>
                        </div>
                    </div>
                </header>

                <div className={styles.featuredImage}>
                    <div className={styles.container}>
                        <div className={styles.imgWrapper}>
                            <Image src={post.image} alt={post.title} fill className={styles.img} priority />
                        </div>
                    </div>
                </div>

                <div className={styles.contentSection}>
                    <div className={styles.container}>
                        <div className={styles.layout}>
                            <main className={styles.mainContent}>
                                <div
                                    className={styles.body}
                                    dangerouslySetInnerHTML={{ __html: post.content }}
                                />
                            </main>

                            <aside className={styles.sidebar}>
                                <div className={styles.sidebarCard}>
                                    <h3>Need Expert Advice?</h3>
                                    <p>Contact Emmanuel Degoh for professional real estate guidance.</p>
                                    <Link href="/contact" className={styles.ctaBtn}>Get in Touch</Link>
                                </div>
                            </aside>
                        </div>
                    </div>
                </div>
            </article>

            <Footer />
        </main>
    );
}
