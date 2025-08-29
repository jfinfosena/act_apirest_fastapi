'use client';

import { useEffect, useState } from 'react';
import CategoryForm from '@/components/CategoryForm';

interface Category {
  id: number;
  name: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>(undefined);

  async function fetchCategories() {
    try {
      const res = await fetch('http://localhost:8000/api/v1/categories/');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      } else {
        console.error('Failed to fetch categories');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSave = async (category: any) => {
    const method = selectedCategory ? 'PUT' : 'POST';
    const url = selectedCategory
      ? `http://localhost:8000/api/v1/categories/${selectedCategory.id}`
      : 'http://localhost:8000/api/v1/categories/';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(category),
      });

      if (res.ok) {
        fetchCategories();
        setShowForm(false);
        setSelectedCategory(undefined);
      } else {
        console.error('Failed to save category');
      }
    } catch (error) {
      console.error('Error saving category:', error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/categories/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        fetchCategories();
      } else {
        console.error('Failed to delete category');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Categorias</h1>
        <button
          onClick={() => {
            setSelectedCategory(undefined);
            setShowForm(true);
          }}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Agregar Categoria
        </button>
      </div>

      {showForm && (
        <CategoryForm
          category={selectedCategory}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setSelectedCategory(undefined);
          }}
        />
      )}

      <div className="overflow-x-auto mt-6">
        <table className="min-w-full bg-white dark:bg-gray-800">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">ID</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Nombre</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{category.id}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{category.name}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700">
                  <button
                    onClick={() => {
                      setSelectedCategory(category);
                      setShowForm(true);
                    }}
                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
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