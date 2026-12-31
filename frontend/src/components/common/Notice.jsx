import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";

export default function Notice({ children, variant = "error" }) {
  const Icon = variant === "success" ? FiCheckCircle : FiAlertCircle;
  return (
    <div className={`notice notice-${variant}`} role={variant === "error" ? "alert" : "status"}>
      <Icon aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
