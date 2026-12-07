export function isFilled(value: string | null | undefined): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    !value.includes("TODO(")
  );
}
