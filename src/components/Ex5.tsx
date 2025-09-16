import axios from "axios";
import { useEffect } from "react";

export default function Ex5() {
  const getStudentById = async (id: number) => {
    try {
      const res = await axios.get(`http://localhost:8080/student/${id}`);
      if (res.data) {
        console.log(res.data);
      } else {
        console.log("Khong tim thay ban ghi");
      }
    } catch (error) {
      console.log(error);
      
    }
  };
  useEffect(() => {
    getStudentById(2);
  }, []);

  return (
    <div>
      <h3>Day la thong tin chi tiet</h3>
    </div>
  );
}