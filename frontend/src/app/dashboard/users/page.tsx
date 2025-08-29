
'use client';

import { useEffect, useState } from 'react';
import UserForm from '@/components/UserForm';

interface User {
  id: number;
  username: string;
  email: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | undefined>(undefined);

  async function fetchUsers() {
    try {
      const res = await fetch('http://localhost:8000/api/v1/users/');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      } else {
        console.error('Failed to fetch users');
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSave = async (user: any) => {
    const method = selectedUser ? 'PUT' : 'POST';
    const url = selectedUser
      ? `http://localhost:8000/api/v1/users/${selectedUser.id}`
      : 'http://localhost:8000/api/v1/users/';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
      });

      if (res.ok || res.status === 204) {
        fetchUsers();
        setShowForm(false);
        setSelectedUser(undefined);
      } else {
        console.error('Failed to save user');
      }
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/users/${id}`, {
        method: 'DELETE',
      });

      if (res.ok || res.status === 204) {
        fetchUsers();
      } else {
        console.error('Failed to delete user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Usuarios</h1>
        <button
          onClick={() => {
            setSelectedUser(undefined);
            setShowForm(true);
          }}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Agregar Usuario
        </button>
      </div>

      {showForm && (
        <UserForm
          user={selectedUser}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setSelectedUser(undefined);
          }}
        />
      )}

      <div className="overflow-x-auto mt-6">
        <table className="min-w-full bg-white dark:bg-gray-800">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">ID</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Nombre de Usuario</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Email</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{user.id}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{user.username}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{user.email}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700">
                  <button
                    onClick={() => {
                      setSelectedUser(user);
                      setShowForm(true);
                    }}
                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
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
