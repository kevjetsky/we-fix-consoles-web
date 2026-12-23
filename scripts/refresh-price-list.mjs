// Saves the services and prices Kpital OS has right now to lib/price-list.json,
// the list the pages are built with. Runs before every production build
// (npm run build:prod), so once a night, and stops it when the list can't be
// read: the website then stays as it was. Its version tells the booking server
// which prices the customer saw.
//
//   node scripts/refresh-price-list.mjs https://api.kpitaltech.com/api/public/booking
import { writeFileSync } from "node:fs";

const TRIES = 4;
const FILE = new URL("../lib/price-list.json", import.meta.url);

async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`the server answered ${response.status}`);
  const { version, services, addOns } = await response.json();
  if (!Array.isArray(services) || services.length === 0) throw new Error("the list is empty");
  if (!version) throw new Error("the list has no version");
  const broken = services.find((service) => !service.id || !service.title || !Number.isFinite(service.price));
  if (broken) throw new Error(`a service has no name or price: ${JSON.stringify(broken)}`);
  return { version, services, addOns: addOns ?? {} };
}

const url = `${process.argv[2]}/price-list`;
for (let attempt = 1; ; attempt += 1) {
  try {
    const list = await read(url);
    writeFileSync(FILE, `${JSON.stringify(list, null, 2)}\n`);
    console.log(`Price list: ${list.services.length} services and parts from Kpital OS.`);
    break;
  } catch (error) {
    if (attempt === TRIES) {
      console.error(`Could not read the price list from ${url}: ${error.message}`);
      process.exit(1);
    }
    await new Promise((resolve) => setTimeout(resolve, attempt * 3000));
  }
}
