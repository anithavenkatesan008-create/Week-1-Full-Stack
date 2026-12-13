
function BlogCard({ title, description, category, author, rating, image }) {
  return (
    <div className="blog-card">

      <img
        src={image}
        alt={title}
        className="movie-poster"
      />

      <div className="movie-details">
        <span className="category">{category}</span>

        <h2>{title}</h2>

        <p>{description}</p>

        <p className="rating">⭐ Rating: {rating}</p>

        <small>Director: {author}</small>
      </div>

    </div>
  );
}

export default BlogCard;
