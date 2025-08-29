
'use client';

import { useEffect, useState } from 'react';
import LoanForm from '@/components/LoanForm';

interface Loan {
  id: number;
  loan_date: string;
  due_date: string;
}

function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function LoansPage() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState<Loan | undefined>(undefined);

  async function fetchLoans() {
    try {
      const res = await fetch('http://localhost:8000/api/v1/loans/');
      if (res.ok) {
        const data = await res.json();
        setLoans(data);
      } else {
        console.error('Failed to fetch loans');
      }
    } catch (error) {
      console.error('Error fetching loans:', error);
    }
  }

  useEffect(() => {
    fetchLoans();
  }, []);

  const handleSave = async (loan: any) => {
    const method = selectedLoan ? 'PUT' : 'POST';
    const url = selectedLoan
      ? `http://localhost:8000/api/v1/loans/${selectedLoan.id}`
      : 'http://localhost:8000/api/v1/loans/';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loan),
      });

      if (res.ok || res.status === 204) {
        fetchLoans();
        setShowForm(false);
        setSelectedLoan(undefined);
      } else {
        console.error('Failed to save loan');
      }
    } catch (error) {
      console.error('Error saving loan:', error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/loans/${id}`, {
        method: 'DELETE',
      });

      if (res.ok || res.status === 204) {
        fetchLoans();
      } else {
        console.error('Failed to delete loan');
      }
    } catch (error) {
      console.error('Error deleting loan:', error);
    }
  };



  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Prestamos</h1>
        <button
          onClick={() => {
            setSelectedLoan(undefined);
            setShowForm(true);
          }}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Agregar Prestamo
        </button>
      </div>

      {showForm && (
        <LoanForm
          loan={selectedLoan}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setSelectedLoan(undefined);
          }}
        />
      )}

      <div className="overflow-x-auto mt-6">
        <table className="min-w-full bg-white dark:bg-gray-800">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">ID</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Fecha de Prestamo</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Fecha de Vencimiento</th>
              <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-900 dark:text-gray-100">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan.id}>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{loan.id}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatDate(loan.loan_date)}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatDate(loan.due_date)}</td>
                <td className="py-2 px-4 border-b dark:border-gray-700">
                  <button
                    onClick={() => {
                      setSelectedLoan({
                        ...loan,
                        loan_date: formatDate(loan.loan_date),
                        due_date: formatDate(loan.due_date),
                      });
                      setShowForm(true);
                    }}
                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded mr-2"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => handleDelete(loan.id)}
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
