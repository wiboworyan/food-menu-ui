import { Button, Container, Paper, TextField, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { authService } from '../services/authService';
import type { RegisterRequest } from '../types/auth';

export default function Register() {
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm<RegisterRequest>();
    async function onSubmit(data: RegisterRequest) {
        try {
            await authService.register(data);
            navigate('/login');
        } catch (error) {
            alert('Registration failed');
        }
    }

    return (
        <Container maxWidth="sm">
            <Paper sx={{ mt: 10, p: 4 }}>
                <Typography variant="h4" sx={{ mb: 3 }}> Register </Typography>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <TextField
                        label="Username"
                        fullWidth
                        margin="normal"
                        {...register('username', { required: true })}
                    />
                    <TextField
                        label="Email"
                        fullWidth
                        margin="normal"
                        {...register('email', { required: true })}
                    />
                    <TextField
                        label="Password"
                        type="password"
                        fullWidth
                        margin="normal"
                        {...register('password', { required: true })}
                    />
                    <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
                        Register
                    </Button>
                </form>
                <Typography sx={{ mt: 2 }}>
                    Already have an account? <Link to="/login">Login</Link>
                </Typography>
            </Paper>
        </Container>
    );
}