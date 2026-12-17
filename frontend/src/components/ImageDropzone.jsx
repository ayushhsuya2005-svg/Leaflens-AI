import React, { useCallback, useState } from 'react';
import { UploadCloud, X, Image as ImageIcon } from 'lucide-react';

export default function ImageDropzone({ file, setFile }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [preview, setPreview] = useState(null);
  const [fileInfo, setFileInfo] = useState(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type.startsWith('image/')) {
        handleFileSelection(droppedFile);
      }
    }
  }, []);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFileSelection(e.target.files[0]);
    }
  };

  const handleFileSelection = (selectedFile) => {
    setFile(selectedFile);
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);
    setFileInfo({
      name: selectedFile.name,
      size: (selectedFile.size / 1024).toFixed(1) + ' KB',
      type: selectedFile.type.split('/')[1].toUpperCase(),
    });
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setFile(null);
    setPreview(null);
    setFileInfo(null);
  };

  if (preview) {
    return (
      <div className="image-preview-container">
        <img src={preview} alt="Preview" className="image-preview" />
        <div className="image-overlay" />
        {fileInfo && (
          <div className="image-overlay-info">
            <ImageIcon size={12} style={{ display: 'inline', marginRight: '4px' }} />
            {fileInfo.name} &bull; {fileInfo.size} &bull; {fileInfo.type}
          </div>
        )}
        <button className="remove-btn" onClick={removeFile} title="Remove image" type="button">
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`dropzone ${isDragActive ? 'active' : ''}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => document.getElementById('fileInput').click()}
      role="button"
      aria-label="Upload image file"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && document.getElementById('fileInput').click()}
    >
      <input
        id="fileInput"
        type="file"
        accept="image/*"
        onChange={handleChange}
        style={{ display: 'none' }}
      />
      <div className="dropzone-icon-wrap">
        <UploadCloud className="drop-icon" />
      </div>
      <div className="drop-text-main">
        {isDragActive ? 'Drop it here!' : (<>Drag & drop or <span>browse files</span></>)}
      </div>
      <div className="drop-text-sub">
        {isDragActive ? 'Release to upload your image' : 'Supports all standard image formats'}
      </div>
      <div className="drop-formats">
        {['JPG', 'PNG', 'WEBP', 'GIF', 'BMP', 'TIFF'].map((fmt) => (
          <span key={fmt} className="format-tag">{fmt}</span>
        ))}
      </div>
    </div>
  );
}
