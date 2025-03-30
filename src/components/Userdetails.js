// src/components/Userdetails.js
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './Userdetails.css';

const Userdetails = () => {
    const location = useLocation();
    const uname = location.state ? location.state.uname : null;
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (uname) {
            const fetchUser = async () => {
                try {
                    const response = await fetch(`http://localhost:8080/api/products`);
                    if (!response.ok) {
                        throw new Error('Failed to fetch products');
                    }
                    const data = await response.json();
                    const foundUser = data.find(u => u.name === uname);
                    if (foundUser) {
                        setUser(foundUser);
                    } else {
                        setError('Product not found');
                    }
                    setLoading(false);
                } catch (err) {
                    setError(err.message);
                    setLoading(false);
                }
            };
            fetchUser();
        } else {
            setError('Product not specified');
            setLoading(false);
        }
    }, [uname]);

    if (loading) {
        return <div className="loading">Loading product details...</div>;
    }

    if (error) {
        return <h1 align="center" className="error">{error}</h1>;
    }

    return (
        <div className="userdetails-container">
            <table className="details">
                <tbody>
                    <tr align="center">
                        <td colSpan="2">
                            <center>
                            <img src={user.photo} alt={user.name} className="detail-img" />
                            </center>
                        </td>
                    </tr>
                    <tr>
                        <th align="right">Name:</th>
                        <td align="left">{user.name}</td>
                    </tr>
                    <tr>
                        <th align="right">Price:</th>
                        <td align="left">₹{user.price}</td>
                    </tr>
                    <tr>
                        <th align="right">Quantity:</th>
                        <td align="left">{user.quantity}ltr</td>
                    </tr>
                    <tr>
                        <th align="right">Description:</th>
                        <td align="left"><p>{user.description}</p></td>
                    </tr>
                    <tr>
                        <th align="right">Ingredients:</th> 
                        <td align="left"><p>{user.ingredients}</p></td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default Userdetails;
