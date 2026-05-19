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
  Chip,
  Grid,
  MenuItem,
  Alert
} from '@mui/material';
import { Plus, Trash2, Edit2, Pill } from 'lucide-react';
import { toast } from 'sonner';

export default function Medications() {
  const { accessToken } = useAuth();
  const [medications, setMedications] = useState<any[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    timeOfDay: '',
    instructions: '',
    prescribedBy: '',
    condition: ''
  });

  useEffect(() => {
    if (accessToken) {
      fetchMedications();
    }
  }, [accessToken]);

  const fetchMedications = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/medications`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });
      const data = await response.json();
      setMedications(data.medications || []);
    } catch (error) {
      console.error('Error fetching medications:', error);
      toast.error('Failed to load medications');
    }
  };

  const handleSubmit = async () => {
    try {
      const url = editingMed
        ? `${API_BASE_URL}/medications/${editingMed.id}`
        : `${API_BASE_URL}/medications`;

      const response = await fetch(url, {
        method: editingMed ? 'PUT' : 'POST',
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

      toast.success(editingMed ? 'Medication updated!' : 'Medication added!');
      setDialogOpen(false);
      setEditingMed(null);
      setFormData({
        name: '',
        dosage: '',
        frequency: '',
        timeOfDay: '',
        instructions: '',
        prescribedBy: '',
        condition: ''
      });
      fetchMedications();
    } catch (error) {
      console.error('Error saving medication:', error);
      toast.error('Failed to save medication');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this medication?')) return;

    try {
      await fetch(`${API_BASE_URL}/medications/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      toast.success('Medication deleted');
      fetchMedications();
    } catch (error) {
      console.error('Error deleting medication:', error);
      toast.error('Failed to delete medication');
    }
  };

  const handleEdit = (med: any) => {
    setEditingMed(med);
    setFormData({
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
      timeOfDay: med.timeOfDay || '',
      instructions: med.instructions || '',
      prescribedBy: med.prescribedBy || '',
      condition: med.condition || ''
    });
    setDialogOpen(true);
  };

  const handleOpenDialog = () => {
    setEditingMed(null);
    setFormData({
      name: '',
      dosage: '',
      frequency: '',
      timeOfDay: '',
      instructions: '',
      prescribedBy: '',
      condition: ''
    });
    setDialogOpen(true);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">My Medications</Typography>
        <Button
          variant="contained"
          startIcon={<Plus size={20} />}
          onClick={handleOpenDialog}
          size="large"
        >
          Add Medication
        </Button>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Keep track of all your medications in one place. Set reminders to never miss a dose!
      </Alert>

      <Grid container spacing={2}>
        {medications.map((med) => (
          <Grid item xs={12} md={6} key={med.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Pill size={24} color="#1976d2" />
                    <Typography variant="h6" sx={{ ml: 1 }}>
                      {med.name}
                    </Typography>
                  </Box>
                  <Box>
                    <IconButton size="small" onClick={() => handleEdit(med)}>
                      <Edit2 size={18} />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(med.id)}>
                      <Trash2 size={18} />
                    </IconButton>
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>Dosage:</strong> {med.dosage}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>Frequency:</strong> {med.frequency}
                </Typography>
                {med.timeOfDay && (
                  <Chip label={med.timeOfDay} size="small" sx={{ mt: 1 }} />
                )}
                {med.condition && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    <strong>For:</strong> {med.condition}
                  </Typography>
                )}
                {med.prescribedBy && (
                  <Typography variant="body2" color="text.secondary">
                    <strong>Prescribed by:</strong> {med.prescribedBy}
                  </Typography>
                )}
                {med.instructions && (
                  <Typography variant="body2" sx={{ mt: 1, fontStyle: 'italic' }}>
                    {med.instructions}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {medications.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Pill size={64} color="#ccc" />
          <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
            No medications added yet
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Click "Add Medication" to get started
          </Typography>
        </Box>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingMed ? 'Edit Medication' : 'Add New Medication'}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Medication Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Dosage (e.g., 10mg, 2 tablets)"
            value={formData.dosage}
            onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Frequency"
            select
            value={formData.frequency}
            onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
            margin="normal"
            required
          >
            <MenuItem value="Once daily">Once daily</MenuItem>
            <MenuItem value="Twice daily">Twice daily</MenuItem>
            <MenuItem value="Three times daily">Three times daily</MenuItem>
            <MenuItem value="Four times daily">Four times daily</MenuItem>
            <MenuItem value="As needed">As needed</MenuItem>
            <MenuItem value="Weekly">Weekly</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Time of Day"
            select
            value={formData.timeOfDay}
            onChange={(e) => setFormData({ ...formData, timeOfDay: e.target.value })}
            margin="normal"
          >
            <MenuItem value="">Not specified</MenuItem>
            <MenuItem value="Morning">Morning</MenuItem>
            <MenuItem value="Afternoon">Afternoon</MenuItem>
            <MenuItem value="Evening">Evening</MenuItem>
            <MenuItem value="Bedtime">Bedtime</MenuItem>
            <MenuItem value="With meals">With meals</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Prescribed By (Doctor's Name)"
            value={formData.prescribedBy}
            onChange={(e) => setFormData({ ...formData, prescribedBy: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Condition/Purpose"
            value={formData.condition}
            onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Special Instructions"
            value={formData.instructions}
            onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
            margin="normal"
            multiline
            rows={3}
            placeholder="e.g., Take with food, avoid alcohol, etc."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingMed ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
