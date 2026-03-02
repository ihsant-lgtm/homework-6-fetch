import type { User } from '../types';
import { UserCard } from './UserCard';

interface UserListProps {
  users: User[];
  selectedUserId: number | null;
  onUserClick: (userId: number) => void;
}

export const UserList: React.FC<UserListProps> = ({
  users,
  selectedUserId,
  onUserClick,
}) => (
  <div className="users-grid">
    {users.map((user) => (
      <UserCard
        key={user.id}
        user={user}
        isSelected={user.id === selectedUserId}
        onClick={() => onUserClick(user.id)}
      />
    ))}
  </div>
);
