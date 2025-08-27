// src/components/TopArtists.tsx
import React from "react";

interface TopArtistsProps {
  artists: any[]; // array of artist objects
  title?: string; // optional title
}

export const TopArtists: React.FC<TopArtistsProps> = ({ artists, title = "Top Artists" }) => {
  if (!artists || artists.length === 0) return <p>No top artists available.</p>;

  return (
    <section id="top-artists">
      <h2>{title}</h2>
      <ul>
        {artists.map((artist, index) => (
          <li key={artist.id ?? index}>
            {artist.name} — Followers: {artist.followers?.total ?? 0}
            {artist.images?.[0] && (
              <img
                src={artist.images[0].url}
                alt="Artist"
                width={50}
                style={{ marginLeft: "10px", verticalAlign: "middle" }}
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};
