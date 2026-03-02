import type { User } from '../types';

interface UserCardProps {
  user: User;
  isSelected: boolean;
  onClick: () => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, isSelected, onClick }) => (
  <button
    type="button"
    className={`user-card${isSelected ? ' user-card--selected' : ''}`}
    onClick={onClick}
  >
    <h3 className="user-card__name">{user.name}</h3>
    <p className="user-card__email">{user.email}</p>
    <p className="user-card__company">{user.company.name}</p>
  </button>
);
