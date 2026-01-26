interface LoadingProps {
  message?: string;
}

export default function Loading({ message = "Loading..." }: LoadingProps) {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color-bg-primary)" }}>
      <div className="text-center">
        <div
          className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 mb-4"
          style={{ borderColor: "var(--color-accent-purple)" }}
        ></div>
        <p className="font-nunito" style={{ color: "var(--color-text-secondary)" }}>{message}</p>
      </div>
    </div>
  );
}
