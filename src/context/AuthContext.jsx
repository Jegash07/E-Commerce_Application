import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import API from '../api/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const [loading, setLoading] = useState(true);
    const [cartCount, setCartCount] = useState(0);

    const updateCartCount = async () => {
        const storedToken = localStorage.getItem('token');
        if (!storedToken) {
            setCartCount(0);
            return;
        }
        try {
            const res = await API.get('/cart');
            setCartCount(res.data.length || 0);
        } catch (err) {
            console.error('Failed to fetch cart count', err);
        }
    };

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            // Optional: verify token with backend
            const storedUser = localStorage.getItem('user');
            if (storedUser) setUser(JSON.parse(storedUser));
            updateCartCount();
        } else {
            setCartCount(0);
        }
        setLoading(false);
    }, [token]);

    const login = (userData, userToken) => {
        setUser(userData);
        setToken(userToken);
        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData));
        axios.defaults.headers.common['Authorization'] = `Bearer ${userToken}`;
        updateCartCount();
    };

    const logout = () => {
        setUser(null);
        setToken('');
        setCartCount(0);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, logout, cartCount, updateCartCount }}>
            {children}
        </AuthContext.Provider>
    );
};
