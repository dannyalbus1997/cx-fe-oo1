import L from "leaflet";

export const initializeMap = (id: string) => {
  return L.map(id);
};

export const setView = (map: any, lat: number, lng: number, zoom: number) => {
  map.setView([lat, lng], zoom);
};

export const addTileLayer = (map: any, url: string, attribution: string) => {
  map.addLayer(L.tileLayer(url, { attribution }));
};

export const addMarker = (map: any, lat: number, lng: number) => {
  map.addLayer(L.marker([lat, lng]));
};

export const addPopup = (
  map: any,
  lat: number,
  lng: number,
  content: string,
) => {
  map.addLayer(L.popup([lat, lng], { content }));
};

export const addBounds = (map: any, bounds: any) => {
  map.addLayer(L.bounds(bounds));
};

export const divIcon = (
  html: string,
  iconSize: [number, number],
  iconAnchor: [number, number],
) => {
  return L.divIcon({ html, iconSize, iconAnchor });
};

export const latLngBounds = (bounds: any) => {
  return L.latLngBounds(bounds);
};

export const fitBounds = (map: any, bounds: any) => {
  map.fitBounds(bounds);
};

export const removeLayer = (map: any, layer: any) => {
  map.removeLayer(layer);
};
