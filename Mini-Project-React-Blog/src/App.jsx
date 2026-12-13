
import { useState } from "react";
import Header from "./components/Header";
import BlogCard from "./components/BlogCard";
import SearchBar from "./components/SearchBar";
import blogs from "./data/blogs.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Get all movie categories
  const categories = [
    "All",
    ...new Set(blogs.map((movie) => movie.category))
  ];

  // Search and filter movies
  const filteredMovies = blogs.filter((movie) => {
    const matchesSearch =
      movie.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || movie.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Header />

      <main className="container">
        <h2 className="section-title">Explore Movies 🎬</h2>

        {/* Search Bar */}
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        {/* Category Filter */}
        <select
          className="category-filter"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Genres" : item}
            </option>
          ))}
        </select>

        {/* Movie Cards */}
        <div className="blog-container">
          {filteredMovies.length > 0 ? (
            filteredMovies.map((movie) => (
              <BlogCard
                key={movie.id}
                title={movie.title}
                description={movie.description}
                category={movie.category}
                author={movie.author}
                rating={movie.rating}
                image={movie.image}
              />
            ))
          ) : (
            <p>No movies found.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
