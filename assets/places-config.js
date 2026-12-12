/* The one place for keys and endpoints used by the restaurant lookup (home.html) and the pack (pack.html).

   googleMapsKey  Browser key from Google Cloud. Needs "Maps JavaScript API" and "Places API (New)" enabled,
                  and an HTTP-referrer restriction for https://ns-ux.github.io/* and https://*.tryantler.com/*
                  (plus https://tryantler.com/*). Leave empty to run the demo flow with Maira Mediterranean Grill.
   leadEndpoint   Where the pack form should POST later. Leave empty: the form then only shows the thank-you
                  state and logs the payload to the console. */
window.ANTLER_CONFIG = {
  googleMapsKey: '',
  leadEndpoint: ''
};
