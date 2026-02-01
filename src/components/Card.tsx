import React from "react";

export const Card = ({ children }: { children: React.ReactNode }) => {
    return (
        <div
            style={{
                borderRadius: 18,
                padding: 16,
                border: "1px solid rgba(0,0,0,0.08)",
                background: "#ffffff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
        >
            {children}
        </div>
    );
}