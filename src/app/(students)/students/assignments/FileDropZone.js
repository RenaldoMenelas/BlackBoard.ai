import React, { useState } from "react";
import { FileUploader } from "react-drag-drop-files";

const fileTypes = ["JPG", "PNG", "GIF","PDF"];

const FileDropZone = ({ FileUpload }) => {
    const [file, setFile] = useState(null);
console.log(file)
    const handleChange = (file) => {
        setFile(file);
        FileUpload(file)
    }
    console.log(file)

    return (
        <>
            <FileUploader
                  classes="my-dropzone"

                handleChange={handleChange} name="file" types={fileTypes} />
            {file && <p>Uploaded file: {file.name}</p>}
 <style jsx>{`
  .my-dropzone {
    width: 300px;
    height: 260px;
    border: 2px dashed teal;
    border-radius: 8px;
    background-color: #f0f8f0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: black;
  }
`}</style>
        </>
    )
}

export default FileDropZone

