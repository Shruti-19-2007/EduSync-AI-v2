import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

await addDoc(collection(db, "homework"), {
  title,
  description,
  subject,
  dueDate,
});

const fileRef = ref(storage, `homework/${file.name}`);

await uploadBytes(fileRef, file);

const downloadURL = await getDownloadURL(fileRef);
