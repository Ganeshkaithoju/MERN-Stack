import React from "react";
import useFetch from "./hooks/useFetch";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/photos?_limit=120";

export default function App() {
  const { data, loading, error } = useFetch(API_URL);

  if (loading) return <p className="status">Loading...</p>;
  if (error) return <p className="status">Error: {error.message}</p>;

  return (
    <main className="container">
      <h1>Photos</h1>
      <div className="grid">
        {data.map((photo) => (
          <figure className="card" key={photo.id}>
            <img src={photo.url} alt={photo.title} loading="lazy" />
            <figcaption title={photo.title}>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
