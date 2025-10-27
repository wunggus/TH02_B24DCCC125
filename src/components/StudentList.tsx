
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
}

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        setStudents(response.data);
      } catch (error) {
        console.error("Có lỗi khi lấy dữ liệu sinh viên", error);
      }
    };
    fetchStudents();
  }, []);

  return (
    <div>
      <h2>Danh Sách Sinh Viên</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <Link to={`/students/${student.id}`}>
              {student.name} - {student.email}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
