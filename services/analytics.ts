
import { storage } from './storage';

export const trackVisit = async () => {
  const ua = navigator.userAgent;
  let browser = "Unknown";
  let os = "Unknown";
  let device = "Desktop";

  if (ua.includes("Firefox")) browser = "Firefox";
  else if (ua.includes("Chrome")) browser = "Chrome";
  else if (ua.includes("Safari")) browser = "Safari";
  else if (ua.includes("Edge")) browser = "Edge";

  if (ua.includes("Win")) os = "Windows";
  else if (ua.includes("Mac")) os = "MacOS";
  else if (ua.includes("Linux")) os = "Linux";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone")) os = "iOS";

  if (/Mobi|Android/i.test(ua)) device = "Mobile";

  // Mock IP and location for demonstration since we can't reliably get them client-side without external APIs
  // In a real app, this would be done on the backend or via a service like ipify
  
  let location = "Unknown";
  try {
     // Optional: Try to get approximate location via browser geolocation
     // Note: This usually triggers a prompt. In a real tracking system, we'd use IP-based geolocation.
     const pos = await new Promise<GeolocationPosition | null>((resolve) => {
        navigator.geolocation.getCurrentPosition(resolve, () => resolve(null), { timeout: 3000 });
     });
     if (pos) {
        location = `Lat: ${pos.coords.latitude.toFixed(2)}, Lon: ${pos.coords.longitude.toFixed(2)}`;
     }
  } catch (e) {
    console.error("Geo error", e);
  }

  storage.addVisitLog({
    timestamp: Date.now(),
    ip: "127.0.0.1", // Mock IP
    browser,
    os,
    device,
    location
  });
};
