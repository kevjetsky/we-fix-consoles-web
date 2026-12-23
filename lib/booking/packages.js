// The HDMI packages offered on a PS5 ("Pick your package" on the booking page),
// cheapest first. Each one is its own bookable service in the Kpital OS booking
// API (backend src/booking/catalog.js), at its price on the price list.
// `separately` is what the same work costs booked piece by piece, so the page
// can show what the package saves: liquid metal is not done on its own, so that
// is the price of a deep clean with liquid metal.
import { extrasSavings } from "./addOns";
import { DEVICE_IDS, canBook, servicePrice } from "./services";

// The problems picked on the list that open the packages.
const HDMI_PROBLEMS = ["hdmi", "hdmi_liquid_metal"];
const cents = (value) => Math.round(value * 100) / 100;

export function packages() {
  const hdmi = servicePrice("hdmi");
  const cleanAndMetal = servicePrice("deep_clean_liquid_metal");
  const separately = hdmi && cleanAndMetal ? cents(hdmi + cleanAndMetal) : null;
  return [
    { id: "hdmi", price: hdmi, separately: null },
    { id: "hdmi_liquid_metal", price: servicePrice("hdmi_liquid_metal"), separately, recommended: true },
    { id: "hdmi_deep_clean_liquid_metal", price: servicePrice("hdmi_deep_clean_liquid_metal"), separately },
  ].filter((item) => canBook(item.id));
}

// Whether this problem on this console picks a package (HDMI on a PS5).
export const packagesOffered = (service, deviceId) => HDMI_PROBLEMS.includes(service) && DEVICE_IDS.ps5.includes(deviceId) && packages().length > 1;

// What a package saves against booking its parts on their own (0 for none).
export const packageSaving = (item) => (item.separately > item.price ? cents(item.separately - item.price) : 0);

// What the whole visit saves: the package booked (if it is one) plus the extras.
export function visitSavings(service, extras) {
  const item = packages().find((entry) => entry.id === service);
  return cents((item ? packageSaving(item) : 0) + extrasSavings(extras || []));
}
