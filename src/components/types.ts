export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/packages'
  | '/portfolio'
  | '/real-weddings'
  | '/venues'
  | '/testimonials'
  | '/blog'
  | '/planning-tools'
  | '/faq'
  | '/contact'
  | '/legal';

export interface InquiryPrefill {
  weddingDate?: string;
  locationOrVenue?: string;
  guestCount?: string;
  selectedPackage?: string;
  selectedService?: string;
}

export interface NavigateOptions {
  prefill?: InquiryPrefill;
  weddingSlug?: string;
  blogSlug?: string;
}
