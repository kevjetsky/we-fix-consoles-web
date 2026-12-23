// Extras a customer can add to their visit on the "While we're there" step, for
// less than booking them on their own. The booking API decides their prices (from
// the price list in Kpital OS) and which are offered at all; this file says what
// each one goes with, the same as the backend's src/booking/addOns.js.
import { Droplets, Gamepad2 } from "lucide-react";
import { formatPrice, priceList } from "@/lib/services";
import { DEVICE_IDS } from "./services";

const CONSOLE_REPAIRS = ["hdmi", "hdmi_liquid_metal", "hdmi_deep_clean_liquid_metal", "deep_clean", "deep_clean_liquid_metal", "fan_connector", "other"];

const ADD_ONS = {
  // Fresh liquid metal while the PS5 is already open for its HDMI port.
  liquid_metal: { icon: Droplets, services: ["hdmi"], devices: DEVICE_IDS.ps5, maxQty: 1 },
  // A controller's stick drift fixed on the same visit.
  controller_drift: { icon: Gamepad2, services: CONSOLE_REPAIRS, devices: null, maxQty: 4 },
};

// An extra with its price now, or null when it is not offered.
export function getAddOn(id) {
  const price = priceList().addOns[id];
  return ADD_ONS[id] && price ? { ...ADD_ONS[id], ...price } : null;
}

// The extras offered with this repair on this device, in the order shown.
export function addOnsFor(service, deviceId) {
  return Object.keys(ADD_ONS).filter((id) => {
    const addOn = getAddOn(id);
    return addOn && addOn.services.includes(service) && (!addOn.devices || addOn.devices.includes(deviceId));
  });
}

// picked: { liquid_metal: 1, controller_drift: 2 } -> [{ id, qty }], only what is offered.
export function pickedList(picked, offered) {
  return offered.filter((id) => picked[id] > 0).map((id) => ({ id, qty: Math.min(picked[id], ADD_ONS[id].maxQty) }));
}

// The price of an extra: the one it was booked at, or today's.
const priceOf = (item) => item.price ?? getAddOn(item.id)?.price ?? 0;

// What the extras save against their usual prices: liquid metal $69.99, $5 a controller.
export function extrasSavings(list) {
  const saved = list.reduce((sum, item) => sum + Math.max(0, (getAddOn(item.id)?.regularPrice ?? 0) - priceOf(item)) * item.qty, 0);
  return Math.round(saved * 100) / 100;
}

export const extrasTotal = (list) => list.reduce((sum, item) => sum + priceOf(item) * item.qty, 0);

// "Liquid metal $30" / "2 controllers' stick drift $80"
export function extraLine(t, item) {
  return t.extras.line(item.id, item.qty, formatPrice(priceOf(item) * item.qty));
}
