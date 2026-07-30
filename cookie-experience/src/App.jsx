import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene3D from './components/Scene3D'
import { CustomCursor } from './components/CustomCursor'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const containerRef = useRef(null)
  const heroRef = useRef(null)
  const section1Ref = useRef(null)
  const section2Ref = useRef(null)
  const section3Ref = useRef(null)
  const ctaRef = useRef(null)
  
  // Cookie state based on scroll
  const [cookiePosition, setCookiePosition] = useState([0, 2, 0])
  const [cookieScale, setCookieScale] = useState(1)
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollTop / docHeight
      
      setScrollProgress(progress)
      
      // Update cookie position based on scroll sections
      const section1Top = section1Ref.current?.offsetTop || 0
      const section2Top = section2Ref.current?.offsetTop || 0
      const section3Top = section3Ref.current?.offsetTop || 0
      const ctaTop = ctaRef.current?.offsetTop || 0
      
      if (scrollTop < section1Top - 400) {
        // Hero section - center top
        setCookiePosition([0, 2, 0])
        setCookieScale(1)
      } else if (scrollTop < section2Top - 200) {
        // Section 1 - move left
        const t = (scrollTop - (section1Top - 400)) / 400
        setCookiePosition([-2.5, 1, -1])
        setCookieScale(0.8)
      } else if (scrollTop < section3Top - 200) {
        // Section 2 - move right
        setCookiePosition([2.5, 0.5, -1])
        setCookieScale(0.7)
      } else if (scrollTop < ctaTop - 300) {
        // Section 3 - move to center card
        setCookiePosition([0, 0, 0])
        setCookieScale(0.5)
      } else {
        // CTA section - enlarge
        const t = Math.min((scrollTop - (ctaTop - 300)) / 300, 1)
        setCookiePosition([0, 1, 1])
        setCookieScale(1 + t * 0.3)
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Animate elements on scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text animation
      gsap.from('.hero-title', {
        opacity: 0,
        y: 50,
        duration: 1.5,
        ease: 'power3.out'
      })
      
      gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 1.5,
        delay: 0.3,
        ease: 'power3.out'
      })
      
      // Section 1 animations
      gsap.from('.section1-content', {
        scrollTrigger: {
          trigger: section1Ref.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: 100,
        duration: 1,
        ease: 'power3.out'
      })
      
      // Section 2 animations
      gsap.from('.section2-content', {
        scrollTrigger: {
          trigger: section2Ref.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: -100,
        duration: 1,
        ease: 'power3.out'
      })
      
      // Cards animation
      gsap.from('.card', {
        scrollTrigger: {
          trigger: section3Ref.current,
          start: 'top 70%',
          end: 'bottom 30%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 100,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out'
      })
      
      // CTA animation
      gsap.from('.cta-content', {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 70%',
          end: 'bottom 30%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        scale: 0.8,
        duration: 1,
        ease: 'power3.out'
      })
    })
    
    return () => ctx.revert()
  }, [])
  
  return (
    <>
      <CustomCursor />
      
      {/* Fixed 3D Background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 0,
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)'
      }}>
        <Scene3D 
          scrollProgress={scrollProgress}
          cookiePosition={cookiePosition}
          cookieScale={cookieScale}
        />
      </div>
      
      {/* Scrollable Content */}
      <div ref={containerRef}>
        {/* Hero Section */}
        <section 
          ref={heroRef}
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1,
            padding: '2rem'
          }}
        >
          <motion.h1 
            className="hero-title"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 600,
              textAlign: 'center',
              background: 'linear-gradient(135deg, #f5e6d3 0%, #d4a76a 50%, #c9995a 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1.5rem',
              letterSpacing: '-0.02em'
            }}
          >
            The Ultimate<br />Cookie Experience
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'rgba(255, 255, 255, 0.8)',
              maxWidth: '600px',
              textAlign: 'center',
              lineHeight: 1.6
            }}
          >
            Discover perfection in every bite. Crafted with precision, baked with passion.
          </motion.p>
          
          <motion.button
            className="interactive"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              marginTop: '2rem',
              padding: '1rem 2.5rem',
              fontSize: '1rem',
              fontWeight: 500,
              background: 'linear-gradient(135deg, #d4a76a 0%, #c9995a 100%)',
              border: 'none',
              borderRadius: '50px',
              color: '#1a1a2e',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(212, 175, 55, 0.3)'
            }}
          >
            Explore Now
          </motion.button>
        </section>
        
        {/* Section 1 - Left Cookie */}
        <section 
          ref={section1Ref}
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            position: 'relative',
            zIndex: 1,
            padding: '4rem'
          }}
        >
          <div className="section1-content" style={{ maxWidth: '500px', paddingRight: '10%' }}>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              marginBottom: '1.5rem',
              color: '#f5e6d3'
            }}>
              Premium Ingredients
            </h2>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: 1.8,
              color: 'rgba(255, 255, 255, 0.7)',
              marginBottom: '2rem'
            }}>
              Every cookie is crafted using only the finest Belgian chocolate, 
              farm-fresh butter, and organic flour. Our secret recipe has been 
              perfected over generations to deliver an unforgettable taste experience.
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
              {[
                { number: '100%', label: 'Organic' },
                { number: '24h', label: 'Preparation' },
                { number: '12', label: 'Secret Ingredients' },
                { number: '0%', label: 'Preservatives' }
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #d4a76a, #c9995a)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    {stat.number}
                  </div>
                  <div style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Section 2 - Right Cookie */}
        <section 
          ref={section2Ref}
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            position: 'relative',
            zIndex: 1,
            padding: '4rem'
          }}
        >
          <div className="section2-content" style={{ maxWidth: '500px', paddingLeft: '10%' }}>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              marginBottom: '1.5rem',
              color: '#f5e6d3'
            }}>
              Artisan Craftsmanship
            </h2>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: 1.8,
              color: 'rgba(255, 255, 255, 0.7)',
              marginBottom: '2rem'
            }}>
              Each cookie is hand-shaped and baked to perfection by our master 
              bakers. The result is a perfect balance of crispy edges and soft, 
              chewy centers that melt in your mouth.
            </p>
            
            <ul style={{ listStyle: 'none', spaceY: '1rem' }}>
              {[
                'Small batch production for quality control',
                'Traditional baking techniques',
                'Sustainable sourcing practices',
                'Hand-inspected for perfection'
              ].map((item, i) => (
                <li key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1rem',
                  color: 'rgba(255, 255, 255, 0.8)'
                }}>
                  <span style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #d4a76a, #c9995a)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem'
                  }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
        
        {/* Section 3 - Cards */}
        <section 
          ref={section3Ref}
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 1,
            padding: '4rem 2rem'
          }}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            maxWidth: '1200px',
            width: '100%'
          }}>
            {[
              {
                icon: '🍪',
                title: 'Classic Collection',
                description: 'Our signature cookies featuring timeless flavors that have delighted customers for decades.'
              },
              {
                icon: '✨',
                title: 'Limited Editions',
                description: 'Exclusive seasonal varieties crafted with rare ingredients and innovative combinations.'
              },
              {
                icon: '🎁',
                title: 'Gift Boxes',
                description: 'Beautifully packaged collections perfect for sharing with loved ones or corporate gifting.'
              }
            ].map((card, i) => (
              <motion.div
                key={i}
                className="card interactive"
                whileHover={{ y: -10, scale: 1.02 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '24px',
                  padding: '2.5rem',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
                }}
              >
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1.5rem'
                }}>
                  {card.icon}
                </div>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.5rem',
                  marginBottom: '1rem',
                  color: '#f5e6d3'
                }}>
                  {card.title}
                </h3>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  lineHeight: 1.6
                }}>
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* CTA Section */}
        <section 
          ref={ctaRef}
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1,
            padding: '4rem 2rem',
            textAlign: 'center'
          }}
        >
          <div className="cta-content">
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(3rem, 8vw, 5rem)',
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #f5e6d3 0%, #d4a76a 50%, #c9995a 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Ready to Taste Perfection?
            </h2>
            <p style={{
              fontSize: '1.25rem',
              color: 'rgba(255, 255, 255, 0.8)',
              maxWidth: '600px',
              margin: '0 auto 2.5rem',
              lineHeight: 1.6
            }}>
              Order now and experience the difference that premium ingredients 
              and artisan craftsmanship make.
            </p>
            
            <motion.button
              className="interactive"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '1.25rem 3.5rem',
                fontSize: '1.1rem',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #d4a76a 0%, #c9995a 100%)',
                border: 'none',
                borderRadius: '50px',
                color: '#1a1a2e',
                cursor: 'pointer',
                boxShadow: '0 15px 40px rgba(212, 175, 55, 0.4)',
                transition: 'all 0.3s ease'
              }}
            >
              Order Your Box Today
            </motion.button>
            
            <p style={{
              marginTop: '2rem',
              color: 'rgba(255, 255, 255, 0.5)',
              fontSize: '0.9rem'
            }}>
              Free shipping on orders over $50 • Satisfaction guaranteed
            </p>
          </div>
        </section>
        
        {/* Footer */}
        <footer style={{
          padding: '3rem 2rem',
          textAlign: 'center',
          background: 'rgba(0, 0, 0, 0.3)',
          position: 'relative',
          zIndex: 1
        }}>
          <p style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.9rem' }}>
            © 2024 Cookie Experience. Crafted with love and precision.
          </p>
        </footer>
      </div>
    </>
  )
}
