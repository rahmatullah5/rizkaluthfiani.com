/** @format */

import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const dynamic = "force-static";

/** Link preview image for LinkedIn, WhatsApp, Slack and X. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#eef0f3",
          color: "#141a22",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#6b7482" }}>
          rizkaluthfiani.com
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 84, letterSpacing: -3 }}>
            {profile.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 44,
              color: "#2446e0",
              marginTop: 16,
            }}
          >
            Product Owner · Project Manager
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#3d4652" }}>
          {profile.location}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
