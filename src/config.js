// ==============================|| THEME & CLIENT BRANDING CONSTANT ||============================== //

export const APP_DEFAULT_PATH = '/dashboard/default';
export const DRAWER_WIDTH = 280;
export const MINI_DRAWER_WIDTH = 72;

export const BRAND_CONFIG = {
  companyName: 'Raza Aluminum & Glass House',
  companyUpperName: 'RAZA ALUMINUM & GLASS HOUSE',
  companyTagline:
    'Deals in Aluminum Profiles, Architectural & Toughened Glass, Mirrors, Sliding Windows, Doors & Hardware Accessories',
  address: 'Hayat Road, Phularwan',
  city: 'Phularwan',
  phones: '0302-7026191 - 0318-0749610',
  companyAddressLine: 'Hayat Road, Phularwan • Ph: 0302-7026191 - 0318-0749610',
  proprietorName: 'Muhammad Sabeel',
  proprietorRole: 'Proprietor',
  invoicePrefix: 'RAG-',
  masterAdminEmail: 'admin@razaglass.com',
  emailDomain: 'razaglass.com',
  supportPhone: '+92 302 7026191',
  storagePrefix: 'razaglass',
  appUrl: import.meta.env.VITE_APP_URL || ''
};

const config = {
  fontFamily: `'Outfit', 'Public Sans', sans-serif`,
  mode: 'light'
};

export default config;
