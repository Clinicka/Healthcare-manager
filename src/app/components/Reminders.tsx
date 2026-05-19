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
  List,
  ListItem,
  ListItemText,
  IconButton,
  Switch,
  FormControlLabel,
  Alert,
  MenuItem
} from '@mui/material';
import { Bell, Plus, Trash2, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function Reminders() {
  const { accessToken } = useAuth();
  const [reminders, setReminders] = useState<any[]>([]);
  const [medications, setMedications] = useState<any[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    medicationId: '',
    time: '',
    days: [] as string[],
    enabled: true,
    soundEnabled: true,
    largeText: true
  });

  useEffect(() => {
    if (accessToken) {
      fetchReminders();
      fetchMedications();
    }
  }, [accessToken]);

  const fetchReminders = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/reminders`, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      const data = await response.json();
      setReminders(data.reminders || []);
    } catch (error) {
      console.error('Error fetching reminders:', error);
    }
  };

  const fetchMedications = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/medications`, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      const data = await response.json();
      setMedications(data.medications || []);
    } catch (error) {
      console.error('Error fetching medications:', error);
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/reminders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.error) {
        toast.error(data.error);
        return;
      }

      toast.success('Reminder created!');
      setDialogOpen(false);
      setFormData({
        medicationId: '',
        time: '',
        days: [],
        enabled: true,
        soundEnabled: true,
        largeText: true
      });
      fetchReminders();
    } catch (error) {
      console.error('Error creating reminder:', error);
      toast.error('Failed to create reminder');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this reminder?')) return;

    try {
      await fetch(`${API_BASE_URL}/reminders/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      toast.success('Reminder deleted');
      fetchReminders();
    } catch (error) {
      console.error('Error deleting reminder:', error);
      toast.error('Failed to delete reminder');
    }
  };

  const getMedicationName = (medId: string) => {
    const med = medications.find(m => m.id === medId);
    return med?.name || 'Unknown Medication';
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Medication Reminders</Typography>
        <Button
          variant="contained"
          startIcon={<Plus size={20} />}
          onClick={() => setDialogOpen(true)}
          size="large"
        >
          Add Reminder
        </Button>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Never miss a dose! Set up reminders with large text and sound alerts, perfect for all ages.
      </Alert>

      <Box sx={{ mb: 4 }}>
        <Card sx={{ bgcolor: '#e8f5e9', border: '2px solid #4caf50' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Bell size={32} color="#4caf50" />
              <Typography variant="h5" sx={{ ml: 2, fontWeight: 'bold' }}>
                Senior-Friendly Features
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
              • Extra large text for easy reading
            </Typography>
            <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
              • Loud, clear notification sounds
            </Typography>
            <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
              • Simple, easy-to-use interface
            </Typography>
            <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
              • Customizable reminder times
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <List>
        {reminders.map((reminder) => (
          <Card key={reminder.id} sx={{ mb: 2 }}>
            <ListItem
              secondaryAction={
                <IconButton edge="end" color="error" onClick={() => handleDelete(reminder.id)}>
                  <Trash2 size={20} />
                </IconButton>
              }
            >
              <Box sx={{ mr: 2 }}>
                <Clock size={32} color="#1976d2" />
              </Box>
              <ListItemText
                primary={
                  <Typography variant="h6" sx={{ fontSize: reminder.largeText ? '1.5rem' : '1.25rem' }}>
                    {getMedicationName(reminder.medicationId)}
                  </Typography>
                }
                secondary={
                  <Box>
                    <Typography variant="body1" sx={{ fontSize: reminder.largeText ? '1.2rem' : '1rem' }}>
                      Time: {reminder.time}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {reminder.days?.length > 0 ? `Days: ${reminder.days.join(', ')}` : 'Every day'}
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      {reminder.soundEnabled && <Typography variant="caption">🔔 Sound enabled</Typography>}
                      {reminder.largeText && <Typography variant="caption" sx={{ ml: 2 }}>📱 Large text</Typography>}
                    </Box>
                  </Box>
                }
              />
            </ListItem>
          </Card>
        ))}
      </List>

      {reminders.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Bell size={64} color="#ccc" />
          <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
            No reminders set
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Add your first reminder to never miss a medication
          </Typography>
        </Box>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create Medication Reminder</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            select
            label="Select Medication"
            value={formData.medicationId}
            onChange={(e) => setFormData({ ...formData, medicationId: e.target.value })}
            margin="normal"
            required
          >
            {medications.map((med) => (
              <MenuItem key={med.id} value={med.id}>
                {med.name} - {med.dosage}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Reminder Time"
            type="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            margin="normal"
            required
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            fullWidth
            select
            label="Repeat Days"
            value={formData.days}
            onChange={(e) => setFormData({ ...formData, days: typeof e.target.value === 'string' ? e.target.value.split(',') : e.target.value })}
            margin="normal"
            SelectProps={{ multiple: true }}
            helperText="Leave empty for every day"
          >
            <MenuItem value="Monday">Monday</MenuItem>
            <MenuItem value="Tuesday">Tuesday</MenuItem>
            <MenuItem value="Wednesday">Wednesday</MenuItem>
            <MenuItem value="Thursday">Thursday</MenuItem>
            <MenuItem value="Friday">Friday</MenuItem>
            <MenuItem value="Saturday">Saturday</MenuItem>
            <MenuItem value="Sunday">Sunday</MenuItem>
          </TextField>

          <FormControlLabel
            control={
              <Switch
                checked={formData.soundEnabled}
                onChange={(e) => setFormData({ ...formData, soundEnabled: e.target.checked })}
              />
            }
            label="Enable Sound"
            sx={{ mt: 2, display: 'block' }}
          />

          <FormControlLabel
            control={
              <Switch
                checked={formData.largeText}
                onChange={(e) => setFormData({ ...formData, largeText: e.target.checked })}
              />
            }
            label="Large Text (Recommended for seniors)"
            sx={{ display: 'block' }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" disabled={!formData.medicationId || !formData.time}>
            Create Reminder
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
