import React, { useState, useRef } from "react";
import {
  Upload,
  FileSpreadsheet,
  Download,
  Loader2,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { useNavigate } from "react-router";
import {generate_zip} from '../api/apiRoutes.js'

export default function Home() {
  const [file, setFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingComplete, setProcessingComplete] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const fileInputRef = useRef(null);

  const navigate = useNavigate();

  const token = localStorage.getItem("authToken");
  if (!token) {
    navigate("/login");
  }

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const fileExtension = selectedFile.name.split(".").pop().toLowerCase();
      if (["csv", "xlsx", "xls"].includes(fileExtension)) {
        setFile(selectedFile);
        setError("");
        setProcessingComplete(false);
        setUploadProgress(0);
      } else {
        setError("Please upload a CSV or Excel file (.csv, .xlsx, .xls)");
        setFile(null);
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      const fileExtension = droppedFile.name.split(".").pop().toLowerCase();
      if (["csv", "xlsx", "xls"].includes(fileExtension)) {
        setFile(droppedFile);
        setError("");
        setProcessingComplete(false);
        setUploadProgress(0);
      } else {
        setError("Please upload a CSV or Excel file (.csv, .xlsx, .xls)");
      }
    }
  };

  const handleProcess = async () => {
    if (!file) return;

    setIsProcessing(true);
    setError("");
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Create FormData and upload to backend
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(generate_zip, {
        method: "POST",
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!response.ok) {
        throw new Error("Processing failed");
      }
      console.log(response);
      // Get the zip file as blob
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
      setProcessingComplete(true);
    } catch (err) {
      setError("Failed to process file. Please try again.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (downloadUrl) {
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = `processed_${file.name.split(".")[0]}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const resetUpload = () => {
    setFile(null);
    setUploadProgress(0);
    setIsProcessing(false);
    setProcessingComplete(false);
    setError("");
    setDownloadUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
     <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
  Dashboard
</h1>
          <p className="text-gray-600">
            Upload your CSV or Excel file for processing
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Upload Area */}
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`border-3 border-dashed rounded-xl p-12 text-center transition-all ${
              file
                ? "border-green-400 bg-green-50"
                : "border-gray-300 bg-gray-50 hover:border-indigo-400 hover:bg-indigo-50"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />

            {!file ? (
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-16 h-16 mx-auto mb-4 text-indigo-500" />
                <p className="text-xl font-semibold text-gray-700 mb-2">
                  Drag & Drop your file here
                </p>
                <p className="text-gray-500 mb-4">or click to browse</p>
                <p className="text-sm text-gray-400">
                  Supported formats: CSV, XLSX, XLS
                </p>
              </label>
            ) : (
              <div className="flex flex-col items-center">
                <FileSpreadsheet className="w-16 h-16 text-green-500 mb-4" />
                <p className="text-xl font-semibold text-gray-700 mb-2">
                  {file.name}
                </p>
                <p className="text-gray-500 mb-4">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
                <button
                  onClick={resetUpload}
                  className="text-sm text-indigo-600 hover:text-indigo-800 underline"
                >
                  Choose different file
                </button>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
              <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {/* Progress Bar */}
          {isProcessing && (
            <div className="mt-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Uploading & Processing...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300 ease-out rounded-full"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Success Message */}
          {processingComplete && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <p className="text-green-700 font-medium">
                Processing complete! Your file is ready to download.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex gap-4">
            {!processingComplete ? (
              <button
                onClick={handleProcess}
                disabled={!file || isProcessing}
                className={`flex-1 py-4 px-6 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 ${
                  !file || isProcessing
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg transform hover:-translate-y-0.5"
                }`}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    Process File
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleDownload}
                className="flex-1 py-4 px-6 rounded-xl font-semibold text-white bg-green-600 hover:bg-green-700 hover:shadow-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5" />
                Download ZIP
              </button>
            )}
          </div>

          {/* Reset Button (after completion) */}
          {processingComplete && (
            <button
              onClick={resetUpload}
              className="w-full mt-4 py-3 px-6 rounded-xl font-medium text-indigo-600 border-2 border-indigo-600 hover:bg-indigo-50 transition-all"
            >
              Upload Another File
            </button>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            How it works
          </h3>
          <ol className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="font-semibold text-indigo-600">1.</span>
              <span>
                <b>Upload Your A&K Statements –</b> Drag & drop or click to
                upload your CSV or Excel file containing Code, Statement,
                Category, and Proficiency Level.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold text-indigo-600">2.</span>
              <span>
                <b>Processing & Analysis –</b> The system validates your
                statements and creates a structured course outline.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold text-indigo-600">3.</span>
              <span>
                <b>Design & Assessment –</b> AI agents design course objectives,
                lesson plans, and assessments (Kirkpatrick evaluations, Gagné’s
                9 Events).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold text-indigo-600">4.</span>
              <span>
                {" "}
                <b>Generate Materials –</b> Slides, notes, and course summaries
                are automatically generated for you.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold text-indigo-600">4.</span>
              <span>
                {" "}
                <b>Download Package –</b> Receive a ready-to-use course package
                including DOCX, PPTX, and JSON files.
              </span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
