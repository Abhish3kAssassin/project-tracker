import { USERS } from '../lib/constants';

export const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export const UserAvatar = ({ userId, size = 32 }: { userId: string; size?: number }) => {
  const user = USERS.find((item) => item.id === userId);
  if (!user) return null;

  return (
    <div
      className="avatar"
      style={{ width: size, height: size, backgroundColor: user.color }}
      title={user.name}
      aria-label={user.name}
    >
      {initials(user.name)}
    </div>
  );
};

export const PresenceStack = ({
  users,
  limit = 2,
}: {
  users: { id: string; name: string; color: string }[];
  limit?: number;
}) => {
  if (!users.length) return null;
  const visible = users.slice(0, limit);
  const overflow = users.length - visible.length;

  return (
    <div className="presence-stack">
      {visible.map((user) => (
        <div key={user.id} className="presence-bubble" style={{ backgroundColor: user.color }} title={user.name}>
          {initials(user.name)}
        </div>
      ))}
      {overflow > 0 ? <div className="presence-overflow">+{overflow}</div> : null}
    </div>
  );
};
