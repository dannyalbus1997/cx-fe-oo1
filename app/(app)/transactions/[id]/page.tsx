"use client";
import React, { useEffect } from 'react';
import { usePageHeader } from '@root/contexts/page-header-context';
import { TransactionDetail } from '@root/sections/app/transactions/transaction-details';
import { useParams } from 'next/navigation';

function TransactionDetailPage() {
  const { setTitle, setSubtitle } = usePageHeader();
  const params = useParams();
  const transactionId = params.id as string;

  useEffect(() => {
    setTitle(`Transaction Details`);
    setSubtitle(`Transaction ID: ${transactionId}`);
  }, [setTitle, setSubtitle, transactionId]);

  return <TransactionDetail />;
}

export default TransactionDetailPage;

