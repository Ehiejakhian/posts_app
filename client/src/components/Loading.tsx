
import { LoaderCircle } from "lucide-react";

type LoadingProps = {
  text?: string;
  variant?: "inline" | "section" | "page";
};

function Loading({ text = "Loading...", variant = "section" }: LoadingProps) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className={`loading loading--${variant}`}
      role="status"
    >
      <LoaderCircle aria-hidden="true" className="loading__spinner" />
      <span className="loading__text">{text}</span>
    </div>
  );
}

export default Loading;