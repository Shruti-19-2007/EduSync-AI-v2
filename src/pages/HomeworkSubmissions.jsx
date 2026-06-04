await addDoc(collection(db, "submissions"), {
  studentName: "Rahul Sharma",
  homeworkId: hw.id,
  fileUrl: downloadURL,
  submittedAt: new Date().toLocaleString(),
});

await addDoc(collection(db, "submissions"), {
  studentName: "Rahul Sharma",
  homeworkId: hw.id,
  fileUrl: downloadURL,
  submittedAt: new Date().toLocaleString(),
});

collection(db, "submissions");

<a href={submission.fileUrl}>View Submission</a>;
