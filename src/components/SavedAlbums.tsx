// src/components/SavedAlbums.tsx
import React from "react";

interface SavedAlbumsProps {
  albums: any[];
}

export const SavedAlbums: React.FC<SavedAlbumsProps> = ({ albums }) => {
  if (!albums || albums.length === 0) return <p>No saved albums available.</p>;

  return (
    <section id="saved-albums">
      <h2>Saved Albums</h2>
      <ul>
        {albums.map((item, index) => {
          const album = item.album;
          return (
            <li key={album.id ?? index}>
              {album.name} — {album.artists.map((a: any) => a.name).join(", ")}
              {album.images?.[0] && (
                <img
                  src={album.images[0].url}
                  alt="Album Art"
                  width={50}
                  style={{ marginLeft: "10px", verticalAlign: "middle" }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};
