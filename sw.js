// Retire the old Hexo worker without touching caches owned by other apps.
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => {
  event.waitUntil(Promise.all([
    caches.delete("1779395986459"),
    self.registration.unregister()
  ]));
});
