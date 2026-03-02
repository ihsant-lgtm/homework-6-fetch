import { useEffect, useState } from 'react';
import type { Post, User } from './types';
import { UserList } from './components/UserList';
import { PostList } from './components/PostList';
import './App.css';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';
const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

export const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [isLoadingPosts, setIsLoadingPosts] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoadingUsers(true);
        setError(null);
        const response = await fetch(USERS_URL);
        if (!response.ok) {
          throw new Error('Не удалось загрузить пользователей');
        }
        const data: User[] = await response.json();
        setUsers(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Неизвестная ошибка');
      } finally {
        setIsLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

  const handleUserClick = async (userId: number) => {
    if (userId === selectedUserId) {
      return;
    }

    setSelectedUserId(userId);
    setIsLoadingPosts(true);
    setError(null);

    try {
      const response = await fetch(`${POSTS_URL}?userId=${userId}`);
      if (!response.ok) {
        throw new Error('Не удалось загрузить посты');
      }
      const data: Post[] = await response.json();
      setPosts(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Неизвестная ошибка');
      setPosts([]);
    } finally {
      setIsLoadingPosts(false);
    }
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1>Пользователи и их посты</h1>
      </header>

      {error && <div className="app__error">{error}</div>}

      <main className="app__content">
        <section className="app__users">
          <h2 className="section-title">Пользователи</h2>
          {isLoadingUsers && !users.length ? (
            <div className="app__loading">Загрузка пользователей...</div>
          ) : (
            <UserList
              users={users}
              selectedUserId={selectedUserId}
              onUserClick={handleUserClick}
            />
          )}
        </section>

        <section className="app__posts">
          <PostList
            posts={posts}
            isLoading={isLoadingPosts}
            hasSelectedUser={selectedUserId !== null}
          />
        </section>
      </main>
    </div>
  );
};
