'use client';

export const dynamic = 'force-dynamic';

import React from 'react';
import DashboardWrapper from '../DashboardWrapper';
import BudgetList from './_components/BudgetList';

export default function Budget() {
  return (
    <DashboardWrapper>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-950">My Budgets</h2>
          <p className="mt-2 text-sm text-slate-500">
            Plan spending limits and jump straight into related expenses.
          </p>
        </div>
        <BudgetList />
      </div>
    </DashboardWrapper>
  );
}
