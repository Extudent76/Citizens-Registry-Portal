import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Box from '@mui/material/Box';
import { useMediaQuery } from '@mui/material';
import ThemeProvider from '@app/providers/ThemeProvider';
import DataProvider from '@app/providers/DataProvider';
import SidebarMenu from '@widgets/sidebar-menu';
import DashboardPage from '@pages/dashboard/ui/DashboardPage';
import CitizensRegistryPage from '@pages/citizens-registry/ui/CitizensRegistryPage';

const App = () => {
  const isMobile = useMediaQuery('(max-width:767px)');
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(isMobile);
  }, [isMobile]);

  return (
    <ThemeProvider>
      <DataProvider>
        <BrowserRouter>
          <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <SidebarMenu collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
            <Box
              component="main"
              sx={{
                flexGrow: 1,
                p: 3,
                minWidth: 0,
              }}
            >
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/citizens" element={<CitizensRegistryPage />} />
              </Routes>
            </Box>
          </Box>
        </BrowserRouter>
      </DataProvider>
    </ThemeProvider>
  );
};

export default App;
