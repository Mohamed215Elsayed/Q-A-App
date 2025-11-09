import { Form, Row, Col, Button } from "react-bootstrap";
import type { Question } from "../types/Question";
import { useState, useEffect } from "react";

interface FormInputProps {
  onAdd: (item: Question) => void;
  onUpdate: (item: Question) => void;
  editItem: Question | null;
}

const FormInput: React.FC<FormInputProps> = ({ onAdd, onUpdate, editItem }) => {
  const [questionState, setQuestionState] = useState("");
  const [answerState, setAnswerState] = useState("");

  useEffect(() => {
    if (editItem) {
      setQuestionState(editItem.question);
      setAnswerState(editItem.answer);
    } else {
      setQuestionState("");
      setAnswerState("");
    }
  }, [editItem]);

  const handleSubmit = () => {
    if (!questionState.trim() || !answerState.trim()) {
      alert("من فضلك أكمل البيانات");
      return;
    }

    if (editItem) {
      onUpdate({
        ...editItem,
        question: questionState.trim(),
        answer: answerState.trim(),
      });
    } else {
      onAdd({
        id: Date.now(),
        question: questionState.trim(),
        answer: answerState.trim(),
      });
    }

    setQuestionState("");
    setAnswerState("");
  };

  return (
    <Row className="my-3">
      <Col sm="5">
        <Form.Control
          value={questionState}
          onChange={(e) => setQuestionState(e.target.value)}
          placeholder="أدخل السؤال"
        />
      </Col>
      <Col sm="5">
        <Form.Control
          value={answerState}
          onChange={(e) => setAnswerState(e.target.value)}
          placeholder="أدخل الإجابة"
        />
      </Col>
      <Col sm="2">
        <Button
          onClick={handleSubmit}
          className="w-100"
          variant={editItem ? "warning" : "primary"}
        >
          {editItem ? "تحديث ✏️" : "إضافة ➕"}
        </Button>
      </Col>
    </Row>
  );
};

export default FormInput;
