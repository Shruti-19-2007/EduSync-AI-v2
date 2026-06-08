await addDoc(collection(db, "submissions"), {
  studentName: "Rahul Sharma",

  homeworkTitle: homeworks.find((hw) => hw.id === homeworkId)?.title,

  homeworkId,

  fileUrl: downloadURL,

  status: "Submitted",

  submittedAt: new Date().toLocaleString(),
});

collection(db, "submissions");

<a href={submission.fileUrl}>View Submission</a>;
