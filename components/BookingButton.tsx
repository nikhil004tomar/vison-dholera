'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import CustomerForm from '@/components/customerForm'; // Adjust path to match your folder structure

interface BookingButtonProps {
  buttonText?: string;
  className?: string;
}

export default function BookingButton({
  buttonText = 'Book Now',
  className = 'mt-8 w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition duration-200 shadow-md border border-slate-800',
}: BookingButtonProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsFormOpen(true)}
        className={className}
      >
        <span>{buttonText}</span>
        <ArrowRight size={18} className="text-amber-400" />
      </button>

      {/* Modal Overlay */}
      <CustomerForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </>
  );
}