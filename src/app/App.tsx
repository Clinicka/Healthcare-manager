import { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, AppBar, Toolbar, Typography, Tabs, Tab, IconButton, Avatar, Menu, MenuItem } from '@mui/material';
import { Pill, LayoutDashboard, Calendar, MessageCircle, Users, Stethoscope, FileText, LogOut } from 'lucide-react';
import { Toaster } from 'sonner';
import { AuthProvider, useAuth } from './components/AuthContext';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import Medications from './components/Medications';
import Reminders from './components/Reminders';
import AIChat from './components/AIChat';
import Community from './components/Community';
import NurseAccess from './components/NurseAccess';
import MedicalRecords from './components/MedicalRecords';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#4caf50',
    },
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
});

function MainApp() {
  const { user, loading, signOut } = useAuth();
  const [currentTab, setCurrentTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  const handleSignOut = async () => {
    await signOut();
    setAnchorEl(null);
  };

  const userName = user.user_metadata?.name || 'User';
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static">
        <Toolbar>
          <Pill size={32} style={{ marginRight: 12 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            HealthCare Manager
          </Typography>

          <IconButton
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ ml: 2 }}
          >
            <Avatar sx={{ bgcolor: '#fff', color: '#1976d2' }}>{userInitial}</Avatar>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem disabled>
              <Typography variant="body2">{userName}</Typography>
            </MenuItem>
            <MenuItem onClick={handleSignOut}>
              <LogOut size={16} style={{ marginRight: 8 }} />
              Sign Out
            </MenuItem>
          </Menu>
        </Toolbar>

        <Tabs
          value={currentTab}
          onChange={(_, newValue) => setCurrentTab(newValue)}
          textColor="inherit"
          indicatorColor="secondary"
          sx={{ bgcolor: '#1565c0' }}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <Tab icon={<Pill size={20} />} label="Medications" />
          <Tab icon={<Calendar size={20} />} label="Reminders" />
          <Tab icon={<FileText size={20} />} label="Records" />
          <Tab icon={<MessageCircle size={20} />} label="AI Chat" />
          <Tab icon={<Users size={20} />} label="Community" />
          <Tab icon={<Stethoscope size={20} />} label="Nurses" />
        </Tabs>
      </AppBar>

      <Box sx={{ flex: 1, overflow: 'auto', bgcolor: '#f5f5f5' }}>
        {currentTab === 0 && <Dashboard />}
        {currentTab === 1 && <Medications />}
        {currentTab === 2 && <Reminders />}
        {currentTab === 3 && <MedicalRecords />}
        {currentTab === 4 && <AIChat />}
        {currentTab === 5 && <Community />}
        {currentTab === 6 && <NurseAccess />}
      </Box>
    </Box>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <MainApp />
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </ThemeProvider>
  );
}