import { paths } from 'src/routes/paths';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export const navData = [
  { title: 'Platform', path: '/', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  {
    title: 'Dashboard',
    path: paths.dashboard.root,
    icon: <Iconify width={22} icon="solar:widget-5-bold-duotone" />,
  },
];
