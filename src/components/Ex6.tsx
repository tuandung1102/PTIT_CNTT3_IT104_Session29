import axios from "axios";
import { useEffect, useState } from "react";

interface Student {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
}

export default function Ex6() {
  const [student, setStudent] = useState({
    id: "",
    student_name: "",
    email: "",
    address: "",
    phone: "",
    status: true,
    created_at: "",
  });
  const [students, setStudents] = useState<Student[]>([]);

  const createStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/student", {
        ...student,
        id: Number(student.id),
        status: Boolean(student.status),
        created_at: student.created_at || new Date().toISOString(),
      });
      console.log(res.data);
      getAllStudent();
      setStudent({
        id: "",
        student_name: "",
        email: "",
        address: "",
        phone: "",
        status: true,
        created_at: "",
      });
    } catch (error) {
      console.log(error);
    }
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setStudent((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const getAllStudent = async () => {
    try {
      const res = await axios.get("http://localhost:8080/student");
      setStudents(res.data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllStudent();
  }, []);

  return (
    <div>
      <h3>Form thêm sinh viên</h3>
      <form onSubmit={createStudent}>
        <input
          type="text"
          name="id"
          placeholder="ID"
          value={student.id}
          onChange={handleChange}
          required
        /><br/>
        <input
          type="text"
          name="student_name"
          placeholder="Tên sinh viên"
          value={student.student_name}
          onChange={handleChange}
          required
        /><br/>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
          required
        /><br/>
        <input
          type="text"
          name="address"
          placeholder="Địa chỉ"
          value={student.address}
          onChange={handleChange}
          required
        /><br/>
        <input
          type="text"
          name="phone"
          placeholder="Số điện thoại"
          value={student.phone}
          onChange={handleChange}
          required
        /><br/>
        <label>
          Trạng thái:
          <input
            type="checkbox"
            name="status"
            checked={student.status}
            onChange={handleChange}
          /><br/>
        </label>
        <input
          type="datetime-local"
          name="created_at"
          placeholder="Ngày tạo"
          value={student.created_at}
          onChange={handleChange}
        /><br/>
        <button className="border" type="submit">
          Thêm sinh viên
        </button>
      </form>
    </div>
  );
}