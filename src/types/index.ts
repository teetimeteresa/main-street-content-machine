export interface OnboardingData {
  businessName: string;
  businessType: string;
  website?: string;
  city?: string;
  targetCustomer?: string;
  productsServices?: string;
  currentOffers?: string;
  brandTone: string;
  neverSay?: string;
  monthlyGoal?: string;
  socialPlatforms?: string;
  upcomingEvents?: string;
  favoriteWords?: string;
  competitors?: string;
  story?: string;
}

export interface ContentKitItem {
  hook: string;
  body: string;
  cta: string;
  imageSuggestion?: string;
  platform?: string;
}

export type ProductTier = "rescue" | "monthly" | "premium";
export type SubscriptionStatus = "active" | "canceled" | "past_due" | "incomplete";
