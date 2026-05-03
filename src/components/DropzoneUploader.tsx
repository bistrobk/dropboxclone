'use client';

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "@/lib/firebase";
import { v4 as uuid } from "uuid";

export default function DropzoneUploader() {
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setUploading(true);

    for (const file of acceptedFiles) {
      const fileRef = ref(storage, `uploads/${uuid()}-${file.name}`);
      await uploadBytes(fileRef, file);
      const url = await getDownloadURL(fileRef);

      console.log("Uploaded:", file.name);
      console.log("Download URL:", url);
    }

    setUploading(false);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div
      {...getRootProps()}
      className="p-8 border-2 border-dashed rounded-lg text-center cursor-pointer hover:bg-gray-50 transition"
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the files here...</p>
      ) : (
        <p>{uploading ? "Uploading..." : "Drag and drop files here, or click to select."}</p>
      )}
    </div>
  );
}