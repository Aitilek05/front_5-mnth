import React, { useState, useMemo, useCallback } from "react";

const initialUsers = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
];

function FilteredList() {
    const [users, setUsers] = useState(initialUsers);
    const [filter, setFilter] = useState("");

    const filteredUsers = useMemo(() => {
        console.log("Filtering users...");
        return users.filter(user =>
            user.name.toLowerCase().includes(filter.toLowerCase())
        );
    }, [users, filter]);

    const addUser = useCallback(() => {
        const newUser = {
            id: Date.now(),
            name: "NewUser" + Math.floor(Math.random() * 100)
        };
        setUsers(prev => [...prev, newUser]);
    }, []);

    return (
        <div>
            <h2>Filtered Users</h2>
            <input
                type="text"
                placeholder="Фильтр по имени"
                value={filter}
                onChange={e => setFilter(e.target.value)}
            />
            <button onClick={addUser}>Добавить пользователя</button>
            <ul>
                {filteredUsers.map(user => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </div>
    );
}

export default FilteredList;