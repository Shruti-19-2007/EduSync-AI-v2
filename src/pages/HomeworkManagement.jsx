import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function HomeworkManagement() {
  return <div>Homework Management</div>;
}

const fileRef = ref(storage, `homework/${file.name}`);

await uploadBytes(fileRef, file);

const downloadURL = await getDownloadURL(fileRef);
