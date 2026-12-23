import type { LucideIcon } from 'lucide-react';
import {
  Stethoscope,
  Cable,
  Cpu,
  EthernetPort,
  Usb,
  Microchip,
  MonitorCog,
  PlugZap,
  Power,
  Disc3,
  Fan,
  Sparkles,
  Droplets,
  Package,
  PackagePlus,
  Joystick,
  Plug,
  Network,
  Gamepad2,
  Wrench,
} from 'lucide-react';
import listAtBuild from './price-list.json';

// The price list lives in Kpital OS: a service's name, price, words and place
// are changed there (Products & Services, "Website"), never here. Pages are
// built with the copy in price-list.json, which every publish refreshes
// (scripts/refresh-price-list.mjs), and each visit then gets the list as it is
// right now (lib/use-price-list.ts). This file only adds what is the website's
// own: the order, the icons, the section titles and where a tap goes.

type ListedService = {
  id: string;
  section: string;
  title: string;
  titleEs: string;
  description: string;
  descriptionEs: string;
  /** Price in USD before tax. 0 means free. */
  price: number;
  turnaround: string;
  highlight: boolean;
};

export type Service = ListedService & { icon: LucideIcon };

/** An extra of the booking page: its price there, and what it usually costs. */
type AddOnPrice = { price: number; regularPrice: number };

export type PriceList = { services: Service[]; addOns: Record<string, AddOnPrice> };

type Section = {
  id: string;
  title: string;
  titleEs: string;
  intro?: string;
  introEs?: string;
};

export type ServiceCategory = Section & { services: Service[] };

const SECTIONS: Section[] = [
  { id: 'diagnostics', title: 'Diagnostics', titleEs: 'Diagnóstico' },
  { id: 'port-repairs', title: 'Port Repairs', titleEs: 'Reparación de puertos' },
  { id: 'board-power', title: 'Board & Power Repairs', titleEs: 'Placa y encendido' },
  { id: 'cleaning-thermal', title: 'Cleaning & Thermal', titleEs: 'Limpieza y temperatura' },
  {
    id: 'bundles',
    title: 'Bundles',
    titleEs: 'Paquetes',
    intro: 'Repairs that often go together on the PS5, priced as a package and done in one visit.',
    introEs: 'Reparaciones que suelen ir juntas en el PS5, con precio de paquete y en una sola visita.',
  },
  { id: 'controller', title: 'Controller Repairs', titleEs: 'Reparación de controles' },
  { id: 'parts', title: 'Parts & Accessories', titleEs: 'Piezas y accesorios' },
];

// Each service's icon, in the order they show. One added in Kpital OS that is
// not here gets a wrench and goes last in its section.
const ICONS: Record<string, LucideIcon> = {
  diagnostic: Stethoscope,
  'hdmi-port': Cable,
  'hdmi-port-advanced': Cpu,
  'ethernet-port': EthernetPort,
  'usb-port': Usb,
  bios: Microchip,
  'software-repair': MonitorCog,
  'fan-connector': PlugZap,
  'power-supply': Power,
  'disc-drive': Disc3,
  fan: Fan,
  'deep-clean': Sparkles,
  'deep-clean-liquid-metal': Droplets,
  'hdmi-liquid-metal': Package,
  'hdmi-deep-clean-liquid-metal': PackagePlus,
  'stick-drift': Joystick,
  'hdmi-cable': Plug,
  'lan-cable': Network,
  'stick-caps': Gamepad2,
};

const ORDER = Object.keys(ICONS);
const place = (service: Service) => (ORDER.includes(service.id) ? ORDER.indexOf(service.id) : ORDER.length);

function build(data: { services: ListedService[]; addOns: Record<string, AddOnPrice> }): PriceList {
  const services = data.services.map((service) => ({ ...service, icon: ICONS[service.id] ?? Wrench }));
  return { services: services.sort((a, b) => place(a) - place(b)), addOns: data.addOns };
}

const builtWith = build(listAtBuild);
let current = builtWith;
const listeners = new Set<() => void>();

/** The list now: as the server last sent it, or as it was at build time. */
export const priceList = () => current;
export const priceListAtBuild = () => builtWith;

/** Takes the server's answer. Anything that isn't a price list is ignored. */
export function setPriceList(data: unknown) {
  const { services, addOns } = (data ?? {}) as Partial<{ services: ListedService[]; addOns: Record<string, AddOnPrice> }>;
  if (!Array.isArray(services) || services.length === 0) return;
  current = build({ services, addOns: addOns ?? {} });
  listeners.forEach((listener) => listener());
}

export function onPriceListChange(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The service with this id, or undefined when it is not on the website now. */
export const getService = (id: string): Service | undefined => current.services.find((service) => service.id === id);

/** The Repair Services page: each section that has something in it. */
export function categoriesOf(list: PriceList): ServiceCategory[] {
  return SECTIONS.map((section) => ({ ...section, services: list.services.filter((service) => service.section === section.id) })).filter(
    (section) => section.services.length > 0
  );
}

/** "$99.99", or "$45" for whole-dollar prices. */
export function formatPrice(price: number): string {
  return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}

const TURNAROUND_ES: Record<string, string> = { 'Same Day': 'Mismo día', '1-2 Days': '1-2 días', 'In Stock': 'Disponible' };

/** A service's words in the visitor's language. */
export function localService(service: Service, lang: 'en' | 'es') {
  if (lang !== 'es') return { title: service.title, description: service.description, turnaround: service.turnaround };
  return { title: service.titleEs, description: service.descriptionEs, turnaround: TURNAROUND_ES[service.turnaround] ?? service.turnaround };
}

/** A category's title and intro in the visitor's language. */
export function localCategory(category: ServiceCategory, lang: 'en' | 'es') {
  return lang === 'es' ? { title: category.titleEs, intro: category.introEs } : { title: category.title, intro: category.intro };
}

// The repairs with their own option on the booking page (lib/booking/services.js).
// Any other opens "Something else" with the repair's name typed in for the customer.
const BOOKING_OPTION: Record<string, string> = {
  'hdmi-port': 'hdmi',
  'hdmi-port-advanced': 'hdmi',
  'fan-connector': 'fan_connector',
  'deep-clean': 'deep_clean',
  'deep-clean-liquid-metal': 'deep_clean_liquid_metal',
  'hdmi-liquid-metal': 'hdmi_liquid_metal',
  'hdmi-deep-clean-liquid-metal': 'hdmi_deep_clean_liquid_metal',
  'stick-drift': 'stick_drift',
};

/** "/book?service=hdmi", or null for parts: they are bought during a visit. */
export function bookingHref(service: Service, lang: 'en' | 'es'): string | null {
  if (service.section === 'parts') return null;
  const option = BOOKING_OPTION[service.id] ?? 'other';
  const params = new URLSearchParams({ service: option });
  if (option === 'other' && service.id !== 'diagnostic') params.set('issue', localService(service, lang).title);
  return `/book?${params}`;
}
