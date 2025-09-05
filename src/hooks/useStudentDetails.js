import { useState, useEffect, useCallback } from "react";
import api from "../services/api";

export const useStudentDetails = (studentId) => {
  const [student, setStudent] = useState(null);
  const [attendance, setAttendance] = useState(null);
  const [examResults, setExamResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStudentDetails = useCallback(async () => {
    try {
      const response = await api.get(`/students/${studentId}`);
      if (response.data.success) {
        return response.data.data.student;
      }
      console.error("Failed to fetch student details:", response.data.message);
    } catch (error) {
      console.error(
        "Error fetching student details:",
        error.response?.data?.message || error.message
      );
    }
    return null;
  }, [studentId]);

  const fetchAttendance = useCallback(async () => {
    try {
      const response = await api.get(`/students/${studentId}/attendance`);
      if (response.data.success) return response.data.data;
    } catch (error) {
      console.error(
        "Error fetching attendance:",
        error.response?.data?.message || error.message
      );
    }
    return null;
  }, [studentId]);

  const fetchExamResults = useCallback(async () => {
    try {
      const response = await api.get(`/students/${studentId}/grades`);
      if (response.data.success) return response.data.data.grades || [];
    } catch (error) {
      console.error(
        "Error fetching exam results:",
        error.response?.data?.message || error.message
      );
    }
    return [];
  }, [studentId]);

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      const [studentData, attendanceData, examData] = await Promise.all([
        fetchStudentDetails(),
        fetchAttendance(),
        fetchExamResults(),
      ]);
      setStudent(studentData);
      setAttendance(attendanceData);
      setExamResults(examData);
      setLoading(false);
    };
    if (studentId) loadAllData();
  }, [studentId, fetchStudentDetails, fetchAttendance, fetchExamResults]);

  return { student, attendance, examResults, loading, setStudent };
};
