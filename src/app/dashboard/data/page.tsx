import { CONFIG } from 'src/config-global';

import { DataView } from 'src/sections/data/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Data | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return <DataView />;
} 
