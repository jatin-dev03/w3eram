"use client";
import axios from 'axios';
import { BASE_URL } from '@/util/api';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

export default function UnsubscribeClient({ email, token }: { email: string; token: string }) {
  const Router = useRouter();
  const [data, setData] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const runUnsubscribe = async () => {
      try {
        const response = await axios.get(`${BASE_URL}unsubscribe/${email}/${token}/`);
        setData(response.data.message);
        toast.success(response.data.message);
      } catch (err: any) {
        setData(err.response?.data?.message || "Unable to process unsubscribe request.");
        toast.error(err.response?.data?.message || "An error occurred");
      } finally {
        setLoading(false);
        setTimeout(() => {
          Router.push('/');
        }, 3000);
      }
    };

    runUnsubscribe();
  }, [email, token, Router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-semibold mb-4">Unsubscribe Status</h2>
        <p className="text-gray-700 text-center">{data}</p>
      </div>
    </div>
  );
}
