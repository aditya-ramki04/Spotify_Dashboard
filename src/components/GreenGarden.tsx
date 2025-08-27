import React from "react";

interface GreenGardenProps {
  recentTracks: { played_at: string }[]; // only need played_at timestamp
}

export const GreenGarden: React.FC<GreenGardenProps> = ({ recentTracks }) => {
  // Count tracks per day
  const countsByDay: Record<string, number> = {};
  recentTracks.forEach((t) => {
    const day = new Date(t.played_at).toISOString().slice(0, 10); // YYYY-MM-DD
    countsByDay[day] = (countsByDay[day] || 0) + 1;
  });

  // Get last 90 days
  const today = new Date();
  const days: string[] = [];
  for (let i = 89; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }

  // Find max count for color intensity
  const maxCount = Math.max(...Object.values(countsByDay), 1);

  return (
    <section>
      <h2>Spotify Green Garden (Last 90 Days)</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(13, 20px)", gap: "3px" }}>
        {days.map((day) => {
          const count = countsByDay[day] || 0;
          const intensity = Math.min(255, Math.floor((count / maxCount) * 200) + 55); // 55–255
          return (
            <div
              key={day}
              title={`${day}: ${count} track${count !== 1 ? "s" : ""}`}
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: `rgb(0, ${intensity}, 0)`,
                borderRadius: "3px",
              }}
            />
          );
        })}
      </div>
    </section>
  );
};
