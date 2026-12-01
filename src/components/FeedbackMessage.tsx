type FeedbackMessageProps = {
  message: string;
  type: "error" | "success" | "info";
};

export default function FeedbackMessage({
  message,
  type,
}: FeedbackMessageProps) {
  if (!message) return null;

  return (
    <p role={type === "error" ? "alert" : "status"} data-type={type}>
      {message}
    </p>
  );
}
