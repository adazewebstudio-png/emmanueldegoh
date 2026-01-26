'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Listings', href: '/listings' },
        { name: 'About', href: '/about' },
        { name: 'Blog', href: '/blog' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    Emmanuel<span>Degoh</span>
                </Link>

                {/* Desktop Links */}
                <ul className={styles.navLinks}>
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link href={link.href} className={styles.navLink}>{link.name}</Link>
                        </li>
                    ))}
                </ul>

                <div className={styles.navActions}>
                    <a href="tel:+233244042449" className={styles.phoneBtn}>
                        <Phone size={18} />
                        <span>+233 244 042 449</span>
                    </a>
                    <button className={styles.menuBtn} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${isOpen ? styles.open : ''}`}>
                <ul className={styles.mobileList}>
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link href={link.href} className={styles.mobileLink} onClick={() => setIsOpen(false)}>
                                {link.name}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <a href="tel:+233244042449" className={styles.mobilePhone}>
                            <Phone size={18} /> Call Emmanuel
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
