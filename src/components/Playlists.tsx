// src/components/Playlists.tsx
import React, { useState, useEffect } from "react";
import { fetchPlaylistTracks } from "../spotify";

interface PlaylistsProps {
  playlists: any[];
  token: string; // needed to fetch tracks
}

export const Playlists: React.FC<PlaylistsProps> = ({ playlists, token }) => {
  const [selectedPlaylist, setSelectedPlaylist] = useState<any | null>(null);
  const [tracks, setTracks] = useState<any[]>([]);

  useEffect(() => {
    async function loadTracks() {
      if (!selectedPlaylist) return;
      const playlistTracks = await fetchPlaylistTracks(token, selectedPlaylist.id);
      setTracks(playlistTracks);
    }
    loadTracks();
  }, [selectedPlaylist, token]);

  return (
    <section id="playlists">
      <h2>Your Playlists</h2>
      <ul>
        {playlists.map((pl) => (
          <li key={pl.id}>
            <button onClick={() => setSelectedPlaylist(pl)}>
              {pl.name} ({pl.tracks.total} tracks)
            </button>
          </li>
        ))}
      </ul>

      {selectedPlaylist && (
        <div>
          <h3>Tracks in {selectedPlaylist.name}</h3>
          <ul>
            {tracks.map((t, index) => (
              <li key={t.track?.id ?? index}>
                {t.track?.name} — {t.track?.artists.map((a: any) => a.name).join(", ")}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};
