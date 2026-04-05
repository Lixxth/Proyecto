import UserItems from "../moleculas/UserItems";

export default function UserList({ users,onRemove }) {
    return (
        <ul className="user-list">
        {users.map((u) => (
            <UserItems key={u} name={u} onRemove={onRemove} />
        ))}
        </ul>
    );
}