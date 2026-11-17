/**
 * Common Component Type Definitions
 * Centralized prop types for all components across the project
 */

import { ReactNode } from "react";
import { StaticImageData } from "next/image";

// ============================================
// Button Components
// ============================================

export interface ButtonProps {
  text?: string;
  value?: string;
  to?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  variant?: "outlined" | "contained" | "text";
  size?: "small" | "medium" | "large";
}

export interface SendMessageButtonProps extends ButtonProps {
  value?: string;
  trans?: number;
}

export interface OutlinedButtonProps extends ButtonProps {
  text?: string;
}

// ============================================
// Form Components
// ============================================

export interface CareerApplyFormProps {
  jobTitle: string;
}

export interface FormInputProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  label?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
}

// ============================================
// Card/List Components
// ============================================

export interface CardProps {
  id: string | number;
  title: string;
  description?: string;
  image?: string;
  icon?: ReactNode;
  onClick?: () => void;
  children?: ReactNode;
}

export interface CareerCardProps {
  id: string | number;
  title: string;
  info: CardInfoItem[];
  onApplyClick?: (jobTitle: string) => void;
}

export interface CardInfoItem {
  label: string;
  icon?: ReactNode;
}

// ============================================
// Info Components
// ============================================

export interface ContactInfoProps {
  className?: string;
  showSocial?: boolean;
}

export interface SocialLinkProps {
  id: string | number;
  name: string;
  link: string;
  icon: string;
}

// ============================================
// Layout Components
// ============================================

export interface HeaderProps {
  className?: string;
}

export interface FooterProps {
  className?: string;
}

export interface LayoutProps {
  children: ReactNode;
}

// ============================================
// Banner/Hero Components
// ============================================

export interface BannerProps {
  title: string;
  subtitle?: string;
  image: string | StaticImageData; // ✅ safer
  imageAlt?: string;
  height?: string | number;
  overlay?: boolean;
  overlayOpacity?: number;
  children?: ReactNode;
}

export interface ImageSliderProps {
  slides?: SlideProps[];
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

export interface SlideProps {
  title: string;
  subtitle?: string;
  image: string | StaticImageData; // ✅ FIXED
  description?: string;
}

// ============================================
// Data Components
// ============================================

export interface PartnerCountsProps {
  counts?: CountItem[];
  className?: string;
}

export interface CountItem {
  label: string;
  value: number;
}

export interface CareerCard {
  id: string | number;
  title: string;
  info: CardInfoItem[];
}

// ============================================
// Dialog/Modal Components
// ============================================

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
}

// ============================================
// Page Props
// ============================================

export interface PageProps {
  params?: Record<string, string | string[]>;
  searchParams?: Record<string, string | string[] | undefined>;
}

export interface DynamicPageProps {
  params: {
    slug: string;
  };
}

// ============================================
// Utility Types
// ============================================

export type StyleObject = {
  [key: string]: string | number | Record<string, string | number>;
};

export interface StatusMessage {
  type: "success" | "error" | "warning" | "info";
  message: string;
}
