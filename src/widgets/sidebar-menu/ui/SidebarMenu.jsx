import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import MenuItem from './MenuItem';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';
import {
  DashboardIcon,
  PeopleIcon,
  BarChartIcon,
  AssessmentIcon,
  SettingsIcon,
} from './icons';
import useNavigation from '../model/useNavigation';

const DRAWER_WIDTH = 240;
const COLLAPSED_WIDTH = 64;

const navItemsWithIcons = [
  { id: 'dashboard', label: 'Аналитика', path: '/', icon: DashboardIcon },
  { id: 'citizens', label: 'Реестр граждан', path: '/citizens', icon: PeopleIcon },
];

const SidebarMenu = ({ collapsed, onToggle }) => {
  const { activeId } = useNavigation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        '& .MuiDrawer-paper': {
          width: collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
          overflowX: 'hidden',
          transition: 'width 300ms ease',
          boxSizing: 'border-box',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'flex-end',
          px: 1,
          py: 1,
        }}
      >
        <IconButton onClick={onToggle} size="small">
          {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </Box>
      <Divider />
      <List>
        {navItemsWithIcons.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            collapsed={collapsed}
            active={activeId === item.id}
          />
        ))}
      </List>
    </Drawer>
  );
};

export default SidebarMenu;
