
import React from "react";
import "antd/dist/reset.css";
import UserList from "./UserList";

function App() {
    return (
        <div style={{ padding: "20px" }}>
            <h1>Список пользователей</h1>
            <UserList />
        </div>
    );
}

export default App;