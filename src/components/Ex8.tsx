import {
  DeleteOutlined,
  EditOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import { Button, Modal } from "antd";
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

export default function Ex8() {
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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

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
      setIsModalOpen(false);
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

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const showDeleteModal = (student: Student) => {
    setStudentToDelete(student);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteCancel = () => {
    setIsDeleteModalOpen(false);
    setStudentToDelete(null);
  };

  const handleDeleteStudent = async () => {
    if (!studentToDelete) return;
    try {
      await axios.delete(`http://localhost:8080/student/${studentToDelete.id}`);
      setIsDeleteModalOpen(false);
      setStudentToDelete(null);
      getAllStudent();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <header className="bg-[#435d7d] flex justify-between items-center p-3 h-[80px]">
        <h1 className="text-white text-4xl font-bold">Quan ly sinh vien</h1>
        <Button type="primary" onClick={showModal}>
          <PlusCircleOutlined /> Them moi sinh vien
        </Button>
        <Modal
          title="Form them sinh vien"
          open={isModalOpen}
          onCancel={handleCancel}
          footer={null}
        >
          <form onSubmit={createStudent}>
            <input
              type="text"
              name="id"
              placeholder="ID"
              value={student.id}
              onChange={handleChange}
              required
            />
            <br />
            <input
              type="text"
              name="student_name"
              placeholder="Tên sinh viên"
              value={student.student_name}
              onChange={handleChange}
              required
            />
            <br />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={student.email}
              onChange={handleChange}
              required
            />
            <br />
            <input
              type="text"
              name="address"
              placeholder="Địa chỉ"
              value={student.address}
              onChange={handleChange}
              required
            />
            <br />
            <input
              type="text"
              name="phone"
              placeholder="Số điện thoại"
              value={student.phone}
              onChange={handleChange}
              required
            />
            <br />
            <label>
              Trạng thái:
              <input
                type="checkbox"
                name="status"
                checked={student.status}
                onChange={handleChange}
              />
              <br />
            </label>
            <input
              type="datetime-local"
              name="created_at"
              placeholder="Ngày tạo"
              value={student.created_at}
              onChange={handleChange}
            />
            <br />
            <button className="border" type="submit">
              Thêm sinh viên
            </button>
          </form>
        </Modal>
        <Modal
          title="Xác nhận xóa"
          open={isDeleteModalOpen}
          onOk={handleDeleteStudent}
          onCancel={handleDeleteCancel}
          okText="Xóa"
          cancelText="Hủy"
        >
          <p>
            Bạn có chắc chắn muốn xóa sinh viên{" "}
            <b>{studentToDelete?.student_name}</b>?
          </p>
        </Modal>
      </header>
      <main className="flex justify-center p-3">
        <table className="table-auto w-[90%] ">
          <thead>
            <tr className="font-medium align-middle border-t-1 h-[60px] border-[#9d9d9d]">
              <th>Ten sinh vien</th>
              <th>Email</th>
              <th>Dia chi</th>
              <th>So dien thoai</th>
              <th>Lua chon</th>
            </tr>
          </thead>
          <tbody>
            {students.map((sv) => (
              <tr
                key={sv.id}
                className="font-normal text-center border-t-1 border-[#9d9d9d] h-[50px] align-middle"
              >
                <td>{sv.student_name}</td>
                <td>{sv.email}</td>
                <td>{sv.address}</td>
                <td>{sv.phone}</td>
                <td>
                  <button className="text-[#ffcf40]">
                    <EditOutlined />
                  </button>
                  <button
                    className="text-[#f5554a]"
                    onClick={() => showDeleteModal(sv)}
                  >
                    <DeleteOutlined />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}