import { Container, Row, Col, Form } from "react-bootstrap";
import "./App.css";
import FormInput from "./components_QA/FormInput";
import QaList from "./components_QA/QAList";
import { questions as initialQuestions } from "./components_QA/data";
import type { Question } from "./types/Question";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [data, setData] = useState<Question[]>(() => {
    const stored = localStorage.getItem("items");
    return stored ? JSON.parse(stored) : initialQuestions;
  });

  const [editItem, setEditItem] = useState<Question | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // مزامنة البيانات مع localStorage
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(data));
  }, [data]);

  // إضافة سؤال جديد
  const addItem = (newItem: Question) => {
    setData([...data, newItem]);
    toast.success("تمت الإضافة بنجاح ✅");
  };

  // تحديث سؤال
  const updateItem = (updated: Question) => {
    setData(data.map((item) => (item.id === updated.id ? updated : item)));
    setEditItem(null);
    toast.success("تم التحديث بنجاح ✏️");
  };

  // حذف سؤال واحد
  const deleteOneItem = (id: number) => {
    setData(data.filter((item) => item.id !== id));
    toast.info("تم حذف السؤال بنجاح ❌");
  };

  // حذف الكل
  const deleteAllItems = () => {
    setData([]);
    localStorage.removeItem("items");
    toast.warn("تم حذف جميع الأسئلة 🧹");
  };

  // تحديد عنصر للتعديل
  const onEdit = (item: Question) => setEditItem(item);

  // 🔹 البحث الذكي
  const filteredData = searchTerm.trim()
    ? data.filter(
        (item) =>
          item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : data;

  return (
    <div className="font color-body">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col sm="4">
            <div className="text-center fs-3 py-2">أسئلة وأجوبة شائعة</div>
          </Col>
          <Col sm="8">
            <FormInput onAdd={addItem} onUpdate={updateItem} editItem={editItem} />

            {/* 🔹 Search Field */}
            <Form.Control
              type="text"
              placeholder="ابحث في الأسئلة..."
              className="my-3"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* 🔹 عرض النتائج مع رسالة ذكية */}
            {filteredData.length > 0 ? (
              <QaList data={filteredData} deleteOneItem={deleteOneItem} onEdit={onEdit} />
            ) : (
              <div className="text-center fs-5 p-3 text-muted">
                {searchTerm ? "لا توجد نتائج مطابقة لبحثك 😴" : "لا توجد أسئلة حالياً"}
              </div>
            )}

            {data.length > 0 && (
              <button onClick={deleteAllItems} className="btn-color w-100 my-3">
                مسح الكل
              </button>
            )}
          </Col>
        </Row>
        <ToastContainer position="top-center" rtl theme="colored" />
      </Container>
    </div>
  );
}

export default App;
