// What a customer can book, and which devices it is for. Names and prices come
// from the price list (lib/services); the problem in the customer's own words
// is in i18n.js.
import { HelpCircle } from "lucide-react";
import { getService, localService } from "@/lib/services";

// Each bookable service and its entry on the price list. Stick drift is
// controllers only. Liquid metal is PS5 only, but any console can overheat: on
// another console those two problems are booked as the repair without liquid
// metal (`withoutLiquidMetal`, see repairFor). The page lists them in this order.
export const SERVICES = {
  hdmi: { listId: "hdmi-port", devices: "console" },
  deep_clean_liquid_metal: { listId: "deep-clean-liquid-metal", devices: "console", withoutLiquidMetal: "deep_clean" },
  hdmi_liquid_metal: { listId: "hdmi-liquid-metal", devices: "console", withoutLiquidMetal: "hdmi" },
  deep_clean: { listId: "deep-clean", devices: "console" },
  stick_drift: { listId: "stick-drift", devices: "controller" },
  fan_connector: { listId: "fan-connector", devices: "console" },
  other: { listId: "diagnostic", devices: "console", describe: true },
  // Picked from the HDMI packages on a PS5 (PackagePicker), not from the list.
  hdmi_deep_clean_liquid_metal: { listId: "hdmi-deep-clean-liquid-metal", devices: "ps5", packageOnly: true },
};

export const DEVICE_IDS = {
  console: ["ps5", "ps5_slim", "ps5_pro", "xbox_series_x", "xbox_series_s", "ps4", "xbox_one", "other"],
  ps5: ["ps5", "ps5_slim", "ps5_pro"],
  controller: ["dualsense", "dualshock4", "xbox_controller", "other_controller"],
};

const entry = (id) => getService(SERVICES[id]?.listId);

// A service taken off the website can't be booked. "Something else" always can.
export const canBook = (id) => Boolean(SERVICES[id] && (SERVICES[id].describe || entry(id)));

export const servicesToPick = () => Object.keys(SERVICES).filter((id) => canBook(id) && !SERVICES[id].packageOnly);

// null when there is no price to show; 0 is free.
export const servicePrice = (id) => entry(id)?.price ?? (SERVICES[id]?.describe ? 0 : null);

export const serviceIcon = (id) => (SERVICES[id]?.describe ? HelpCircle : entry(id)?.icon || HelpCircle);

// The repair that is booked for the problem picked on this console.
export function repairFor(service, consoleId) {
  const without = SERVICES[service]?.withoutLiquidMetal;
  return without && consoleId && !DEVICE_IDS.ps5.includes(consoleId) ? without : service;
}

// The repair's name in the customer's language: the price list's, or the one in
// i18n.js for a service that is no longer on it (an older booking).
export function serviceName(t, lang, id) {
  const listed = !SERVICES[id]?.describe && entry(id);
  return listed ? localService(listed, lang).title : t.services[id]?.name || "";
}

// How it reads on the "What's wrong?" list: the problem, and the repair under it.
export function serviceWords(t, lang, id) {
  const { label, note } = t.services[id];
  const name = serviceName(t, lang, id);
  return { label: label || name, note: note(serviceName(t, lang, SERVICES[id].withoutLiquidMetal || id)) };
}
