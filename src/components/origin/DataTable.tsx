import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, RefreshCw, Filter } from 'lucide-react';

export interface ProcurementLogItem {
  id: string;
  requisitionItem: string;
  vendor: string;
  costCenter: string;
  initialBudget: number;
  finalPrice: number;
  savings: string;
  status: 'ISSUED' | 'AWAITING_CFO_HITL' | 'POLICY_CHECK' | 'PARSED';
}

interface DataTableProps {
  data?: ProcurementLogItem[];
  onRefresh?: () => void;
}

const sampleData: ProcurementLogItem[] = [
  { id: '1', requisitionItem: '12x NVIDIA H100 GPU Nodes', vendor: 'Apex Hardware Global Solutions', costCenter: 'CC-AI-INFRA-802', initialBudget: 145000, finalPrice: 129500, savings: '8.8% ($12.5k)', status: 'AWAITING_CFO_HITL' },
  { id: '2', requisitionItem: '50x MacBook Pro M3 Max Laptops', vendor: 'Vanguard Silicon Supplies', costCenter: 'CC-ENG-DEV-401', initialBudget: 185000, finalPrice: 168000, savings: '9.2% ($17.0k)', status: 'ISSUED' },
  { id: '3', requisitionItem: 'Enterprise Cloud Datadog Credits', vendor: 'Nexus Tech Logistics', costCenter: 'CC-OPS-CLOUD-109', initialBudget: 95000, finalPrice: 87500, savings: '7.9% ($7.5k)', status: 'ISSUED' },
];

export const DataTable: React.FC<DataTableProps> = ({ data = sampleData, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = data.filter((item) =>
    item.requisitionItem.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.vendor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800/80">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search requisition logs or vendors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {onRefresh && (
          <button
            onClick={onRefresh}
            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-slate-200 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800/60">
        <table className="w-full text-left text-xs font-mono">
          <thead className="bg-slate-900/80 text-slate-400 uppercase border-b border-slate-800">
            <tr>
              <th className="px-6 py-4">REQUISITION ITEM</th>
              <th className="px-6 py-4">VENDOR</th>
              <th className="px-6 py-4">COST CENTER</th>
              <th className="px-6 py-4">NEGOTIATED PRICE</th>
              <th className="px-6 py-4">SAVINGS</th>
              <th className="px-6 py-4">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 bg-slate-900/40">
            {filteredData.map((item) => (
              <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="px-6 py-4 font-semibold text-slate-200">{item.requisitionItem}</td>
                <td className="px-6 py-4 text-slate-300">{item.vendor}</td>
                <td className="px-6 py-4 text-slate-400">{item.costCenter}</td>
                <td className="px-6 py-4 text-emerald-400 font-bold">${item.finalPrice.toLocaleString()}</td>
                <td className="px-6 py-4 text-indigo-400">{item.savings}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2.5 py-1 text-[10px] font-mono rounded-full ${
                      item.status === 'ISSUED'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
