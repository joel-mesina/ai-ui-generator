import Navbar from "./ui/Navbar";
import Sidebar from "./ui/Sidebar";
import Card from "./ui/Card";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Modal from "./ui/Modal";

export default function Renderer({ schema }: { schema: any[] }) {
  return (
    <div>
      {schema.map((comp, idx) => {
        switch (comp.type) {
          case "Navbar":
            return <Navbar key={idx} title={comp.props.title} />;
          case "Sidebar":
            return <Sidebar key={idx}>{comp.props.content}</Sidebar>;
          case "Card":
            return (
              <Card key={idx} title={comp.props.title}>
                {comp.props.content}
              </Card>
            );
          case "Button":
            return <Button key={idx} label={comp.props.label} />;
          case "Input":
            return <Input key={idx} placeholder={comp.props.placeholder} />;
          case "Modal":
            return (
              <Modal key={idx} title={comp.props.title}>
                {comp.props.content}
              </Modal>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
