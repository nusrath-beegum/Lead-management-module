import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { deleteLead } from '../store/leadsSlice';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Alert
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';

const LeadList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  

  const leads = useSelector((state) => state.leads.items);

 
  const handleDelete = (leadId) => {
    dispatch(deleteLead(leadId));
  };


  const handleBack = () => {
    navigate('/');
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
    
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h4" component="h1" fontWeight="bold">
            Lead List
          </Typography>
          <Chip 
            label={`${leads.length} leads`} 
            color="primary" 
            variant="outlined"
          />
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleBack}
          sx={{
            bgcolor: 'success.main',
            '&:hover': {
              bgcolor: 'success.dark',
            }
          }}
        >
          Add New Lead
        </Button>
      </Box>

    
      {leads.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Alert severity="info">
            <Typography variant="h6" gutterBottom>
              No leads found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Add your first lead to get started!
            </Typography>
          </Alert>
        </Paper>
      ) : (
        <TableContainer component={Paper} elevation={3}>
          <Table sx={{ minWidth: 650 }} aria-label="leads table">
            <TableHead sx={{ bgcolor: 'grey.50' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary', textTransform: 'uppercase' }}>
                  Name
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary', textTransform: 'uppercase' }}>
                  Email
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary', textTransform: 'uppercase' }}>
                  Phone
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary', textTransform: 'uppercase' }}>
                  Company
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary', textTransform: 'uppercase' }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leads.map((lead) => (
                <TableRow 
                  key={lead.id} 
                  sx={{ 
                    '&:last-child td, &:last-child th': { border: 0 },
                    '&:hover': { bgcolor: 'action.hover' }
                  }}
                >
                  <TableCell component="th" scope="row" sx={{ fontWeight: 'medium' }}>
                    {lead.name}
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>
                    {lead.email}
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>
                    {lead.phone}
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>
                    {lead.company}
                  </TableCell>
                  <TableCell>
                    <IconButton
                      onClick={() => handleDelete(lead.id)}
                      color="error"
                      title="Delete lead"
                      sx={{
                        '&:hover': {
                          bgcolor: 'error.light',
                          color: 'error.dark'
                        }
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default LeadList;