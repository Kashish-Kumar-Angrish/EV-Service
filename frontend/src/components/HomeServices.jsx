import React, { useState } from 'react'
import { homeCarsStyles as styles } from '../assets/dummyStyles'
import servicesData from '../assets/servicesData'
import { Zap, Wrench, Clock, Shield, BadgeCheck, ArrowRight, } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HomeServices = () => {

    const navigate = useNavigate()
    const [hoverCards, setHoveredCard] = useState(null);

    const handleImageError = (e) => {
        const wrapper = e.target.parentNode;
        e.target.remove();
        const placeholder = document.createElement('div');
        placeholder.className = styles.placeholder;
        placeholder.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="48" height="48"><path d="M3 6.75C3 5.78 3.78 5 4.75 5h14.5c.97 0 1.75.78 1.75 1.75v10.5c0 .97-.78 1.75-1.75 1.75H4.75A1.75 1.75 0 0 1 3 17.25V6.75zM8.5 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>';
        wrapper.appendChild(placeholder);
    };


    const visibleServices = servicesData.slice(0, 6)

    return (
        <div className={styles.container}>

            {/*Header*/}
            <div className={styles.headerContainer} data-home-section-heading>
                <div className={styles.premiumBadge}>
                    <Zap className='w-4 h-4 text-amber-400 mr-2' />
                    <span className={styles.premiumBadge}>Feet Care Selection</span>
                </div>
                <h1 className={styles.title}>Revive Your Drive</h1>
                <p className={styles.subtitle}>Discover Premium vehicles with exceptional performance and comfort for you vehicle heath</p>
            </div>

            {/*Service Section*/}
            <div className={styles.grid} data-home-services-grid>
                {visibleServices.map((servicesData, idx) => {
                    const patternStyle = styles.cardPatterns[idx % styles.cardPatterns.length];
                    const borderStyle = styles.borderGradients[idx % styles.borderGradients.length];
                    const shapeStyle = styles.cardShapes[idx % styles.cardShapes.length];

                    return (<div
                        key={servicesData.id}
                        onMouseEnter={() => setHoveredCard(servicesData.id)}
                        onMouseLeave={() => setHoveredCard(null)}
                        data-home-service-card
                        className={`${styles.card} ${patternStyle} border ${borderStyle} hover:shadow-2xl hover:-translate-y-3`}
                        style={{
                            clipPath: 'polygon(0% 15%, 15% 0%, 100% 0%, 100% 85%, 85% 100%, 0% 100%)',
                            transformStyle: 'preserve-3d'
                        }}
                    >
                        <div className={styles.borderOverlay} />
                        <div className={styles.priceBadge}>
                            <span className={styles.priceText}>
                                ${servicesData.price}/service
                            </span>
                        </div>
                        <div className={styles.imageContainer}>
                            <img src={servicesData.image} alt={servicesData.name} onError={handleImageError}
                                className='w-full h-full object-cover transition-transform duration-500'
                                style={{
                                    transform: hoverCards === servicesData.id
                                        ? 'rotate(0.5)' : 'scale(1) rotate(0)'
                                }}
                            />
                        </div>
                        <div className={styles.content}>
                            <div className='flex justify-between flex-col items-start mb-3'>
                                <div>
                                    <h3 className={styles.carName}>
                                        {servicesData.name}
                                    </h3>
                                    <p className={styles.carInfoContainer}>
                                        <span className={styles.carTypeBadge}>{servicesData.type}</span>
                                        <span className={styles.carYear}>{ }</span>
                                    </p>
                                </div>
                                <div className={styles.specsGrid}>
                                    {[
                                        { icon: Clock, value: servicesData.duration, label: 'Duration' },
                                        { icon: Wrench, value: servicesData.type, label: 'Type' },
                                        { icon: Shield, value: servicesData.support, label: 'Support' },
                                        { icon: BadgeCheck, value: "Verified", label: 'Status' },
                                    ].map((spec, i) => (
                                        <div key={i} className={styles.specItem}>
                                            <div className={styles.specIconContainer(hoverCards === servicesData.id)}>
                                                <spec.icon className={styles.specIcon(hoverCards === servicesData.id)} />
                                            </div>
                                            <span className={styles.specValue}>{spec.value}</span>
                                            <span className={styles.specLabel}>{spec.label}</span>
                                        </div>
                                    )
                                    )}
                                </div>
                                <button onClick={() => navigate(`/cars/${servicesData.id}`, { state: { car } })}
                                    className={styles.bookButton}>
                                    <span className={styles.buttonText}>
                                        Book_Now
                                        <ArrowRight className='ml-2 w-4 group-hover:translate-x-1 transition-transform' />
                                    </span>
                                </button>
                                <div className={`${styles.accentBlur} absolute inset-0 z-0`} />
                            </div>
                        </div>
                    </div>);
                })}
            </div>
        </div >
    )
}

export default HomeServices