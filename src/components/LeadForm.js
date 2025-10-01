import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addLead } from "../store/leadsSlice";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Stack,
} from "@mui/material";

const LeadForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addLead(formData));

    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
    });

    navigate("/leads");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center">
          Add New Lead
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <TextField
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              fullWidth
              placeholder="Enter full name"
            />

            <TextField
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              fullWidth
              placeholder="Enter email address"
            />

            <TextField
              label="Phone Number"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
              fullWidth
              placeholder="Enter phone number"
            />

            <TextField
              label="Company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
              fullWidth
              placeholder="Enter company name"
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{ mt: 2 }}
            >
              Add Lead
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
};

export default LeadForm;
