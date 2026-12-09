// Live app store listings for Orbitra's products. Only add a listing once the
// app is publicly downloadable, and copy the facts from the store page itself.

export type GooglePlayListing = {
  /** Android package name, as in the listing URL's `id` parameter. */
  packageId: string;
  /** Canonical listing URL: used in structured data and `sameAs`. */
  url: string;
  /** Listing URL for site buttons, with a Play install referrer for attribution. */
  downloadUrl: string;
  /** Category as shown on the listing. */
  category: string;
  /** schema.org `applicationCategory` value for the listing's category. */
  schemaCategory: string;
  /** Content rating as shown on the listing. */
  contentRating: string;
  /** The listing's short description, verbatim. */
  storeDescription: string;
  /** Listing icon served by Google Play. */
  iconUrl: string;
};

function playListingUrl(packageId: string) {
  return `https://play.google.com/store/apps/details?id=${packageId}`;
}

function playDownloadUrl(packageId: string, campaign: string) {
  const referrer = new URLSearchParams({
    utm_source: 'orbitratech.net',
    utm_medium: 'website',
    utm_campaign: campaign,
  }).toString();
  return `${playListingUrl(packageId)}&referrer=${encodeURIComponent(referrer)}`;
}

export const GEMFORT_GOOGLE_PLAY: GooglePlayListing = {
  packageId: 'app.gemfort',
  url: playListingUrl('app.gemfort'),
  downloadUrl: playDownloadUrl('app.gemfort', 'gemfort_page'),
  category: 'Business',
  schemaCategory: 'BusinessApplication',
  contentRating: 'Rated for 3+',
  storeDescription:
    'GemFort is the gem trade app for gemstone traders and lapidaries. Find verified dealers and cutters, and keep every stone, approval, cheque and payment in one clear record.',
  iconUrl:
    'https://play-lh.googleusercontent.com/eeZQdvQcJ9YhyZSl5gzzmNDPCzX10w5-aXXcodTyoXyAMOj1jqI6nGlS4gCQjj8neqq1gJLd4-8jGF89e_Qo',
};
