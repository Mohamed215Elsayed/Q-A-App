import { Row, Col } from "react-bootstrap";
import type { Person } from "../types/person";
interface DatesListProps {
  person: Person[];
}
const DatesCount = ({ person }: DatesListProps) => {
  return (
    <div>
      <Row className="justify-content-center my-2">
        <Col sm="8">لديك {person.length} مواعيد</Col>
      </Row>
    </div>
  );
};

export default DatesCount;
