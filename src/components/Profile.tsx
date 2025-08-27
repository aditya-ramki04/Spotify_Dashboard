// src/components/Profile.tsx
import React from "react";

interface ProfileProps {
  profile: any; // You can type this more strictly if desired
}

export const Profile: React.FC<ProfileProps> = ({ profile }) => {
  if (!profile) return <p>Loading profile...</p>;

  return (
    <section id="profile">
      <h2>Logged in as {profile.display_name ?? "(no name)"}</h2>
      {profile.images?.[0] ? (
        <img src={profile.images[0].url} alt="Avatar" width={200} />
      ) : (
        <p>No profile image</p>
      )}
      <ul>
        <li>User ID: {profile.id ?? "(no id)"}</li>
        <li>Email: {profile.email ?? "(no email)"}</li>
        <li>
          Spotify URI: <a href={profile.external_urls?.spotify ?? "#"}>{profile.uri ?? "(no uri)"}</a>
        </li>
        <li>Followers: {profile.followers?.total ?? 0}</li>
        <li>Product: {profile.product ?? "unknown"}</li>
      </ul>
    </section>
  );
};
