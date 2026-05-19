import { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { API_BASE_URL } from '../../utils/supabase';
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Grid,
  Chip,
  Avatar,
  Alert
} from '@mui/material';
import { Users, MapPin, Heart, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function Community() {
  const { accessToken } = useAuth();
  const [communities, setCommunities] = useState<any[]>([]);
  const [searchCondition, setSearchCondition] = useState('');
  const [searchZip, setSearchZip] = useState('');

  useEffect(() => {
    if (accessToken) {
      fetchCommunities();
    }
  }, [accessToken]);

  const fetchCommunities = async (condition = '', zipCode = '') => {
    try {
      const params = new URLSearchParams();
      if (condition) params.append('condition', condition);
      if (zipCode) params.append('zipCode', zipCode);

      const response = await fetch(`${API_BASE_URL}/communities?${params}`, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      const data = await response.json();
      setCommunities(data.communities || []);
    } catch (error) {
      console.error('Error fetching communities:', error);
    }
  };

  const handleSearch = () => {
    fetchCommunities(searchCondition, searchZip);
  };

  const handleJoin = async (communityId: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/communities/join`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({ communityId })
      });

      const data = await response.json();
      if (data.error) {
        toast.error(data.error);
        return;
      }

      toast.success('Joined community!');
    } catch (error) {
      console.error('Error joining community:', error);
      toast.error('Failed to join community');
    }
  };

  // Sample communities for demo
  const sampleCommunities = [
    {
      id: '1',
      name: 'Type 2 Diabetes Support',
      condition: 'Diabetes',
      description: 'Connect with others managing diabetes. Share tips, recipes, and support.',
      members: 1247,
      zipCode: '10001',
      location: 'New York, NY',
      meetingType: 'Online & In-person'
    },
    {
      id: '2',
      name: 'Heart Health Warriors',
      condition: 'Heart Disease',
      description: 'Support group for those with heart conditions. Weekly virtual meetups.',
      members: 856,
      zipCode: '90210',
      location: 'Los Angeles, CA',
      meetingType: 'Online'
    },
    {
      id: '3',
      name: 'Arthritis Relief Network',
      condition: 'Arthritis',
      description: 'Share experiences and coping strategies for living with arthritis.',
      members: 623,
      zipCode: '60601',
      location: 'Chicago, IL',
      meetingType: 'In-person'
    },
    {
      id: '4',
      name: 'Asthma & Allergies Together',
      condition: 'Asthma',
      description: 'Community for people managing asthma and allergies.',
      members: 445,
      zipCode: '02101',
      location: 'Boston, MA',
      meetingType: 'Online'
    },
    {
      id: '5',
      name: 'Cancer Survivors Circle',
      condition: 'Cancer',
      description: 'Safe space for cancer survivors and their families.',
      members: 982,
      zipCode: '33101',
      location: 'Miami, FL',
      meetingType: 'Online & In-person'
    },
    {
      id: '6',
      name: 'Mental Health Matters',
      condition: 'Mental Health',
      description: 'Support for those dealing with depression, anxiety, and other mental health challenges.',
      members: 1534,
      zipCode: '98101',
      location: 'Seattle, WA',
      meetingType: 'Online'
    }
  ];

  const displayCommunities = communities.length > 0 ? communities : sampleCommunities;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Find Your Community
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        You're not alone. Connect with others who understand your journey and share similar health challenges.
      </Alert>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <TextField
              fullWidth
              placeholder="Search by condition (e.g., diabetes, arthritis)"
              value={searchCondition}
              onChange={(e) => setSearchCondition(e.target.value)}
              InputProps={{
                startAdornment: <Search size={20} style={{ marginRight: 8, color: '#999' }} />
              }}
            />
            <TextField
              placeholder="ZIP code"
              value={searchZip}
              onChange={(e) => setSearchZip(e.target.value)}
              sx={{ width: 150 }}
            />
            <Button variant="contained" onClick={handleSearch} size="large">
              Search
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        {displayCommunities.map((community) => (
          <Grid item xs={12} md={6} key={community.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: '#1976d2', width: 56, height: 56 }}>
                    <Heart size={32} />
                  </Avatar>
                  <Box sx={{ ml: 2 }}>
                    <Typography variant="h6">{community.name}</Typography>
                    <Chip label={community.condition} size="small" color="primary" />
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {community.description}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Users size={16} color="#666" />
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                    {community.members} members
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <MapPin size={16} color="#666" />
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                    {community.location}
                  </Typography>
                </Box>

                <Chip
                  label={community.meetingType}
                  size="small"
                  variant="outlined"
                  sx={{ mt: 1 }}
                />
              </CardContent>

              <Box sx={{ p: 2, pt: 0 }}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => handleJoin(community.id)}
                >
                  Join Community
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {displayCommunities.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Users size={64} color="#ccc" />
          <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
            No communities found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your search criteria
          </Typography>
        </Box>
      )}
    </Box>
  );
}
