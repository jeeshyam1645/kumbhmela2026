export type GuestReview = {
  name: string;
  stay: string;
  text: string;
  textHi?: string;
};

/**
 * Real guest reviews only. The "Guest reviews" section is hidden while this
 * list is empty. Add an entry here when a guest sends a review the camp can publish:
 * { name, stay, text, textHi }.
 */
export const guestReviews: GuestReview[] = [];
