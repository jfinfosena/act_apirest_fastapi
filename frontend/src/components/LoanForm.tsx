
'use client';

import { useState, useEffect } from 'react';

interface LoanFormProps {
  loan?: {
    id: number;
    loan_date: string;
    due_date: string;
    user_id?: number;
    item_id?: number;
  };
  onSave: (loan: any) => void;
  onCancel: () => void;
}

function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function LoanForm({ loan, onSave, onCancel }: LoanFormProps) {
  const [loanDate, setLoanDate] = useState(formatDate(loan?.loan_date));
  const [dueDate, setDueDate] = useState(formatDate(loan?.due_date));
  const [userId, setUserId] = useState(loan?.user_id || '');
  const [itemId, setItemId] = useState(loan?.item_id || '');
  const [users, setUsers] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    // Fetch users
    fetch('http://localhost:8000/api/v1/users/')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error('Error fetching users:', err));

    // Fetch items
    fetch('http://localhost:8000/api/v1/items/')
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error('Error fetching items:', err));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ 
      due_date: dueDate + 'T00:00:00',
      user_id: parseInt(userId as string),
      item_id: parseInt(itemId as string)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white dark:bg-gray-800 p-6 rounded-lg">
      <div>
        <label htmlFor="loanDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Fecha de Prestamo (Solo lectura)</label>
        <input
          type="date"
          id="loanDate"
          value={loanDate}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          readOnly
        />
      </div>
      <div>
        <label htmlFor="userId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Usuario</label>
        <select
          id="userId"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          required
        >
          <option value="">Seleccionar usuario</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.username} - {user.full_name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="itemId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Item</label>
        <select
          id="itemId"
          value={itemId}
          onChange={(e) => setItemId(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          required
        >
          <option value="">Seleccionar item</option>
          {items.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} - {item.description}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Fecha de Vencimiento</label>
        <input
          type="date"
          id="dueDate"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          required
        />
      </div>
      <div className="flex justify-end space-x-4">
        <button type="button" onClick={onCancel} className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
          Cancelar
        </button>
        <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Guardar
        </button>
      </div>
    </form>
  );
}
