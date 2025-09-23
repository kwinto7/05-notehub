interface Props {
  message: string;
}
export function ErrorBox({ message }: Props) {
  return <div style={{ padding: 12, color: "crimson" }}>{message}</div>;
}