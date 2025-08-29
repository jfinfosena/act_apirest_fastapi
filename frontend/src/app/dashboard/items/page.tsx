'use client';

import { useEffect, useState } from 'react';
import ItemForm from '@/components/ItemForm';

interface Item {
  id: number;
  name: string;
  description: string;
  quantity: number;
  category_id: number;
}

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Item | undefined>(undefined);

  async function fetchItems() {
    try {
      const res = await fetch('http://localhost:8000/api/v1/items/');
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      } else {
        console.error('Failed to fetch items');
      }
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSave = async (item: any) => {
    const method = selectedItem ? 'PUT' : 'POST';
    const url = selectedItem
      ? `http://localhost:8000/api/v1/items/${selectedItem.id}`
      : 'http://localhost:8000/api/v1/items/';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(item),
      });

      if (res.ok || res.status === 204) {
        fetchItems();
        setShowForm(false);
        setSelectedItem(undefined);
      } else {
        console.error('Failed to save item');
      }
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/items/${id}`, {
        method: 'DELETE',
      });

      if (res.ok || res.status === 204) {
        fetchItems();
      } else {
        console.error('Failed to delete item');
      }
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Items</h1>
        <button
          onClick={() => {
            setSelectedItem(undefined);
            setShowForm(true);
          }}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Agregar Item
        </button>
      </div>

      {showForm && (
        <ItemForm
          item={selectedItem}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setSelectedItem(undefined);
          }}
        />
      )}

      <div className="overflow-x-auto mt-6">
        <table className="min-w-full bg-white dark:bg-gray-800">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">ID</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Nombre</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Descripción</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Cantidad</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Categoria ID</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{item.id}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{item.name}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{item.description}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{item.quantity}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{item.category_id}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700">
                  <button
                    onClick={() => {
                      setSelectedItem(item);
                      setShowForm(true);
                    }}
                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}