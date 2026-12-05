import React, { useRef } from 'react'
import useHomeAnimations from '../animations/useHomeAnimations'
import Navbar from '../components/Navbar'
import HomeBanner from '../components/HomeBanner'
import HomeServices from '../components/HomeServices'
import Testimonial from '../components/Testimonial'
import Footer from '../components/Footer'

const Home = () => {
    const pageRef = useRef(null)
    useHomeAnimations(pageRef)

    return (
        <div ref={pageRef}>
            <Navbar />
            <HomeBanner />
            <HomeServices />
            <Testimonial />
            <Footer />
        </div>
    )
}

export default Home