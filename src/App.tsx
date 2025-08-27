import React, { useEffect, useState } from "react";
import { redirectToAuthCodeFlow, getAccessToken } from "./auth";
import {
  fetchProfile,
  fetchRecentlyPlayed,
  fetchTopTracks,
  fetchTopArtists,
  fetchUserPlaylists,
  fetchSavedTracks,
  fetchSavedAlbums,
} from "./spotify";
import { Profile } from "./components/Profile";
import { TopTracks } from "./components/TopTracks";
import { TopArtists } from "./components/TopArtists";
import { Playlists } from "./components/Playlists";
import { SavedTracks } from "./components/SavedTracks";
import { SavedAlbums } from "./components/SavedAlbums";
import { AudioFeatures } from "./components/AudioFeatures";
import { GreenGarden } from "./components/GreenGarden";


const clientId = "your_client_id_here";

const App: React.FC = () => {
  const [profile, setProfile] = useState<any | null>(null);
  const [recentTracks, setRecentTracks] = useState<any[]>([]);
  const [topTracks, setTopTracks] = useState<any[]>([]);
  const [topArtists, setTopArtists] = useState<any[]>([]);
  const [playlists, setPlaylists] = useState<any[]>([]);
  const [savedTracks, setSavedTracks] = useState<any[]>([]);
  const [savedAlbums, setSavedAlbums] = useState<any[]>([]);
  const [code, setCode] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const authCode = params.get("code");
    if (authCode) setCode(authCode);
  }, []);

  useEffect(() => {
    async function loadData() {
      if (!code) return;
      const accessToken = await getAccessToken(clientId, code);
      setToken(accessToken);

      const profileData = await fetchProfile(accessToken);
      setProfile(profileData);

      const recent = await fetchRecentlyPlayed(accessToken, 10);
      setRecentTracks(recent);

      const recentTracks = await fetchRecentlyPlayed(accessToken, 50); // or more if desired
      setRecentTracks(recentTracks);

      const topT = await fetchTopTracks(accessToken, 10, "medium_term");
      setTopTracks(topT);

      const topA = await fetchTopArtists(accessToken, 10, "medium_term");
      setTopArtists(topA);

      const userPlaylists = await fetchUserPlaylists(accessToken, 20);
      setPlaylists(userPlaylists);

      const savedT = await fetchSavedTracks(accessToken, 20);
      setSavedTracks(savedT);

      const savedA = await fetchSavedAlbums(accessToken, 20);
      setSavedAlbums(savedA);
    }
    loadData();
  }, [code]);

  const handleLogin = () => {
    redirectToAuthCodeFlow(clientId);
  };

  return (
    <div>
      <h1>Display your Spotify profile data</h1>

      {!code ? (
        <button onClick={handleLogin}>Login with Spotify</button>
      ) : !profile ? (
        <p>Loading profile...</p>
      ) : (
        <>
          <Profile profile={profile} />
          {recentTracks.length > 0 && <GreenGarden recentTracks={recentTracks} />}
          <TopTracks tracks={topTracks} />
          <TopArtists artists={topArtists} />
          {token && <Playlists playlists={playlists} token={token} />}
          <SavedTracks tracks={savedTracks} />
          {token && savedTracks.length > 0 && (
            <AudioFeatures tracks={savedTracks.map(t => t.track)} token={token} />
          )}
          <SavedAlbums albums={savedAlbums} />
        </>
      )}
    </div>
  );
};

export default App;
