import axios from "axios"
import { useEffect } from "react";

export default function Ex4() {
    const getAllStudent= async ()=>{
        try {
            const res = await axios.get("http://localhost:8080/student")
            console.log(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(()=>{
        getAllStudent();
    },[])

  return (
    <div>
      <h3>Day la danh sach sinh vien</h3>
    </div>
  )
}