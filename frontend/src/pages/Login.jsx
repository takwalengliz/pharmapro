
import { useState } from 'react';
import { TextField, Button, Container, Typography, Box, Grid, InputAdornment } from '@mui/material';
import { Email, Lock } from '@mui/icons-material';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        try {
            const response = await axios.post('http://localhost:8000/api/login', { email, password });
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('role', response.data.user.role);
            window.location.href = '/dashboard';
        } catch (error) {
            alert('Échec de la connexion');
        }
    };

    return (
        <Container maxWidth="sm" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <Box
                sx={{
                    backgroundColor: '#ffffff',
                    borderRadius: 2,
                    boxShadow: 3,
                    p: { xs: 2, sm: 4 },
                    width: '100%',
                    maxWidth: 400,
                    textAlign: 'center',
                }}
            >
                <Typography
                    variant="h4"
                    sx={{
                        color: '#1976d2', // Bleu principal pour le titre
                        mb: 3,
                        fontWeight: 'bold',
                        fontSize: { xs: '1.5rem', sm: '2rem' }, // Responsive font size
                    }}
                >
                    Connexion PharmaPro
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <TextField
                            label="Email"
                            fullWidth
                            variant="outlined"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Email sx={{ color: '#1976d2' }} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#1976d2', // Bordure bleue au focus
                                    },
                                },
                            }}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            label="Mot de passe"
                            type="password"
                            fullWidth
                            variant="outlined"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock sx={{ color: '#1976d2' }} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#1976d2',
                                    },
                                },
                            }}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <Button
                            variant="contained"
                            fullWidth
                            onClick={handleLogin}
                            sx={{
                                backgroundColor: '#4caf50', // Vert pour le bouton
                                '&:hover': {
                                    backgroundColor: '#388e3c', // Vert plus foncé au survol
                                },
                                py: 1.5,
                                fontSize: { xs: '0.9rem', sm: '1rem' }, // Responsive font size
                            }}
                        >
                            Se connecter
                        </Button>
                    </Grid>
                </Grid>
            </Box>
        </Container>
    );
};

export default Login;
