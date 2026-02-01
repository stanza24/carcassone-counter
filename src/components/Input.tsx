import React, {CSSProperties} from "react";

type InputProps = {
    value: string;
    placeholder?: string;
    inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
    onChange: (value: string) => void;
    style?: CSSProperties;
}

const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.1)",
    background: "#ffffff",
    color: "#1a1a1a",
    outline: "none",
};

export const Input = ({ value, placeholder, inputMode, onChange, style }: InputProps) => {
    return (
        <input
            inputMode={inputMode}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{
                ...inputStyle,
                ...style,
            }}
        />
    )
}