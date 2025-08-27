// src/components/TopTracks.tsx
import React from "react";

interface TopTracksProps {
  tracks: any[]; // Array of track objects
  title?: string; // Optional title
}

export const TopTracks: React.FC<TopTracksProps> = ({ tracks, title = "Top Tracks" }) => {
  if (!tracks || tracks.length === 0) return <p>No top tracks available.</p>;

  return (
    <section id="top-tracks">
      <h2>{title}</h2>
      <ul>
        {tracks.map((track, index) => (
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
        ))}
      </ul>
    </section>
  );
};
