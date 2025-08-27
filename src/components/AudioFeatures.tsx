// src/components/AudioFeatures.tsx
import React, { useEffect, useState } from "react";
import { fetchAudioFeatures } from "../spotify";

interface AudioFeaturesProps {
  tracks: { id?: string; name?: string }[]; // Array of track objects
  token: string;
}

export const AudioFeatures: React.FC<AudioFeaturesProps> = ({ tracks, token }) => {
  const [features, setFeatures] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatures() {
      if (!tracks || tracks.length === 0 || !token) return;

      console.log("Tracks passed to AudioFeatures:", tracks);

      // Extract valid track IDs
      const trackIds: string[] = tracks
        .map(t => t.id)
        .filter((id): id is string => id !== undefined);

      if (trackIds.length === 0) return;

      setLoading(true);
      try {
        const data = await fetchAudioFeatures(token, trackIds);
        setFeatures(data);
      } catch (err) {
        console.error("Error fetching audio features:", err);
      } finally {
        setLoading(false);
      }
    }

    loadFeatures();
  }, [tracks, token]);

  if (loading) return <p>Loading audio features...</p>;
  if (!features || features.length === 0) return <p>No audio features available.</p>;

  return (
    <section id="audio-features">
      <h2>Track Audio Features</h2>
      <ul>
        {features.map((f, index) => {
          if (!f) return null; // skip null items
          return (
            <li key={f.id ?? index}>
              <strong>{tracks[index]?.name ?? "Unknown Track"}</strong> —
              Danceability: {f.danceability}, Energy: {f.energy}, Tempo: {f.tempo}, Valence: {f.valence}
            </li>
          );
        })}
      </ul>
    </section>
  );
};
