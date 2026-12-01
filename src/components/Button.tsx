export default function Button({
    icon,
    label,
    ariaLabel,
    color,
    className,
    disabled,
    addedWidth,
    onClick,
}: {
    icon?: React.ReactNode;
    label?: string;
    ariaLabel?: string;
    color: "primary" | "blue" | "red";
    className: string;
    disabled?: boolean;
    addedWidth?: string;
    onClick: () => void;
}) {
    const buttonColor = () => {
        switch (color) {
            case "primary":
                return "bg-primary/50 light:bg-primary-light/50 hover:brightness-110 duration-300 border-white/10 light:border-white/15";
            case "blue":
                return "bg-blue border-blue-400/30 hover:brightness-110 duration-300";
            case "red":
                return "bg-red border-red-400/30 hover:brightness-110 duration-300";
        }
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            aria-label={ariaLabel}
            className={`${buttonColor()} ${className} disabled:opacity-50 disabled:cursor-not-allowed border relative rounded-lg shadow-[0px_6px_15px_0px_rgba(0,0,0,0.15)] light:shadow-[0px_6px_15px_0px_rgba(0,0,0,0.10)] select-none`}
            style={{ paddingRight: addedWidth, paddingLeft: addedWidth }}
        >
            {label ? (
                <div className="flex flex-row items-center justify-center gap-2 px-3 py-1">
                    {icon && icon}
                    {label && <p className={`${color === "primary" ? "text-white light:text-black" : "text-white"} text-sm leading-6 whitespace-nowrap`}>{label}</p>}
                </div>
            ) : (
                <>
                    <div className="flex p-1.5">{icon && icon}</div>
                </>
            )}
        </button>
    );
}
