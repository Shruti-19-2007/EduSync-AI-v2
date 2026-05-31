await addDoc(collection(db, "attendance"), {
  studentName: student.name,
  status: student.status,
  date: new Date().toLocaleDateString(),
});
