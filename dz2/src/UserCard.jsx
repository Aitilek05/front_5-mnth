import React from "react";
import { Card, Avatar, Tag } from "antd";

const { Meta } = Card;

function UserCard({ user }) {
    if (!user.active) return null;

    return (
        <Card style={{ width: 300, margin: "10px" }} cover={<img alt="user-img" src={user.img} />}>
            <Meta
                avatar={<Avatar>{user.name[0]}</Avatar>}
                title={user.name}
                description={
                    <>
                        <p>Возраст: {user.age}</p>
                        <p>Город: {user.city}</p>
                        <Tag color={user.active ? "green" : "red"}>
                            {user.active ? "Active" : "Inactive"}
                        </Tag>
                    </>
                }
            />
        </Card>
    );
}

export default UserCard;