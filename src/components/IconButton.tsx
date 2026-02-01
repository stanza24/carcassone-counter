import React, {ReactNode} from "react";

type IconButtonProps = {
    title?: string;
    children: ReactNode;
    onClick: () => void;
}

const iconButtonStyle: React.CSSProperties = {
    width: 36,
    height: 36,
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.1)",
    background: "rgba(0,0,0,0.04)",
    color: "#1a1a1a",
    cursor: "pointer",
};

export const IconButton = ({ children, title, onClick }: IconButtonProps) => {
    return (<button
        type="button"
        onClick={onClick}
        title={title}
        style={iconButtonStyle}
    >
        {children}
    </button>)
}