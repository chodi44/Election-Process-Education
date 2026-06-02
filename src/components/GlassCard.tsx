"use client";

import React from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
  animate?: boolean;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  onClick,
  hoverEffect = true,
  animate = true,
  delay = 0,
}) => {
  const classes = `glass-panel rounded-2xl p-6 ${
    hoverEffect ? "glass-panel-hover cursor-pointer" : ""
  } ${className}`;

  if (!animate) {
    return (
      <div className={classes} onClick={onClick}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      className={classes}
      onClick={onClick}
      whileHover={hoverEffect ? { scale: 1.01 } : undefined}
      whileTap={hoverEffect && onClick ? { scale: 0.99 } : undefined}
    >
      {children}
    </motion.div>
  );
};
export default GlassCard;
