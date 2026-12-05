import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const useHomeAnimations = (scopeRef) => {
    useGSAP(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

        gsap.timeline({ defaults: { ease: 'power3.out' } })
            .from('[data-home-nav]', { y: -24, autoAlpha: 0, duration: 0.7 })
            .from('[data-home-hero-image]', { scale: 1.08, autoAlpha: 0.5, duration: 1.2 }, '-=0.45')
            .from('[data-home-hero-copy]', { y: 28, autoAlpha: 0, duration: 0.8 }, '-=0.7')

        const reveal = (selector, trigger, stagger = 0) => {
            const targets = gsap.utils.toArray(selector, scopeRef.current)
            if (!targets.length) return

            const animate = (elements, triggerElement) => gsap.fromTo(elements,
                { y: 32, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.8,
                    stagger,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity,visibility',
                    scrollTrigger: {
                        trigger: triggerElement,
                        start: 'top 84%',
                        once: true,
                    },
                })

            if (trigger) {
                animate(targets, scopeRef.current.querySelector(trigger))
                return
            }

            targets.forEach((target) => animate(target, target))
        }

        reveal('[data-home-section-heading]')
        reveal('[data-home-service-card]', '[data-home-services-grid]', 0.12)
        reveal('[data-home-testimonial-card]', '[data-home-testimonials-grid]', 0.12)
        reveal('[data-home-stats]')
        reveal('[data-home-cta]')
        reveal('[data-home-footer-column]', '[data-home-footer-grid]', 0.12)
    }, { scope: scopeRef })
}

export default useHomeAnimations