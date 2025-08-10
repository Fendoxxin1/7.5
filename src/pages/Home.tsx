import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";
import { deleteItem } from "../features/data/dataSlice";
import EditModal from "../components/EditModal";
import type { ItemType } from "../features/data/types";

const Home = () => {
  const items = useSelector((state: RootState) => state.data.items);
  const dispatch = useDispatch();

  const [editingItem, setEditingItem] = useState<ItemType | null>(null);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Users</h1>
      {items.length === 0 && <p>No users found</p>}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded shadow flex flex-col justify-between"
          >
            <span className="font-medium">{item.name}</span>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setEditingItem(item)}
                className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
              >
                Update
              </button>
              <button
                onClick={() => dispatch(deleteItem(item.id))}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingItem && (
        <EditModal item={editingItem} onClose={() => setEditingItem(null)} />
      )}
    </div>
  );
};

export default React.memo(Home);
