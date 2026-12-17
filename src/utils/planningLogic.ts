export interface BudgetCategory {
  id: string;
  label: string;
  percentage: number;
  amount: number;
  description: string;
}

export interface BudgetBreakdown {
  totalBudget: number;
  guestCount: number;
  perGuestAverage: number;
  categories: BudgetCategory[];
}

export function formatUSD(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatUSPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function calculateBudgetBreakdown(
  totalBudget: number,
  guestCount: number,
  includeOutdoorTent = false,
): BudgetBreakdown {
  const cleanBudget = Number.isFinite(totalBudget) && totalBudget > 0 ? totalBudget : 0;
  const cleanGuests = Number.isFinite(guestCount) && guestCount > 0 ? Math.round(guestCount) : 1;

  const baseWeights = includeOutdoorTent
    ? [
        { id: 'venue-catering', label: 'Venue, Catering & Bar', percentage: 41, description: 'Estate rental, plated or family-style dinner, bar & service staff' },
        { id: 'tent-rentals', label: 'Tenting, Lighting & Rentals', percentage: 10, description: 'Clear-span tent, cross-back chairs, linens & flatware' },
        { id: 'planning', label: 'Planning & Coordination', percentage: 12, description: 'Full or partial planning, timeline & wedding weekend team' },
        { id: 'florals', label: 'Florals & Decor Styling', percentage: 11, description: 'Ceremony arch, bouquets, reception centerpieces & candles' },
        { id: 'photo-video', label: 'Photography & Film', percentage: 11, description: 'Engagement session, full-day dual coverage & heirloom album' },
        { id: 'music', label: 'Music & Entertainment', percentage: 6, description: 'Ceremony string trio & reception live band or DJ' },
        { id: 'attire-stationery', label: 'Attire, Beauty & Stationery', percentage: 4, description: 'Wedding attire tailoring, hair/makeup & paper suite' },
        { id: 'contingency', label: 'Contingency & Gratuities', percentage: 5, description: 'Reserved buffer for final guest adds & vendor gratuities' },
      ]
    : [
        { id: 'venue-catering', label: 'Venue, Catering & Bar', percentage: 45, description: 'Estate rental, plated or family-style dinner, bar & service staff' },
        { id: 'planning', label: 'Planning & Coordination', percentage: 13, description: 'Full or partial planning, timeline & wedding weekend team' },
        { id: 'florals', label: 'Florals & Decor Styling', percentage: 12, description: 'Ceremony arch, bouquets, reception centerpieces & candles' },
        { id: 'photo-video', label: 'Photography & Film', percentage: 12, description: 'Engagement session, full-day dual coverage & heirloom album' },
        { id: 'music', label: 'Music & Entertainment', percentage: 7, description: 'Ceremony string trio & reception live band or DJ' },
        { id: 'attire-stationery', label: 'Attire, Beauty & Stationery', percentage: 5, description: 'Wedding attire tailoring, hair/makeup, rentals & paper suite' },
        { id: 'contingency', label: 'Contingency & Gratuities', percentage: 6, description: 'Reserved buffer for final guest adds & vendor gratuities' },
      ];

  let allocatedSum = 0;
  const categories: BudgetCategory[] = baseWeights.map((item, idx) => {
    const isLast = idx === baseWeights.length - 1;
    const amount = isLast
      ? Math.max(0, Math.round(cleanBudget - allocatedSum))
      : Math.round((cleanBudget * item.percentage) / 100);
    if (!isLast) allocatedSum += amount;
    return {
      ...item,
      amount,
    };
  });

  return {
    totalBudget: Math.round(cleanBudget),
    guestCount: cleanGuests,
    perGuestAverage: Math.round(cleanBudget / cleanGuests),
    categories,
  };
}

export interface GuestEstimate {
  invitedCount: number;
  expectedAttending: number;
  attendanceRatePercent: number;
  banquetTablesOf8: number;
  roundTablesOf10: number;
  recommendedCateringCount: number;
}

export function estimateGuestAttendance(
  invitedCount: number,
  outOfTownPercent: number,
  plusOneBufferPercent = 5,
): GuestEstimate {
  const safeInvited = Math.max(10, Math.round(invitedCount || 0));
  const clampedTravel = Math.min(100, Math.max(0, outOfTownPercent || 0));
  const clampedPlusOne = Math.min(25, Math.max(0, plusOneBufferPercent || 0));

  // Local guests attend ~88% on average; out-of-town guests attend ~68% on average
  const localShare = (100 - clampedTravel) / 100;
  const travelShare = clampedTravel / 100;
  const baseRate = localShare * 0.88 + travelShare * 0.68;
  const effectiveRate = Math.min(0.98, baseRate + (clampedPlusOne / 100) * 0.35);

  const expectedAttending = Math.max(1, Math.round(safeInvited * effectiveRate));
  const attendanceRatePercent = Math.round((expectedAttending / safeInvited) * 100);

  return {
    invitedCount: safeInvited,
    expectedAttending,
    attendanceRatePercent,
    banquetTablesOf8: Math.ceil(expectedAttending / 8),
    roundTablesOf10: Math.ceil(expectedAttending / 10),
    recommendedCateringCount: Math.ceil(expectedAttending * 1.03),
  };
}

export interface ChecklistSummary {
  total: number;
  completed: number;
  remaining: number;
  percent: number;
}

export function calculateChecklistProgress(
  allTaskIds: string[],
  completedIds: string[],
): ChecklistSummary {
  const total = allTaskIds.length;
  if (total === 0) {
    return { total: 0, completed: 0, remaining: 0, percent: 0 };
  }
  const completedSet = new Set(completedIds);
  const completed = allTaskIds.filter((id) => completedSet.has(id)).length;
  const remaining = total - completed;
  const percent = Math.round((completed / total) * 100);
  return { total, completed, remaining, percent };
}

export interface InquiryFormData {
  names: string;
  email: string;
  phone: string;
  weddingDate: string;
  locationOrVenue: string;
  guestCount: string;
  budgetRange: string;
  servicesNeeded: string[];
  referralSource: string;
  message: string;
}

export type InquiryErrors = Partial<Record<keyof InquiryFormData, string>>;

export function validateInquiryForm(data: InquiryFormData): InquiryErrors {
  const errors: InquiryErrors = {};

  if (!data.names || data.names.trim().length < 2) {
    errors.names = 'Please enter your names (for example, Claire & Benjamin).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address so we can send your consultation guide.';
  }

  const phoneDigits = (data.phone || '').replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Please enter a 10-digit US phone number.';
  }

  if (!data.weddingDate || data.weddingDate.trim().length === 0) {
    errors.weddingDate = 'Please select your target wedding date or month.';
  }

  const guests = Number(data.guestCount);
  if (!data.guestCount || !Number.isFinite(guests) || guests < 2 || guests > 1000) {
    errors.guestCount = 'Please enter an estimated guest count between 2 and 1000.';
  }

  if (!data.servicesNeeded || data.servicesNeeded.length === 0) {
    errors.servicesNeeded = 'Select at least one service you are interested in.';
  }

  return errors;
}

export function checkDateAvailabilityStatus(dateStr: string): {
  status: 'available' | 'limited' | 'empty';
  message: string;
} {
  if (!dateStr) {
    return { status: 'empty', message: '' };
  }
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return { status: 'empty', message: '' };
  }
  const month = parsed.getMonth(); // 0-11
  const day = parsed.getDate();
  // Peak spring (Mar-May) and autumn (Sep-Nov) Saturdays with specific days show limited 1 spot left
  const isPeakMonth = (month >= 2 && month <= 4) || (month >= 8 && month <= 10);
  if (isPeakMonth && day % 3 === 0) {
    return {
      status: 'limited',
      message: 'Peak season weekend — only 1 planning team remaining for this date. Submit below to place a complimentary 48-hour hold.',
    };
  }
  return {
    status: 'available',
    message: 'Your target wedding date is currently open! Submit your inquiry below to schedule a complimentary consultation.',
  };
}
