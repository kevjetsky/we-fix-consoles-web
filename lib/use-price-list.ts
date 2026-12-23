'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { BOOKING_API, api } from '@/lib/booking/api';
import { onPriceListChange, priceList, priceListAtBuild, setPriceList, type PriceList } from '@/lib/services';

let asked = false;

// Once per visit. If the server can't answer, the list the page was built with stays.
function ask() {
  if (asked || !BOOKING_API) return;
  asked = true;
  api
    .priceList()
    .then(setPriceList)
    .catch(() => {
      asked = false;
    });
}

/** The price list from Kpital OS. A page that shows a name or a price calls this, so it redraws when the list arrives. */
export function usePriceList(): PriceList {
  const list = useSyncExternalStore(onPriceListChange, priceList, priceListAtBuild);
  useEffect(ask, []);
  return list;
}
