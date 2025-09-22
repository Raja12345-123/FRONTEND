import { useState } from "react";
import { addItem, Item } from "../../Api";

interface Props {
  refresh: () => void;
}

const AddItems: React.FC<Props> = ({ refresh }) => {
  const [form, setForm] = useState<Item>({ title: "", description: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addItem(form);
    setForm({ title: "", description: "" });
    refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-lg p-4 mb-4"
    >
      <h2 className="text-lg font-semibold mb-2">Add Item</h2>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="border p-2 rounded w-full mb-2"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Add
      </button>
    </form>
  );
};

export default AddItems;
