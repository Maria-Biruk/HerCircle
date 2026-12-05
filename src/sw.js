/* eslint-disable no-restricted-globals */
/**
 * Her Circle service worker.
 * Caches app shell + public content only. Never stores user choices or navigation state.
 */
import { CacheableResponsePlugin } from 'workbox-cacheable-response'
import { clientsClaim } from 'workbox-core'
import { ExpirationPlugin } from 'workbox-expiration'
import {
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
  precacheAndRoute,
} from 'workbox-precaching'
import { NavigationRoute, registerRoute } from 'workbox-routing'
import { CacheFirst, StaleWhileRevalidate } from 'workbox-strategies'

self.skipWaiting()
clientsClaim()

precacheAndRoute(self.__WB_MANIFEST)
cleanupOutdatedCaches()

// SPA navigations → cached index.html (not user state)
registerRoute(
  new NavigationRoute(createHandlerBoundToURL('/index.html'), {
    denylist: [/^\/neutral\.html$/, /^\/data\//, /^\/audio\//, /^\/icons\//, /^\/logo\//],
  }),
)

// Public JSON (not demo/): serve cache quickly, refresh in background
registerRoute(
  ({ url }) =>
    url.origin === self.location.origin &&
    url.pathname.startsWith('/data/') &&
    url.pathname.endsWith('.json') &&
    !url.pathname.includes('/data/demo/'),
  new StaleWhileRevalidate({
    cacheName: 'her-circle-data',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 40,
        maxAgeSeconds: 60 * 60 * 24 * 30,
      }),
    ],
  }),
)

// Audio: cache only after first play/request (not precached)
registerRoute(
  ({ url }) =>
    url.origin === self.location.origin && url.pathname.startsWith('/audio/'),
  new CacheFirst({
    cacheName: 'her-circle-audio',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 16,
        maxAgeSeconds: 60 * 60 * 24 * 30,
      }),
    ],
  }),
)

// Logos / icons if requested outside the precache list
registerRoute(
  ({ url }) =>
    url.origin === self.location.origin &&
    (url.pathname.startsWith('/logo/') || url.pathname.startsWith('/icons/')),
  new CacheFirst({
    cacheName: 'her-circle-images',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 20,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
    ],
  }),
)
