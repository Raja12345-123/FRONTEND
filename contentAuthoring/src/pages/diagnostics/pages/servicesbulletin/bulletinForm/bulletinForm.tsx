import { useState } from "react";
import { Bulletin } from "../types";
import { saveBulletin } from "../api";

interface FileUploadProps {
  label: string;
  name: string;
  file: File | null;
  onChange: (name: string, file: File | null) => void;
  maxSize?: string;
  downloadLink?: string;
}

function FileUpload({ label, name, file, onChange, maxSize = "15MB", downloadLink }: FileUploadProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    onChange(name, selectedFile);
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-red-600 mb-2 uppercase">
        {label}
      </label>
      <div className="flex items-center space-x-4">
        <div className="flex-1">
          <div className="text-xs text-gray-500 mb-1">Max Upload File Size is {maxSize}</div>
          <div className="relative">
            <input
              type="file"
              id={name}
              onChange={handleFileChange}
              className="hidden"
              accept=".pdf,.doc,.docx,.xls,.xlsx"
            />
            <label
              htmlFor={name}
              className="inline-flex items-center px-4 py-2 bg-gray-100 border border-gray-300 rounded cursor-pointer hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Choose File
            </label>
            <span className="ml-3 text-sm text-gray-600">
              {file ? file.name : 'No file chosen'}
            </span>
          </div>
        </div>
        {downloadLink && (
          <div>
            <a
              href={downloadLink}
              className="text-blue-600 hover:text-blue-800 text-sm underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Click Here To Download Template (.xls)
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BulletinForm() {
  const [form, setForm] = useState<Bulletin>({
    bulletinDate: "",
    bulletinNumber: "",
    type: "",
    documentHeading: "",
    segment: "",
    fuelType: "",
    emissionNorm: "",
    isActive: true,
  });

  const [files, setFiles] = useState<{ [key: string]: File | null }>({
    english: null,
    hindi: null,
    keyword: null,
    part: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleFileChange = (name: string, file: File | null) => {
    setFiles({ ...files, [name]: file });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, String(v)));
    Object.entries(files).forEach(([k, v]) => v && data.append(k, v));
    await saveBulletin(data);
    alert("Bulletin saved!");
  };

  return (
    <div className="bg-white border rounded-lg shadow-sm">
      {/* Header */}
      <div className="bg-red-600 text-white p-4 rounded-t-lg">
        <h2 className="text-lg font-semibold uppercase">ADD BULLETIN /MODIFY BULLETIN</h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 max-h-none">
        {/* Two Column Layout for Basic Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-red-600 mb-2 uppercase">
                Bulletin Date
              </label>
              <input
                type="date"
                name="bulletinDate"
                value={form.bulletinDate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-red-600 mb-2 uppercase">
                Bulletin Number
              </label>
              <input
                type="text"
                name="bulletinNumber"
                value={form.bulletinNumber}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter bulletin number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-red-600 mb-2 uppercase">
                Type
              </label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">-SELECT-</option>
                <option value="technical">Technical</option>
                <option value="service">Service</option>
                <option value="safety">Safety</option>
                <option value="recall">Recall</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-red-600 mb-2 uppercase">
                Segment
              </label>
              <select
                name="segment"
                value={form.segment}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">-SELECT-</option>
                <option value="passenger">Passenger</option>
                <option value="commercial">Commercial</option>
                <option value="construction">Construction</option>
                <option value="agriculture">Agriculture</option>
              </select>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-red-600 mb-2 uppercase">
                Document Heading
              </label>
              <textarea
                name="documentHeading"
                value={form.documentHeading}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter document heading"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-red-600 mb-2 uppercase">
                Fuel Type
              </label>
              <select
                name="fuelType"
                value={form.fuelType}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">None selected</option>
                <option value="petrol">Petrol</option>
                <option value="diesel">Diesel</option>
                <option value="cng">CNG</option>
                <option value="electric">Electric</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-red-600 mb-2 uppercase">
                Emission Norm
              </label>
              <select
                name="emissionNorm"
                value={form.emissionNorm}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">None selected</option>
                <option value="bs4">BS4</option>
                <option value="bs6">BS6</option>
                <option value="euro4">Euro 4</option>
                <option value="euro5">Euro 5</option>
                <option value="euro6">Euro 6</option>
              </select>
            </div>

            <div className="flex items-center mt-4">
              <input
                type="checkbox"
                id="isActive"
                name="isActive"
                checked={form.isActive}
                onChange={handleChange}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              />
              <label htmlFor="isActive" className="ml-2 text-sm font-medium text-gray-700 uppercase">
                IS ACTIVE
              </label>
            </div>
          </div>
        </div>

        {/* File Upload Section */}
        <div className="border-t pt-6">
          <div className="space-y-4">
            <FileUpload
              label="Upload File English"
              name="english"
              file={files.english}
              onChange={handleFileChange}
            />

            <FileUpload
              label="Upload File Hindi"
              name="hindi"
              file={files.hindi}
              onChange={handleFileChange}
            />

            <FileUpload
              label="Keyword Upload File"
              name="keyword"
              file={files.keyword}
              onChange={handleFileChange}
              downloadLink="/templates/keyword-template.xls"
            />

            <FileUpload
              label="Part Upload File"
              name="part"
              file={files.part}
              onChange={handleFileChange}
              downloadLink="/templates/part-template.xls"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center mt-8">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 uppercase"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
