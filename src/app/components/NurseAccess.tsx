import { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { API_BASE_URL } from '../../utils/supabase';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Grid,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemText,
  Alert,
  MenuItem
} from '@mui/material';
import { Stethoscope, Clock, CheckCircle, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function NurseAccess() {
  const { accessToken } = useAuth();
  const [nurses, setNurses] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedNurse, setSelectedNurse] = useState<any>(null);
  const [appointmentData, setAppointmentData] = useState({
    date: '',
    time: '',
    reason: '',
    insuranceProvider: ''
  });

  useEffect(() => {
    if (accessToken) {
      fetchNurses();
      fetchAppointments();
    }
  }, [accessToken]);

  const fetchNurses = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/nurses`, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      const data = await response.json();
      setNurses(data.nurses || []);
    } catch (error) {
      console.error('Error fetching nurses:', error);
    }
  };

  const fetchAppointments = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/appointments`, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      const data = await response.json();
      setAppointments(data.appointments || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const handleBookAppointment = async () => {
    try {
      const scheduledTime = new Date(`${appointmentData.date}T${appointmentData.time}`).toISOString();

      const response = await fetch(`${API_BASE_URL}/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          nurseId: selectedNurse.id,
          scheduledTime,
          reason: appointmentData.reason,
          insuranceProvider: appointmentData.insuranceProvider
        })
      });

      const data = await response.json();
      if (data.error) {
        toast.error(data.error);
        return;
      }

      toast.success('Appointment booked successfully!');
      setDialogOpen(false);
      setAppointmentData({ date: '', time: '', reason: '', insuranceProvider: '' });
      fetchAppointments();
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast.error('Failed to book appointment');
    }
  };

  // Sample nurses for demo
  const sampleNurses = [
    {
      id: '1',
      name: 'Sarah Johnson, RN',
      specialty: 'General Practice',
      experience: '12 years',
      rating: 4.9,
      availability: 'Available 24/7',
      acceptedInsurance: ['Medicare', 'Medicaid', 'Blue Cross', 'Aetna', 'UnitedHealth'],
      languages: ['English', 'Spanish']
    },
    {
      id: '2',
      name: 'Michael Chen, RN',
      specialty: 'Chronic Disease Management',
      experience: '8 years',
      rating: 4.8,
      availability: 'Available 24/7',
      acceptedInsurance: ['Medicare', 'Medicaid', 'Cigna', 'Humana'],
      languages: ['English', 'Mandarin']
    },
    {
      id: '3',
      name: 'Emily Rodriguez, RN',
      specialty: 'Elderly Care',
      experience: '15 years',
      rating: 5.0,
      availability: 'Available 24/7',
      acceptedInsurance: ['Medicare', 'Medicaid', 'Blue Cross', 'Kaiser'],
      languages: ['English', 'Spanish']
    },
    {
      id: '4',
      name: 'David Williams, RN',
      specialty: 'Medication Management',
      experience: '10 years',
      rating: 4.7,
      availability: 'Available 24/7',
      acceptedInsurance: ['Medicare', 'Aetna', 'UnitedHealth'],
      languages: ['English']
    }
  ];

  const displayNurses = nurses.length > 0 ? nurses : sampleNurses;

  const handleOpenDialog = (nurse: any) => {
    setSelectedNurse(nurse);
    setDialogOpen(true);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        24/7 Nurse Access
      </Typography>

      <Alert severity="success" sx={{ mb: 3 }}>
        Connect with licensed nurses anytime, covered by your insurance. No out-of-pocket expenses!
      </Alert>

      <Card sx={{ mb: 4, bgcolor: '#e3f2fd' }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Why Use Our Nurse Service?
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Clock size={24} color="#1976d2" />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Available 24/7
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <CheckCircle size={24} color="#1976d2" />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Insurance Covered
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Stethoscope size={24} color="#1976d2" />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Licensed Professionals
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Calendar size={24} color="#1976d2" />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Easy Scheduling
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Available Nurses
      </Typography>

      <Grid container spacing={3}>
        {displayNurses.map((nurse) => (
          <Grid item xs={12} md={6} key={nurse.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'start', mb: 2 }}>
                  <Avatar sx={{ bgcolor: '#1976d2', width: 56, height: 56, mr: 2 }}>
                    <Stethoscope size={28} />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6">{nurse.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {nurse.specialty}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                      <Chip label={`${nurse.experience} experience`} size="small" />
                      <Chip label={`⭐ ${nurse.rating}`} size="small" color="primary" />
                    </Box>
                  </Box>
                </Box>

                <Typography variant="body2" gutterBottom>
                  <strong>Availability:</strong> {nurse.availability}
                </Typography>

                <Typography variant="body2" gutterBottom>
                  <strong>Languages:</strong> {nurse.languages.join(', ')}
                </Typography>

                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Accepted Insurance:</strong>
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                  {nurse.acceptedInsurance.map((insurance: string) => (
                    <Chip key={insurance} label={insurance} size="small" variant="outlined" />
                  ))}
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => handleOpenDialog(nurse)}
                >
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {appointments.length > 0 && (
        <>
          <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
            Your Appointments
          </Typography>
          <List>
            {appointments.map((appt) => (
              <Card key={appt.id} sx={{ mb: 2 }}>
                <ListItem>
                  <ListItemText
                    primary={`Nurse Consultation`}
                    secondary={
                      <>
                        <Typography variant="body2">
                          {appt.scheduledTime ? format(new Date(appt.scheduledTime), 'MMMM dd, yyyy at h:mm a') : 'Time not set'}
                        </Typography>
                        <Typography variant="body2">
                          Reason: {appt.reason || 'General consultation'}
                        </Typography>
                      </>
                    }
                  />
                  <Chip label={appt.status} color="success" />
                </ListItem>
              </Card>
            ))}
          </List>
        </>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Book Appointment with {selectedNurse?.name}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Date"
            type="date"
            value={appointmentData.date}
            onChange={(e) => setAppointmentData({ ...appointmentData, date: e.target.value })}
            margin="normal"
            required
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            fullWidth
            label="Time"
            type="time"
            value={appointmentData.time}
            onChange={(e) => setAppointmentData({ ...appointmentData, time: e.target.value })}
            margin="normal"
            required
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            fullWidth
            label="Reason for Visit"
            value={appointmentData.reason}
            onChange={(e) => setAppointmentData({ ...appointmentData, reason: e.target.value })}
            margin="normal"
            required
            multiline
            rows={3}
            placeholder="e.g., Medication questions, general checkup, etc."
          />

          <TextField
            fullWidth
            select
            label="Insurance Provider"
            value={appointmentData.insuranceProvider}
            onChange={(e) => setAppointmentData({ ...appointmentData, insuranceProvider: e.target.value })}
            margin="normal"
            required
          >
            {selectedNurse?.acceptedInsurance.map((insurance: string) => (
              <MenuItem key={insurance} value={insurance}>
                {insurance}
              </MenuItem>
            ))}
          </TextField>

          <Alert severity="info" sx={{ mt: 2 }}>
            This appointment is covered by your {appointmentData.insuranceProvider || 'insurance'} plan. No out-of-pocket costs!
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleBookAppointment}
            variant="contained"
            disabled={!appointmentData.date || !appointmentData.time || !appointmentData.reason || !appointmentData.insuranceProvider}
          >
            Confirm Booking
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
