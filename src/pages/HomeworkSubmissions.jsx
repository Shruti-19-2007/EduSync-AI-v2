await addDoc(collection(db, "submissions"), {
  studentName: userData.name,
  studentId: userData.studentId,
  class: userData.class,

  homeworkId,
  homeworkTitle: homework.title,

  fileUrl: downloadURL,

  status: "Submitted",

  submittedAt: new Date().toLocaleString(),
});

collection(db, "submissions");

<a href={submission.fileUrl}>View Submission</a>;
