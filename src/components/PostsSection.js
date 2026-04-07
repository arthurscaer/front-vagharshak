function PostCard({ post, onSelect }) {
  return (
    <div className="post-card">
      <button type="button" className="post-card__button" onClick={() => onSelect(post)}>
        <div className="post-card__media">
          <img
            className="post-card__image"
            src={post.img}
            srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
            alt={post.title}
            loading="lazy"
          />
        </div>
        <div className="post-card__content">
          <h3 className="post-card__tag">{post.tags}</h3>
          <h2 className="post-card__title">{post.title}</h2>
          <div className="post-card__meta">
            <p>{post.autor}</p>
            <span>{post.date}</span>
            <span>{post.views} views</span>
          </div>
          <h4 className="post-card__text">{post.text}</h4>
        </div>
      </button>
    </div>
  );
}

function PostsSection({ error, loading, onSelectPost, posts }) {
  function renderContent() {
    if (loading) {
      return <div className="posts-feedback">Loading posts...</div>;
    }

    if (error) {
      return <div className="posts-feedback posts-feedback--error">{error}</div>;
    }

    if (!posts.length) {
      return <div className="posts-feedback">No posts match your search.</div>;
    }

    return (
      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard key={`${post.title}-${post.img}`} post={post} onSelect={onSelectPost} />
        ))}
      </div>
    );
  }

  return (
    <section className="posts-section" aria-labelledby="posts-heading">
      {renderContent()}
    </section>
  );
}

export default PostsSection;
