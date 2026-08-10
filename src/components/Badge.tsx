interface BadgeProps {
  text: string;
  variant?: "success" | "warning" | "error";
}

function Badge({ text, variant }: BadgeProps) {
  return <div className={`badge badge-${variant}`}>{text}</div>;
}

export default Badge;
