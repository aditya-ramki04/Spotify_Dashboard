// src/components/SavedTracks.tsx
import React from "react";

interface SavedTracksProps {
  tracks: any[];
}

export const SavedTracks: React.FC<SavedTracksProps> = ({ tracks }) => {
  if (!tracks || tracks.length === 0) return <p>No saved tracks available.</p>;

  return (
    <section id="saved-tracks">
      <h2>Saved Tracks (Liked Songs)</h2>
      <ul>
        {tracks.map((item, index) => {
          const track = item.track;
          return (
            <li key={track.id ?? index}>
              {track.name} — {track.artists.map((a: any) => a.name).join(", ")}
              {track.album?.images?.[0] && (
                <img
                  src={track.album.images[0].url}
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
