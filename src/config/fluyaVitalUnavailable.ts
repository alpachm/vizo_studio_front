// ---------------------------------------------------------------------------
// Fluya Vital unavailable mode — blocks /fluya-vital with a non-dismissible modal
// ---------------------------------------------------------------------------

/**
 * VITE_FLUYA_VITAL_UNAVAILABLE controls whether the /fluya-vital screen is
 * covered by a non-dismissible notice modal directing visitors to Vizo Studio.
 *
 * - "true"  → Blocking modal is shown and cannot be closed.
 * - anything else ("false" / unset) → Normal page content is accessible.
 */
const rawFluyaVitalUnavailable: string = import.meta.env.VITE_FLUYA_VITAL_UNAVAILABLE;

/** Centralized source of truth for the Fluya Vital unavailable state. */
export const FLUYA_VITAL_UNAVAILABLE: boolean = rawFluyaVitalUnavailable === "true";

/** Returns whether the /fluya-vital unavailable modal is currently active. */
export const isFluyaVitalUnavailable = (): boolean => FLUYA_VITAL_UNAVAILABLE;
