import type { Post } from '../types';

interface PostListProps {
  posts: Post[];
  isLoading: boolean;
  hasSelectedUser: boolean;
}

export const PostList: React.FC<PostListProps> = ({
  posts,
  isLoading,
  hasSelectedUser,
}) => {
  if (!hasSelectedUser) {
    return <div className="posts-panel">Выберите пользователя, чтобы увидеть его посты.</div>;
  }

  if (isLoading) {
    return <div className="posts-panel">Загрузка постов...</div>;
  }

  if (!posts.length) {
    return <div className="posts-panel">У этого пользователя пока нет постов.</div>;
  }

  return (
    <div className="posts-panel">
      <h2 className="posts-panel__title">Посты пользователя</h2>
      <ul className="posts-list">
        {posts.map((post) => (
          <li key={post.id} className="posts-list__item">
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
};
