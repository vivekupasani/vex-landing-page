import React, { useState, useEffect } from 'react'

interface AnimatedHeadingProps {
  text: string
  className?: string
  style?: React.CSSProperties
  initialDelay?: number
  charDelay?: number
}

const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  text,
  className = '',
  style,
  initialDelay = 200,
  charDelay = 30,
}) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(timer)
  }, [])

  const lines = text.split('\n')

  return (
    <h1 className={className} style={{ letterSpacing: '-0.04em', ...style }}>
      {lines.map((line, lineIndex) => {
        const prevLineChars = lines
          .slice(0, lineIndex)
          .reduce((acc, l) => acc + l.length, 0)

        return (
          <div key={lineIndex}>
            {line.split('').map((char, charIndex) => {
              const globalIndex = prevLineChars + charIndex
              const delay = initialDelay + globalIndex * charDelay

              return (
                <span
                  key={charIndex}
                  style={{
                    display: 'inline-block',
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateX(0)' : 'translateX(-18px)',
                    transition: `opacity 500ms ${delay}ms, transform 500ms ${delay}ms`,
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              )
            })}
          </div>
        )
      })}
    </h1>
  )
}

export default AnimatedHeading
