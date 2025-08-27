// src/components/RecentlyPlayed.tsx
import React from "react";

interface RecentlyPlayedProps {
  tracks: any[]; // You can type more strictly if desired
}

export const RecentlyPlayed: React.FC<RecentlyPlayedProps> = ({ tracks }) => {
  if (!tracks || tracks.length === 0) return <p>No recently played tracks.</p>;

  return (
    <section id="recently-played">
      <h2>Recently Played Tracks</h2>
      <ul>
        {tracks.map((item, index) => {
          const track = item.track;
          return (
            <li key={index}>
              {track.name} — {track.artists.map((a: any) => a.name).join(", ")}{" "}
              ({new Date(item.played_at).toLocaleString()})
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
