"use client";
import React, { useEffect } from 'react';
import { usePageHeader } from '@root/contexts/page-header-context';
import { TransactionsView } from '@root/sections/app/transactions';

function Transactions() {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Transactions");
    setSubtitle("Manage your transactions");
  }, [setTitle, setSubtitle]);

  return <TransactionsView />;
}

export default Transactions;
