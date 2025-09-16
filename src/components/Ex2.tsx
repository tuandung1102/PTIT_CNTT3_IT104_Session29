import axios from "axios";
import { useEffect } from "react";



export default function Ex2() {
  const handleGetData = async () => {
    try {
      const res = await axios.get("http://localhost:8080/product");
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleGetData();
  }, []);
  return (
    <div>
      <h3>Day la danh sach san pham</h3>
    </div>
  );
}