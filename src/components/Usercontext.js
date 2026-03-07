// src/context/Usercontext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [userlist, setUserlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch all products from the backend
    const fetchUsers = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/products');
            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }
            const data = await response.json();
            setUserlist(data);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Add a new product
    const Addusers = async (user) => {
        try {
            const response = await fetch('http://localhost:8080/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(user),
            });
            if (!response.ok) {
                throw new Error('Failed to add product');
            }
            const newUser = await response.json();
            setUserlist((prevList) => [...prevList, newUser]);
        } catch (err) {
            setError(err.message);
        }
    };

    // Delete a product by name
    const Deluser = async (name) => {
        try {
            const user = userlist.find(u => u.Name === name);
            if (!user) {
                throw new Error('Product not found');
            }
            const response = await fetch(`http://localhost:8080/api/products/${user.id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error('Failed to delete product');
            }
            setUserlist((prevList) => prevList.filter(u => u.id !== user.id));
        } catch (err) {
            setError(err.message);
        }
    };

    // Update a product
    const UpdateUser = async (updatedUser) => {
        try {
            const response = await fetch(`http://localhost:8080/api/products/${updatedUser.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedUser),
            });
            if (!response.ok) {
                throw new Error('Failed to update product');
            }
            const data = await response.json();
            setUserlist((prevList) => prevList.map(u => u.id === data.id ? data : u));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <UserContext.Provider value={{ userlist, Addusers, Deluser, UpdateUser, loading, error }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUserContext = () => {
    return useContext(UserContext);
};
