import React, { useState, useEffect } from "react";
import "./Curd.css";

export const Curd = () => {

    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [editIndex, setEditIndex] = useState(null);

    // Load data from localStorage
    useEffect(() => {
        const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
        setUsers(savedUsers);
    }, []);

    // Save data to localStorage whenever users change
    useEffect(() => {
        localStorage.setItem("users", JSON.stringify(users));
    }, [users]);

    // Add User
    const handleAdd = () => {
        if (name === "" || email === "") {
            alert("Please fill all fields");
            return;
        }

        setUsers([...users, { name, email }]);
        setName("");
        setEmail("");
    };

    // Edit User
    const handleEdit = (index) => {
        setName(users[index].name);
        setEmail(users[index].email);
        setEditIndex(index);
    };

    // Update User
    const handleUpdate = () => {
        const updatedUsers = [...users];
        updatedUsers[editIndex] = { name, email };

        setUsers(updatedUsers);
        setName("");
        setEmail("");
        setEditIndex(null);
    };

    // Delete User
    const handleDelete = (index) => {
        const filteredUsers = users.filter((_, i) => i !== index);
        setUsers(filteredUsers);
    };

    return (
        <div className="container">
            <h1>📦 LocalStorage CRUD</h1>

            <div className="form">
                <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {editIndex === null ? (
                    <button onClick={handleAdd}>Add</button>
                ) : (
                    <button onClick={handleUpdate}>Update</button>
                )}
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user, index) => (
                        <tr key={index}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <button onClick={() => handleEdit(index)}>Edit</button>
                                <button onClick={() => handleDelete(index)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};