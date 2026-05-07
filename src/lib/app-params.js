export function getAppId() {
  return import.meta.env.VITE_BASE44_APP_ID || "";
}

export function hasAppId() {
  return Boolean(getAppId() && getAppId() !== "your_app_id");
}
