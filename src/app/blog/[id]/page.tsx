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
      <p>The first and most critical step is to verify the title. Ensure the seller is the rightful owner and the land is not under litigation. Ghana's land tenure system can be complex, involving stool lands, family lands, and individual titles.</p>
      
      <h3>2. Zoning and Land Use</h3>
      <p>What do you intend to build? Check with the local planning authority in Ho to ensure the land is zoned for your intended use—whether residential, commercial, or agricultural.</p>
      
      <h3>3. Site Inspection</h3>
      <p>Never buy land without a physical inspection. Check for soil quality, topography (especially in hilly areas of Ho), and accessibility to main roads and utilities like water and electricity.</p>
      
      <h3>4. Boundary Demarcation</h3>
      <p>Ensure the pillars are correctly placed and the measurements match what is on the site plan. It's often advisable to bring your own surveyor for independent verification.</p>
      
      <h3>5. Community Reputation</h3>
      <p>Talk to the locals. They often know the history of the land and can alert you to potential issues that might not be on paper.</p>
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
      <p>Renting or leasing property in Ghana is governed by the Rent Act. Both landlords and tenants have specific rights and responsibilities that are often overlooked until a dispute arises.</p>
      
      <h3>The Rent Control Card</h3>
      <p>Every rented premises should have a rent control card. This tracks payments and ensures compliance with statutory regulations.</p>
      
      <h3>Advance Rent Payments</h3>
      <p>Under Ghanaian law, it is technically illegal for a landlord to demand more than six months of rent in advance. While the market often dictates otherwise, knowing the legal baseline is crucial for negotiation.</p>
      
      <h3>Maintenance Responsibilities</h3>
      <p>Generally, the landlord is responsible for structural repairs, while the tenant handles day-to-day maintenance of the fittings. However, these details should always be clearly stated in the tenancy agreement.</p>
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
                            <div className={styles.mainContent}>
                                <div
                                    className={styles.body}
                                    dangerouslySetInnerHTML={{ __html: post.content }}
                                />

                                <div className={styles.shareSection}>
                                    <p>Share this article:</p>
                                    <div className={styles.shareBtns}>
                                        <button className={styles.shareBtn}><Facebook size={18} /></button>
                                        <button className={styles.shareBtn}><Twitter size={18} /></button>
                                        <button className={styles.shareBtn}><Linkedin size={18} /></button>
                                    </div>
                                </div>
                            </div>

                            <aside className={styles.sidebar}>
                                <div className={styles.sidebarCard}>
                                    <h3>Need Professional Guidance?</h3>
                                    <p>Emmanuel Degoh can help you navigate the complexities of Ghanaian real estate with ease.</p>
                                    <Link href="/contact" className={styles.ctaBtn}>Contact Emmanuel</Link>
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
