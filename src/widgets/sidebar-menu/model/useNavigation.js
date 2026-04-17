import { useLocation } from 'react-router-dom';

const navItems = [
  { id: 'dashboard', label: 'Аналитика', path: '/' },
  { id: 'citizens', label: 'Реестр граждан', path: '/citizens' },
];

const useNavigation = () => {
  const location = useLocation();

  const activeId = navItems.find((item) =>
    item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
  )?.id ?? 'dashboard';

  return { navItems, activeId };
};

export default useNavigation;
