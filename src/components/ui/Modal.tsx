export default function Modal({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="ui-modal">
      <h4>{title}</h4>
      <div>{children}</div>
    </div>
  );
}
