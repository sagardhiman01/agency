import { useState } from "react";
import { apiUrl } from "../lib/api";

export default function FileUpload({ onUpload, label = "Upload Image" }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(apiUrl("/admin/upload"), {
        method: "POST",
        body: formData,
        // credentials: "include" might be needed if using cookies
        credentials: "include"
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      onUpload(data.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="file-upload-container">
      <label className="upload-button">
        {uploading ? "Uploading..." : label}
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          disabled={uploading}
          style={{ display: "none" }}
        />
      </label>
      {error && <p className="upload-error">{error}</p>}
      
      <style>{`
        .file-upload-container {
          margin-top: 8px;
        }
        .upload-button {
          display: inline-block;
          padding: 8px 16px;
          background: rgba(212, 175, 55, 0.15);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 6px;
          color: var(--gold);
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .upload-button:hover {
          background: var(--gold);
          color: var(--black);
        }
        .upload-error {
          color: #ff5555;
          font-size: 0.75rem;
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
}
