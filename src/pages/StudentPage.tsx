
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
  };
}

const StudentPage: React.FC = () => {
  const { id } = useParams();  
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        setStudent(response.data);
      } catch (error) {
        console.error("Có lỗi khi lấy dữ liệu sinh viên", error);
      }
    };
    if (id) {
      fetchStudent();
    }
  }, [id]);

  return (
    <div>
      {student ? (
        <div>
          <h2>{student.name}</h2>
          <p>Email: {student.email}</p>
        </div>
      ) : (
        <p>Đang tải dữ liệu sinh viên...</p>
      )}
    </div>
  );
};

export default StudentPage;
