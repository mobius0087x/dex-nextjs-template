import { CONFIG } from 'src/config-global';

import { SuccessView } from 'src/sections/success/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return <SuccessView />;
}
