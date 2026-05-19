import { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { API_BASE_URL } from '../../utils/supabase';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  List,
  ListItem,
  ListItemText,
  Chip
} from '@mui/material';
import { Pill, Calendar, Users, Stethoscope } from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard() {
  const { accessToken, user } = useAuth();
  const [medications, setMedications] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [upcomingReminders, setUpcomingReminders] = useState<any[]>([]);

  useEffect(() => {
    if (accessToken) {
      fetchDashboardData();
    }
  }, [accessToken]);

  const fetchDashboardData = async () => {
    try {
      const headers = {
        'Authorization': `Bearer ${accessToken}`
      };

      const [medsRes, apptRes, remindersRes] = await Promise.all([
        fetch(`${API_BASE_URL}/medications`, { headers }),
        fetch(`${API_BASE_URL}/appointments`, { headers }),
        fetch(`${API_BASE_URL}/reminders`, { headers })
      ]);

      const medsData = await medsRes.json();
      const apptData = await apptRes.json();
      const remindersData = await remindersRes.json();

      setMedications(medsData.medications || []);
      setAppointments(apptData.appointments || []);
      setUpcomingReminders(remindersData.reminders || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const userName = user?.user_metadata?.name || 'User';

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome back, {userName}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's your health overview for today
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#1976d2' }}>
                  <Pill size={24} />
                </Avatar>
                <Typography variant="h6" sx={{ ml: 2 }}>
                  {medications.length}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Active Medications
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: '#f3e5f5' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#9c27b0' }}>
                  <Calendar size={24} />
                </Avatar>
                <Typography variant="h6" sx={{ ml: 2 }}>
                  {upcomingReminders.length}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Reminders Set
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: '#e8f5e9' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#4caf50' }}>
                  <Stethoscope size={24} />
                </Avatar>
                <Typography variant="h6" sx={{ ml: 2 }}>
                  {appointments.length}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Upcoming Appointments
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#ff9800' }}>
                  <Users size={24} />
                </Avatar>
                <Typography variant="h6" sx={{ ml: 2 }}>
                  24/7
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Nurse Support
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Today's Medications
              </Typography>
              {medications.length > 0 ? (
                <List>
                  {medications.slice(0, 5).map((med) => (
                    <ListItem key={med.id} sx={{ px: 0 }}>
                      <ListItemText
                        primary={med.name}
                        secondary={`${med.dosage} - ${med.frequency}`}
                      />
                      <Chip
                        label={med.timeOfDay || 'Anytime'}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                  No medications added yet. Add your first medication to get started!
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Upcoming Appointments
              </Typography>
              {appointments.length > 0 ? (
                <List>
                  {appointments.slice(0, 5).map((appt) => (
                    <ListItem key={appt.id} sx={{ px: 0 }}>
                      <ListItemText
                        primary={appt.nurseId ? 'Nurse Consultation' : 'Appointment'}
                        secondary={appt.scheduledTime ? format(new Date(appt.scheduledTime), 'MMM dd, yyyy h:mm a') : 'Not scheduled'}
                      />
                      <Chip
                        label={appt.status}
                        size="small"
                        color={appt.status === 'scheduled' ? 'success' : 'default'}
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                  No upcoming appointments. Schedule a nurse consultation anytime!
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
