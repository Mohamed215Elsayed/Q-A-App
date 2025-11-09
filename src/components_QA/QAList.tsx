import { Row, Accordion, Button } from "react-bootstrap";
import type { Question } from "../types/Question";

interface QaListProps {
  data: Question[];
  deleteOneItem: (id: number) => void;
  onEdit: (item: Question) => void;
}

const QaList: React.FC<QaListProps> = ({ data, deleteOneItem, onEdit }) => {
  if (!data.length) return null; // سيتم التعامل مع الرسالة في App.tsx

  return (
    <Row>
      <Accordion defaultActiveKey="0">
        {data.map((item) => (
          <Accordion.Item key={item.id} eventKey={item.id.toString()}>
            <Accordion.Header>{item.question}</Accordion.Header>
            <Accordion.Body>
              <div className="px-3">{item.answer}</div>
              <div className="d-flex justify-content-end gap-2 mt-2">
                <Button
                  size="sm"
                  variant="warning"
                  onClick={() => onEdit(item)}
                >
                  تعديل
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => deleteOneItem(item.id)}
                >
                  حذف
                </Button>
              </div>
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </Row>
  );
};

export default QaList;
