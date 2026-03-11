import { motion, useMotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'

export default function Background() {
  const orbRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const currentX = useRef(0)
  const currentY = useRef(0)

  // Lerp factor for smooth following
  const lerpFactor = 0.04

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Animation loop for smooth lerp following
  useEffect(() => {
    let animationFrame

    const animate = () => {
      const targetX = mouseX.get()
      const targetY = mouseY.get()

      currentX.current += (targetX - currentX.current) * lerpFactor
      currentY.current += (targetY - currentY.current) * lerpFactor

      if (orbRef.current) {
        orbRef.current.style.transform = `translate(${currentX.current}px, ${currentY.current}px)`
      }

      animationFrame = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animationFrame)
  }, [mouseX, mouseY])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Layer 1: Base color #080810 */}
      <div className="absolute inset-0" style={{ backgroundColor: '#080810' }} />

      {/* Layer 2: SVG Noise Texture */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      {/* Layer 3: Large Glow Orbs with breathing animation */}
      {/* Top Left - #6366f1 */}
      <motion.div
        className="absolute -top-[200px] -left-[200px] w-[800px] h-[800px] rounded-full blur-[130px]"
        style={{ backgroundColor: '#6366f1', opacity: 0.15 }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Bottom Right - #06b6d4 */}
      <motion.div
        className="absolute -bottom-[200px] -right-[200px] w-[900px] h-[900px] rounded-full blur-[130px]"
        style={{ backgroundColor: '#06b6d4', opacity: 0.12 }}
        animate={{
          x: [0, -40, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 23,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Middle Left - #7c3aed */}
      <motion.div
        className="absolute top-1/3 -left-[300px] w-[700px] h-[700px] rounded-full blur-[130px]"
        style={{ backgroundColor: '#7c3aed', opacity: 0.18 }}
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 27,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Top Right - #3b82f6 */}
      <motion.div
        className="absolute -top-[100px] right-0 w-[750px] h-[750px] rounded-full blur-[130px]"
        style={{ backgroundColor: '#3b82f6', opacity: 0.14 }}
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Mouse Follow Glow */}
      <div
        ref={orbRef}
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, rgba(99, 102, 241, 0) 70%)',
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  )
}
