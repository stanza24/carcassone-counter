import React from "react";

export const PrimaryButton = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
    const { style, disabled, ...rest } = props;
    return (
        <button
            {...rest}
            disabled={disabled}
            style={{
                padding: "10px 14px",
                borderRadius: 12,
                border: "1px solid rgba(0,0,0,0.1)",
                background: disabled ? "rgba(0,0,0,0.05)" : "#3b82f6",
                color: disabled ? "rgba(0,0,0,0.4)" : "white",
                cursor: disabled ? "not-allowed" : "pointer",
                fontWeight: 650,
                ...style,
            }}
        />
    );
}