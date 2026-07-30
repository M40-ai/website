import { useRef, useEffect } from 'react'
import gsap from 'gsap'

export function CustomCursor() {
  const cursorRef = useRef(null)
  const cursorDotRef = useRef(null)
  
  useEffect(() => {
    const cursor = cursorRef.current
    const cursorDot = cursorDotRef.current
    
    if (!cursor || !cursorDot) return
    
    // Hide default cursor
    document.body.style.cursor = 'none'
    
    const handleMouseMove = (e) => {
      // Main cursor follows with delay
      gsap.to(cursor, {
        x: e.clientX - 20,
        y: e.clientY - 20,
        duration: 0.3,
        ease: 'power2.out'
      })
      
      // Dot follows instantly
      gsap.to(cursorDot, {
        x: e.clientX - 4,
        y: e.clientY - 4,
        duration: 0.1,
        ease: 'power2.out'
      })
    }
    
    const handleMouseDown = () => {
      gsap.to(cursor, {
        scale: 0.8,
        duration: 0.2
      })
      gsap.to(cursorDot, {
        scale: 1.5,
        duration: 0.2
      })
    }
    
    const handleMouseUp = () => {
      gsap.to(cursor, {
        scale: 1,
        duration: 0.2
      })
      gsap.to(cursorDot, {
        scale: 1,
        duration: 0.2
      })
    }
    
    const handleMouseOver = (e) => {
      if (e.target.closest('button, a, .interactive')) {
        gsap.to(cursor, {
          scale: 1.5,
          duration: 0.3
        })
        gsap.to(cursorDot, {
          scale: 0.5,
          opacity: 0.5,
          duration: 0.3
        })
      } else {
        gsap.to(cursor, {
          scale: 1,
          duration: 0.3
        })
        gsap.to(cursorDot, {
          scale: 1,
          opacity: 1,
          duration: 0.3
        })
      }
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.querySelectorAll('button, a, .interactive').forEach(el => {
      el.addEventListener('mouseenter', handleMouseOver)
      el.addEventListener('mouseleave', handleMouseOver)
    })
    
    return () => {
      document.body.style.cursor = 'default'
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])
  
  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          border: '2px solid rgba(212, 175, 55, 0.6)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'difference'
        }}
      />
      <div
        ref={cursorDotRef}
        className="custom-cursor-dot"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          background: 'rgba(212, 175, 55, 0.8)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)'
        }}
      />
    </>
  )
}
