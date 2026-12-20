import { ImageResponse } from "next/og";

/* ========================================
   SOCIAL MEDIA PREVIEW IMAGE
======================================== */
export const alt = "Olivia Hunter | Developer Portfolio";

export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    width: "100%",
                    height: "100%",
                    padding: "56px 64px",
                    backgroundColor: "#0B1120",
                    color: "#F8FAFC",
                    borderBottom: "12px solid #2563EB",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 94,
                        height: 94,
                        borderRadius: 18,
                        backgroundColor: "#111827",
                        border: "2px solid #26354B",
                        color: "#38BDF8",
                        fontSize: 40,
                        fontWeight: 700,
                    }}
                >
                    OH
                </div>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <div
                        style={{
                            fontSize: 80,
                            fontWeight: 700,
                            letterSpacing: "-2px",
                        }}
                    >
                        Olivia Hunter
                    </div>

                    <div
                        style={{
                            marginTop: 12,
                            fontSize: 36,
                            color: "#38BDF8",
                        }}
                    >
                        Software Engineering Graduate Student
                    </div>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            marginTop: 36,
                            fontSize: 28,
                            color: "#94A3B8",
                            lineHeight: 1.6,
                        }}
                    >
                        <div>
                            Software Engineering · Full-Stack Development
                        </div>
                        <div>
                            Artificial Intelligence · Cybersecurity
                        </div>
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        paddingTop: 24,
                        borderTop: "2px solid #26354B",
                        fontSize: 24,
                        letterSpacing: "4px",
                        color: "#94A3B8",
                    }}
                >
                    DEVELOPER PORTFOLIO
                </div>
            </div>
        ),
        { ...size }
    );
}