import React from "react";
import UserCard from "./UserCard";
import { Row, Col } from "antd";

const users = [
    {
        name: "Иван",
        age: 25,
        city: "Москва",
        active: true,
        img: "https://i.pravatar.cc/300?img=1",
    },
    {
        name: "Ольга",
        age: 30,
        city: "Санкт-Петербург",
        active: false,
        img: "https://i.pravatar.cc/300?img=2",
    },
    {
        name: "Петр",
        age: 40,
        city: "Новосибирск",
    active: true,
    img: "https://i.pravatar.cc/300?img=3",
},
];

function UserList() {
    return (
        <Row gutter={[16, 16]} justify="center">
            {users.map((user, index) => (
                <Col key={index}>
                    <UserCard user={user} />
                </Col>
            ))}
        </Row>
    );
}

export default UserList;
