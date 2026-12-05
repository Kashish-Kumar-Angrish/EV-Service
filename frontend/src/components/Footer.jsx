import { footerStyles as styles } from '../assets/dummyStyles'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpeg'
import { FaBell, FaEnvelope, FaFacebook, FaInstagram, FaLinkedin, FaMapMarkedAlt, FaPhone, FaTwitter, FaYoutube, } from 'react-icons/fa'

const Footer = () => {
    return (
        <footer className={styles.container}>
            <div className={styles.topElements}>
                <div className={styles.circle1} />
                <div className={styles.circle2} />
                <div className={styles.roadLine} />
            </div>

            <div className={styles.innerContainer}>
                <div className={styles.grid} data-home-footer-grid>
                    <div className={styles.brandSection} data-home-footer-column>
                        <Link to="/" className='flex items-center'>
                            <div className={styles.logoContainer}>
                                <img src={logo} alt="logo" className="h-[2em] w-auto block" style={{ display: 'block', objectFit: "contain" }} />
                                <span className={styles.logoText}>Evservice</span>
                            </div>
                        </Link>
                        <p className={styles.description}>
                            Premium car Modification Services. Drive Your dream car today
                        </p>
                        <div className="flex gap-2">
                            {[
                                FaFacebook,
                                FaTwitter,
                                FaInstagram,
                                FaLinkedin,
                                FaYoutube
                            ].map((Icon, i) => (
                                <a href="#" key={i} className={styles.socialIcon}>
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links Section */}
                    <div data-home-footer-column>
                        <h3 className={styles.sectionTitle}>
                            Quick Links
                            <span className={styles.underline} />
                        </h3>
                        <ul className={styles.linkList}>
                            {[
                                'Home', 'Services', 'Contact Us'
                            ].map((link, i) => (
                                <li key={i} >
                                    <a href={link === 'Home' ? '/' : link === "Contact US" ? '/contact' : "/services"} className={styles.linkItem}>
                                        <span className={styles.bullet}></span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/*Contact Details */}
                    <div data-home-footer-column>
                        <h3 className={styles.sectionTitle}>
                            ContactUS
                            <span className={styles.underline} />
                        </h3>
                        <ul className={styles.contactList}>
                            <li className={styles.contactItem}>
                                <FaMapMarkedAlt className={styles.contactIcon} />
                                <span>123, Drive Avenue, Auto city, CA 90201</span>
                            </li>

                            <li className={styles.contactItem}>
                                <FaPhone className={styles.contactIcon} />
                                <span>+91 8299431275</span>
                            </li>

                            <li className={styles.contactItem}>
                                <FaEnvelope className={styles.contactIcon} />
                                <span>info@hexagonservices.com</span>
                            </li>
                        </ul>

                        <div className={styles.hoursContainer}>
                            <h4 className={styles.hoursTitle}>Business Hours</h4>
                            <div className={styles.hoursText}>
                                <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
                                <p>Saturday: 9:00 AM - 6:00 PM</p>
                                <p>Sunday: 10:00 AM - 4:00 PM</p>
                            </div>
                        </div>
                    </div>

                    {/*News Letter */}
                    <div data-home-footer-column>
                        <h3 className={styles.sectionTitle}>
                            Newsletter
                            <span className={styles.underline}></span>
                        </h3>
                        <p className={styles.newsletterText}>
                            Subscribe for special offers and update
                        </p>

                        <form className='space-y-3'>
                            <input type="email" placeholder='Your Email Address' className={styles.input} />

                            <button type='submit' className={styles.subscribeButton}>
                                <FaBell className='mr-2 text-lg sm:text-xl' />
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/*Bottom Copy right Section */}
                <div className={styles.copyright}>
                    <p>&copy: {(new Date().getFullYear())} Evservices All rights reserved.</p>
                    <p className='mt-3 md:mt-0'>Designed by Kashish Kumar Angrish</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer