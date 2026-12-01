export interface User {
  id: string;
  email?: string;
  phone?: string;
  name: string;
  avatar?: string;
  locale: string;
  currency: string;
  membershipTier: MembershipTier;
  addresses: Address[];
  createdAt: string;
}

export type MembershipTier = "standard" | "silver" | "gold" | "platinum";

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state?: string;
  country: string;
  postalCode?: string;
  isDefault: boolean;
}
