import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';

export const Auth = () => {
    const { signIn, signUp } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/dashboard';

    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { error: authError } = isLogin
                ? await signIn({ email, password })
                : await signUp({ email, password });

            if (authError) throw authError;

            if (isLogin) {
                navigate(from, { replace: true });
            } else {
                alert('Registro exitoso! Por favor revisa tu email para confirmar.');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Section className="flex-center" style={{ minHeight: '80vh' }}>
            <div className="card max-w-md w-full p-8 border border-border rounded-lg bg-card">
                <h1 className="text-2xl font-bold mb-6 text-center">
                    {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
                </h1>

                {error && (
                    <div className="bg-destructive/10 text-destructive p-3 rounded mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full p-2 border rounded bg-background"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Contraseña</label>
                        <input
                            type="password"
                            required
                            className="w-full p-2 border rounded bg-background"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <Button type="submit" className="w-full" isLoading={loading}>
                        {isLogin ? 'Entrar' : 'Registrarse'}
                    </Button>
                </form>

                <div className="mt-4 text-center text-sm">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-primary hover:underline"
                    >
                        {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
                    </button>
                </div>
            </div>
        </Section>
    );
};
