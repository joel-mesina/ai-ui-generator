export function generateCodeFromSchema(schema: any[]) {
  if (!schema || schema.length === 0) return "";

  const lines: string[] = [];

  schema.forEach((comp) => {
    switch (comp.type) {
      case "Navbar":
        lines.push(`<Navbar title="${comp.props.title}" />`);
        break;
      case "Card":
        lines.push(
          `<Card title="${comp.props.title}">
  ${comp.props.content || ""}
</Card>`
        );
        break;
      case "Button":
        lines.push(`<Button label="${comp.props.label}" />`);
        break;
      case "Input":
        lines.push(`<Input placeholder="${comp.props.placeholder}" />`);
        break;
      case "Modal":
        lines.push(
          `<Modal title="${comp.props.title}">
  ${comp.props.content || ""}
</Modal>`
        );
        break;
      default:
        break;
    }
  });

  return lines.join("\n\n");
}
