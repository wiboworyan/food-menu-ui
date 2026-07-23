import { Button, Container, Paper, TextField, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../hooks/useAuth';
import type { LoginRequest } from '../types/auth';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { register, handleSubmit } = useForm<LoginRequest>();

    async function onSubmit(data: LoginRequest) {
        try {
            await login(data);
            navigate('/dashboard');
        } catch (error) {
            alert('Invalid email or password');
        }
 }

    return (
        <Container maxWidth="sm">
            <Paper sx={{ mt: 10, p: 4 }}>
                <Typography variant="h4" sx={{ mb: 3 }}> Login </Typography>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <TextField
                        label="Username"
                        fullWidth
                        margin="normal"
                        {...register('username', { required: true })}
                    />
                    <TextField
                        label="Password"
                        type="password"
                        fullWidth
                        margin="normal"
                        {...register('password', { required: true })}
                    />
                    <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
                        Login
                    </Button>
                </form>
                <Typography sx={{ mt: 2 }}>
                    Don't have an account? <Link to="/register">Register</Link>
                </Typography>
            </Paper>
        </Container>
    );
}