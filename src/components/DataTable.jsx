import { tableCls, theadCls, thCls, tdCls } from './adminTableStyle'

// Desktop table used by every admin list (hidden on phones, where lists are shown as cards).
export default function DataTable({ cols, rows, rowKey, empty, rowCls }) {
  return (
    <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
      <table className={tableCls}>
        <thead className={theadCls}><tr>{cols.map((c, i) => <th key={i} scope="col" className={`${thCls} ${c.cls || ''}`}>{c.h}</th>)}</tr></thead>
        <tbody className="divide-y divide-slate-100">
          {rows.length ? rows.map((r) => (
            <tr key={rowKey(r)} className={`hover:bg-slate-50/70 ${rowCls ? rowCls(r) : ''}`}>{cols.map((c, i) => <td key={i} className={`${tdCls} ${c.cls || ''}`}>{c.cell(r)}</td>)}</tr>
          )) : <tr><td colSpan={cols.length} className="p-8 text-center text-slate-500">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
