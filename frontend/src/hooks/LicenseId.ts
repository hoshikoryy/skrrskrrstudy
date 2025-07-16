const LICENSE_ID_KEY = 'licenseId';

export function saveLicenseId(id: string) {
  localStorage.setItem(LICENSE_ID_KEY, id);
}

export function getLicenseId(): string | null {
  return localStorage.getItem(LICENSE_ID_KEY);
}

export function clearLicenseId() {
  localStorage.removeItem(LICENSE_ID_KEY);
}
