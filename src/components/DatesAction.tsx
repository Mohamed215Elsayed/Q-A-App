import { Row, Col } from "react-bootstrap";
function DatesAction({
  onDeleteAll,
  onViewData,
}: { onDeleteAll: () => void } & {
  onViewData: () => void;
}) {
  return (
    <div>
      <Row className="justify-content-center my-2 ">
        <Col sm="8" className="d-flex justify-content-between">
          <button onClick={onDeleteAll} className="btn-style p-2">
            مسح الكل
          </button>
          <button onClick={onViewData} className="btn-style p-2">
            عرض البيانات
          </button>
        </Col>
      </Row>
    </div>
  );
}

export default DatesAction;
