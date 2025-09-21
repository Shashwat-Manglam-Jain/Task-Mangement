import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Container, Button, Form, Card,  } from 'react-bootstrap';

const AuthForm = ({ onLogin, onRegister }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if (!username || !password) {
            alert('Please enter both username and password');
            return;
        }
        onLogin(username, password);
        setUsername('');
        setPassword('');
    };

    const handleRegister = () => {
        if (!username || !password) {
            alert('Please enter both username and password');
            return;
        }
        onRegister(username, password);
        setUsername('');
        setPassword('');
    };

    return (
        <Container className="mt-5">
            <h1 className="mb-4 text-center header-title">Task Management System</h1>
            <Card className="p-4 task-card" style={{ maxWidth: '400px', margin: 'auto' }}>
                <h2 className="mb-4 text-center">Login</h2>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Control
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="py-2"
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Control
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="py-2"
                        />
                    </Form.Group>
                    <Button variant="primary" className="w-100 mb-2 py-2" onClick={handleLogin}>
                        <i className="bi bi-box-arrow-in-right me-2"></i>Login
                    </Button>
                    <Button variant="success" className="w-100 py-2" onClick={handleRegister}>
                        <i className="bi bi-person-plus me-2"></i>Register
                    </Button>
                </Form>
            </Card>
        </Container>
    );
};
export default AuthForm