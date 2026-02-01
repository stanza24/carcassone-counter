import React from "react";

export const SecondaryButton = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
    const { style, ...rest } = props;
    return (
        <button
            {...rest}
            style={{
                padding: "10px 14px",
                borderRadius: 12,
                border: "1px solid rgba(0,0,0,0.1)",
                background: "rgba(0,0,0,0.04)",
                color: "#1a1a1a",
                cursor: "pointer",
                fontWeight: 650,
                ...style,
            }}
        />
    );
}