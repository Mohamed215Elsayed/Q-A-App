import { Row, Col } from "react-bootstrap";

import type { Person } from "../types/person";

interface DatesListProps {
  person: Person[];
}
function DatesList({ person }: DatesListProps) {
  return (
    <Row className="justify-content-center">
      <Col sm="8">
        <div className="rectangle p-2">
          <div className="mx-3 my-2">
            {person.length ? (
              person.map((item: Person) => (
                <div
                  key={item.id}
                  className="d-flex align-items-center justify-content-between my-2 border-bottom pb-2"
                >
                  <img alt={item.name} src={item.img} className="img-avatar" />
                  <div className="px-3 text-end">
                    <p className="fs-5 mb-1">{item.name}</p>
                    <p className="fs-6 text-muted">{item.date}</p>
                  </div>
                </div>
              ))
            ) : (
              <h2 className="p-5 text-center">لا توجد مواعيد حالياً</h2>
            )}
          </div>
        </div>
      </Col>
    </Row>
  );
}

export default DatesList;
