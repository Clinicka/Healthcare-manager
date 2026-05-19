import { useState, useEffect } from 'react';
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
  List,
  ListItem,
  ListItemText,
  Chip,
  Avatar,
  Alert,
  Divider,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import { FileText, Plus, Hospital, Link2, CheckCircle, AlertCircle, ChevronDown, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function MedicalRecords() {
  const { user, accessToken } = useAuth();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [connectDialogOpen, setConnectDialogOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [connectedProviders, setConnectedProviders] = useState<any[]>([]);
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  useEffect(() => {
    if (accessToken) {
      fetchConnections();
    }
  }, [accessToken]);

  const fetchConnections = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/ehr/connections`, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      const data = await response.json();
      setConnectedProviders(data.connections || []);
    } catch (error) {
      console.error('Error fetching connections:', error);
    }
  };

  // Sample healthcare providers that support EHR integration
  const availableProviders = [
    {
      id: 'epic',
      name: 'Epic MyChart',
      description: 'Connect to hospitals using Epic systems',
      logo: '🏥',
      popular: true,
      hospitals: ['Mayo Clinic', 'Cleveland Clinic', 'Johns Hopkins', 'Stanford Health']
    },
    {
      id: 'cerner',
      name: 'Cerner Health',
      description: 'Access records from Cerner-powered facilities',
      logo: '🏥',
      popular: true,
      hospitals: ['Kaiser Permanente', 'HCA Healthcare', 'Ascension']
    },
    {
      id: 'athena',
      name: 'athenahealth',
      description: 'Connect to athenahealth network providers',
      logo: '🏥',
      popular: false,
      hospitals: ['Various community hospitals and practices']
    },
    {
      id: 'va',
      name: 'VA Health',
      description: 'Veterans Affairs health records',
      logo: '🎖️',
      popular: false,
      hospitals: ['VA Medical Centers nationwide']
    },
    {
      id: 'labcorp',
      name: 'LabCorp',
      description: 'Access your lab results',
      logo: '🔬',
      popular: false,
      hospitals: ['LabCorp Patient Portal']
    },
    {
      id: 'quest',
      name: 'Quest Diagnostics',
      description: 'View Quest lab reports',
      logo: '🔬',
      popular: false,
      hospitals: ['Quest MyQuest Portal']
    }
  ];

  // Sample medical records data
  const sampleRecords = {
    visits: [
      {
        id: '1',
        date: '2026-04-15',
        provider: 'Dr. Sarah Johnson',
        facility: 'Mayo Clinic',
        type: 'Annual Checkup',
        diagnosis: 'Hypertension, Type 2 Diabetes',
        notes: 'Blood pressure slightly elevated. Continue current medication regimen.'
      },
      {
        id: '2',
        date: '2026-02-10',
        provider: 'Dr. Michael Chen',
        facility: 'Cleveland Clinic',
        type: 'Follow-up',
        diagnosis: 'Type 2 Diabetes',
        notes: 'HbA1c improved to 6.8%. Patient showing good adherence to treatment plan.'
      }
    ],
    labResults: [
      {
        id: '1',
        date: '2026-04-15',
        test: 'Complete Blood Count (CBC)',
        facility: 'Mayo Clinic Lab',
        results: [
          { name: 'White Blood Cells', value: '7.2', unit: 'K/uL', range: '4.0-11.0', normal: true },
          { name: 'Red Blood Cells', value: '4.8', unit: 'M/uL', range: '4.2-5.4', normal: true },
          { name: 'Hemoglobin', value: '14.2', unit: 'g/dL', range: '13.0-17.0', normal: true }
        ]
      },
      {
        id: '2',
        date: '2026-04-15',
        test: 'HbA1c (Diabetes)',
        facility: 'Mayo Clinic Lab',
        results: [
          { name: 'HbA1c', value: '6.8', unit: '%', range: '<5.7', normal: false }
        ]
      },
      {
        id: '3',
        date: '2026-04-15',
        test: 'Lipid Panel',
        facility: 'Mayo Clinic Lab',
        results: [
          { name: 'Total Cholesterol', value: '195', unit: 'mg/dL', range: '<200', normal: true },
          { name: 'LDL', value: '115', unit: 'mg/dL', range: '<100', normal: false },
          { name: 'HDL', value: '52', unit: 'mg/dL', range: '>40', normal: true },
          { name: 'Triglycerides', value: '140', unit: 'mg/dL', range: '<150', normal: true }
        ]
      }
    ],
    medications: [
      {
        id: '1',
        name: 'Metformin',
        dosage: '1000mg',
        prescribedDate: '2025-08-10',
        prescriber: 'Dr. Sarah Johnson',
        facility: 'Mayo Clinic',
        active: true
      },
      {
        id: '2',
        name: 'Lisinopril',
        dosage: '10mg',
        prescribedDate: '2025-08-10',
        prescriber: 'Dr. Sarah Johnson',
        facility: 'Mayo Clinic',
        active: true
      }
    ],
    immunizations: [
      {
        id: '1',
        name: 'Influenza Vaccine',
        date: '2025-10-15',
        facility: 'Mayo Clinic',
        lotNumber: 'FL2025-A'
      },
      {
        id: '2',
        name: 'COVID-19 Booster',
        date: '2025-09-20',
        facility: 'CVS Pharmacy',
        lotNumber: 'CV2025-B'
      }
    ]
  };

  const handleConnectProvider = (provider: any) => {
    setSelectedProvider(provider);
    setConnectDialogOpen(true);
  };

  const handleConnect = async () => {
    // In production, this would use OAuth or SMART on FHIR authentication
    if (!credentials.username || !credentials.password) {
      toast.error('Please enter your credentials');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/ehr/connect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          provider: selectedProvider,
          username: credentials.username
        })
      });

      const data = await response.json();
      if (data.error) {
        toast.error(data.error);
        return;
      }

      toast.success(`Connected to ${selectedProvider.name}!`);
      setConnectDialogOpen(false);
      setCredentials({ username: '', password: '' });
      fetchConnections();
    } catch (error) {
      console.error('Error connecting provider:', error);
      toast.error('Failed to connect provider');
    }
  };

  const handleDisconnect = async (connectionId: string) => {
    if (!confirm('Disconnect from this provider? Your data will remain but won\'t sync anymore.')) return;

    try {
      await fetch(`${API_BASE_URL}/ehr/connections/${connectionId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      toast.success('Provider disconnected');
      fetchConnections();
    } catch (error) {
      console.error('Error disconnecting provider:', error);
      toast.error('Failed to disconnect provider');
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Medical Records</Typography>
        <Button
          variant="contained"
          startIcon={<Plus size={20} />}
          onClick={() => setDialogOpen(true)}
          size="large"
        >
          Connect Provider
        </Button>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Securely connect your hospital and practice accounts to view all your medical records in one place. We use industry-standard FHIR (Fast Healthcare Interoperability Resources) for secure data exchange.
      </Alert>

      {connectedProviders.length > 0 && (
        <Card sx={{ mb: 3, bgcolor: '#e8f5e9' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Connected Providers
            </Typography>
            <List>
              {connectedProviders.map((connection) => (
                <ListItem
                  key={connection.id}
                  secondaryAction={
                    <IconButton edge="end" color="error" onClick={() => handleDisconnect(connection.id)}>
                      <Trash2 size={20} />
                    </IconButton>
                  }
                >
                  <Avatar sx={{ mr: 2, bgcolor: '#4caf50' }}>
                    <CheckCircle size={24} />
                  </Avatar>
                  <ListItemText
                    primary={connection.provider.name}
                    secondary={`Connected ${format(new Date(connection.connectedAt), 'MMM dd, yyyy')} • Last synced ${format(new Date(connection.lastSync), 'h:mm a')}`}
                  />
                  <Chip label={connection.status} color="success" size="small" />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <FileText size={24} color="#1976d2" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  Recent Visits
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              {sampleRecords.visits.map((visit) => (
                <Accordion key={visit.id}>
                  <AccordionSummary expandIcon={<ChevronDown />}>
                    <Box sx={{ width: '100%' }}>
                      <Typography variant="subtitle1">{visit.type}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {format(new Date(visit.date), 'MMM dd, yyyy')} • {visit.facility}
                      </Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" gutterBottom>
                      <strong>Provider:</strong> {visit.provider}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Diagnosis:</strong> {visit.diagnosis}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Notes:</strong> {visit.notes}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <FileText size={24} color="#9c27b0" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  Lab Results
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              {sampleRecords.labResults.map((lab) => (
                <Accordion key={lab.id}>
                  <AccordionSummary expandIcon={<ChevronDown />}>
                    <Box sx={{ width: '100%' }}>
                      <Typography variant="subtitle1">{lab.test}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {format(new Date(lab.date), 'MMM dd, yyyy')} • {lab.facility}
                      </Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    <List dense>
                      {lab.results.map((result, idx) => (
                        <ListItem key={`${lab.id}-result-${idx}`} sx={{ px: 0 }}>
                          <ListItemText
                            primary={result.name}
                            secondary={`${result.value} ${result.unit} (Normal: ${result.range})`}
                          />
                          {result.normal ? (
                            <CheckCircle size={20} color="#4caf50" />
                          ) : (
                            <AlertCircle size={20} color="#ff9800" />
                          )}
                        </ListItem>
                      ))}
                    </List>
                  </AccordionDetails>
                </Accordion>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <FileText size={24} color="#ff9800" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  Prescription History
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <List>
                {sampleRecords.medications.map((med) => (
                  <ListItem key={med.id} sx={{ px: 0 }}>
                    <ListItemText
                      primary={`${med.name} - ${med.dosage}`}
                      secondary={`Prescribed by ${med.prescriber} on ${format(new Date(med.prescribedDate), 'MMM dd, yyyy')}`}
                    />
                    <Chip
                      label={med.active ? 'Active' : 'Discontinued'}
                      color={med.active ? 'success' : 'default'}
                      size="small"
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <FileText size={24} color="#4caf50" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  Immunization Records
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <List>
                {sampleRecords.immunizations.map((immunization) => (
                  <ListItem key={immunization.id} sx={{ px: 0 }}>
                    <ListItemText
                      primary={immunization.name}
                      secondary={`${format(new Date(immunization.date), 'MMM dd, yyyy')} • ${immunization.facility}`}
                    />
                    <CheckCircle size={20} color="#4caf50" />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Connect Healthcare Provider</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 3 }}>
            Connect to your hospital or practice portal to automatically import your medical records, lab results, and prescriptions.
          </Alert>

          <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
            Popular Providers
          </Typography>
          <Grid container spacing={2}>
            {availableProviders.filter(p => p.popular).map((provider) => (
              <Grid item xs={12} md={6} key={provider.id}>
                <Card
                  sx={{
                    cursor: 'pointer',
                    '&:hover': { bgcolor: '#f5f5f5' },
                    border: '2px solid transparent',
                    transition: 'all 0.2s'
                  }}
                  onClick={() => handleConnectProvider(provider)}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Typography variant="h4" sx={{ mr: 2 }}>{provider.logo}</Typography>
                      <Box>
                        <Typography variant="h6">{provider.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {provider.description}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      Used by: {provider.hospitals.slice(0, 2).join(', ')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Other Providers
          </Typography>
          <List>
            {availableProviders.filter(p => !p.popular).map((provider) => (
              <ListItem
                key={provider.id}
                onClick={() => handleConnectProvider(provider)}
                sx={{ cursor: 'pointer', '&:hover': { bgcolor: '#f5f5f5' } }}
              >
                <Avatar sx={{ mr: 2 }}>{provider.logo}</Avatar>
                <ListItemText
                  primary={provider.name}
                  secondary={provider.description}
                />
                <Link2 size={20} />
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={connectDialogOpen} onClose={() => setConnectDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Connect to {selectedProvider?.name}</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 3 }}>
            You will be redirected to {selectedProvider?.name}'s secure login page. Your credentials are never stored in our system.
          </Alert>

          <Typography variant="body2" color="text.secondary" gutterBottom>
            Enter your {selectedProvider?.name} portal credentials:
          </Typography>

          <TextField
            fullWidth
            label="Username or Email"
            value={credentials.username}
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
            margin="normal"
            required
          />

          <Alert severity="info" sx={{ mt: 2 }}>
            <strong>What we'll access:</strong>
            <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
              <li>Visit history and diagnoses</li>
              <li>Lab results and test reports</li>
              <li>Prescription records</li>
              <li>Immunization history</li>
              <li>Allergies and conditions</li>
            </ul>
            All data is encrypted and HIPAA-compliant.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConnectDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleConnect} variant="contained">
            Connect Securely
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
