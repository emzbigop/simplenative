import { photos } from './theme';

// The two things the shop sells, and how each one's pages are set up.
export const products = {
  icecream: {
    field: 'sales_icecream',
    name: 'Ice cream',
    salesPhoto: photos.pistachio,
    insightsPhoto: photos.sprinkles,
    insightsRoute: 'IceCreamInsights',
  },
  coffee: {
    field: 'sales_coffee',
    name: 'Hot coffee',
    salesPhoto: photos.espressoPour,
    insightsPhoto: photos.latteArt,
    insightsRoute: 'CoffeeInsights',
  },
};

// Temperature ranges used to show how weather moves sales.
export const temperatureBands = [
  { label: 'Below 50°F', min: -Infinity, max: 50 },
  { label: '50–69°F', min: 50, max: 70 },
  { label: '70–84°F', min: 70, max: 85 },
  { label: '85°F and up', min: 85, max: Infinity },
];
