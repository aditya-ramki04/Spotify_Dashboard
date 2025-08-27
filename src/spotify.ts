// spotify.ts
export async function fetchProfile(token: string): Promise<any> {
  const response = await fetch("https://api.spotify.com/v1/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return await response.json();
}


export async function fetchRecentlyPlayed(token: string, limit: number = 10): Promise<any[]> {
  const result = await fetch(`https://api.spotify.com/v1/me/player/recently-played?limit=${limit}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!result.ok) return [];
  const data = await result.json();
  return data.items; // array of recently played tracks
}

// src/spotify.ts
export async function fetchTopTracks(token: string, limit: number = 10, timeRange: string = "medium_term"): Promise<any[]> {
  const result = await fetch(
    `https://api.spotify.com/v1/me/top/tracks?limit=${limit}&time_range=${timeRange}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!result.ok) return [];
  const data = await result.json();
  return data.items; // array of top tracks
}

// src/spotify.ts
export async function fetchTopArtists(token: string, limit: number = 10, timeRange: string = "medium_term"): Promise<any[]> {
  const result = await fetch(
    `https://api.spotify.com/v1/me/top/artists?limit=${limit}&time_range=${timeRange}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!result.ok) return [];
  const data = await result.json();
  return data.items; // array of top artists
}

// src/spotify.ts

// Fetch user's playlists
export async function fetchUserPlaylists(token: string, limit: number = 20): Promise<any[]> {
  const result = await fetch(`https://api.spotify.com/v1/me/playlists?limit=${limit}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!result.ok) return [];
  const data = await result.json();
  return data.items; // array of playlists
}

// Fetch tracks from a specific playlist
export async function fetchPlaylistTracks(token: string, playlistId: string, limit: number = 20): Promise<any[]> {
  const result = await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/tracks?limit=${limit}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!result.ok) return [];
  const data = await result.json();
  return data.items; // array of track objects
}

// src/spotify.ts

// Fetch user's saved tracks (Liked Songs)
export async function fetchSavedTracks(token: string, limit: number = 20): Promise<any[]> {
  const result = await fetch(`https://api.spotify.com/v1/me/tracks?limit=${limit}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!result.ok) return [];
  const data = await result.json();
  return data.items; // array of saved tracks
}

// Fetch user's saved albums
export async function fetchSavedAlbums(token: string, limit: number = 20): Promise<any[]> {
  const result = await fetch(`https://api.spotify.com/v1/me/albums?limit=${limit}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!result.ok) return [];
  const data = await result.json();
  return data.items; // array of saved albums
}

// src/spotify.ts

// Fetch audio features for one or more tracks
export async function fetchAudioFeatures(token: string, trackIds: string[]): Promise<any[]> {
  if (trackIds.length === 0) return [];

  const idsParam = trackIds.join(",");
  const result = await fetch(`https://api.spotify.com/v1/audio-features?ids=${idsParam}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!result.ok) return [];
  const data = await result.json();
  console.log("Audio features API response:", data);
  return data.audio_features; // array of audio feature objects
}
