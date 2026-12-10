import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './MagneticButton.css';

/**
 * Tactile pill button or anchor with subtle cursor-pull physics on pointer-fine devices.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  showArrow = true,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (event) => {
    if (shouldReduceMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const classes = `magnetic-btn magnetic-btn--${variant} ${className}`.trim();
  const motionProps = {
    ref,
    className: classes,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: offset.x, y: offset.y },
    transition: { type: 'spring', stiffness: 320, damping: 22, mass: 0.4 },
    whileTap: shouldReduceMotion ? undefined : { scale: 0.97 },
    ...props,
  };

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="magnetic-btn__arrow" aria-hidden="true">
          ↗
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a href={href} {...motionProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" onClick={onClick} {...motionProps}>
      {content}
    </motion.button>
  );
}
