import { ImageResponse } from "next/og";

/* ========================================
   APPLE TOUCH ICON
======================================== */
export const size = {
    width: 180,
    height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#0B1120",
                    color: "#38BDF8",
                    fontSize: 70,
                    fontWeight: 700,
                }}
            >
                OH
            </div>
        ),
        { ...size }
    );
}