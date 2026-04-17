import { Link } from 'react-router-dom';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Tooltip from '@mui/material/Tooltip';

const MenuItem = ({ item, collapsed, active }) => {
  const button = (
    <ListItem disablePadding>
      <ListItemButton
        component={Link}
        to={item.path}
        selected={active}
        sx={{
          minHeight: 48,
          justifyContent: collapsed ? 'center' : 'initial',
          px: 2.5,
          '&.Mui-selected': {
            color: 'primary.main',
            '& .MuiListItemIcon-root': { color: 'primary.main' },
          },
        }}
      >
        <ListItemIcon
          sx={{
            minWidth: 0,
            mr: collapsed ? 0 : 2,
            justifyContent: 'center',
          }}
        >
          <item.icon />
        </ListItemIcon>
        {!collapsed && <ListItemText primary={item.label} />}
      </ListItemButton>
    </ListItem>
  );

  if (collapsed) {
    return <Tooltip title={item.label} placement="right">{button}</Tooltip>;
  }

  return button;
};

export default MenuItem;
