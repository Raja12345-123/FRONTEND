import { useEffect, useState } from "react";
import { getItems, deleteItem, Item } from "../../Api";

interface Props {
  refresh: boolean;
}

const ItemList: React.FC<Props> = ({ refresh }) => {
  const [items, setItems] = useState<Item[]>([]);

  const fetchItems = async () => {
    const res = await getItems();
    setItems(res.data);
  };

  useEffect(() => {
    fetchItems();
  }, [refresh]);

  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-2">Items</h2>
      <ul className="space-y-2">
        {items.map((it) => (
          <li
            key={it.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <div>
              <span className="font-medium">{it.title}</span> -{" "}
              <span className="text-gray-600">{it.description}</span>
            </div>
            <button
              onClick={() => deleteItem(it.id!).then(fetchItems)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ItemList;
