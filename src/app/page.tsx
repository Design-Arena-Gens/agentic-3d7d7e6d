import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  PackageSearch,
  RefreshCw,
  ShoppingCart,
  UsersRound,
} from "lucide-react";

type InventoryItem = {
  id: string;
  name: string;
  category: string;
  stock: number;
  reorderPoint: number;
  incoming: number;
  unitCost: number;
  committed: number;
  supplier: string;
};

type PurchaseOrder = {
  id: string;
  supplier: string;
  eta: string;
  status: "Scheduled" | "Delayed" | "Received";
  items: number;
};

export default function Home() {
  const inventory: InventoryItem[] = [
    {
      id: "INV-1021",
      name: "Ergonomic Office Chair",
      category: "Furniture",
      stock: 86,
      reorderPoint: 60,
      incoming: 40,
      unitCost: 189,
      committed: 23,
      supplier: "Northwind Furnishings",
    },
    {
      id: "INV-2044",
      name: "Standing Desk (Walnut)",
      category: "Furniture",
      stock: 42,
      reorderPoint: 30,
      incoming: 50,
      unitCost: 329,
      committed: 18,
      supplier: "Lift Co.",
    },
    {
      id: "INV-3320",
      name: "4K Conferencing Camera",
      category: "Electronics",
      stock: 24,
      reorderPoint: 20,
      incoming: 0,
      unitCost: 249,
      committed: 15,
      supplier: "Broadway Audio",
    },
    {
      id: "INV-4432",
      name: "Noise-Cancelling Headset",
      category: "Electronics",
      stock: 18,
      reorderPoint: 35,
      incoming: 80,
      unitCost: 129,
      committed: 12,
      supplier: "AudioKit",
    },
    {
      id: "INV-5561",
      name: "Developer Laptop (M3)",
      category: "Hardware",
      stock: 35,
      reorderPoint: 20,
      incoming: 15,
      unitCost: 2149,
      committed: 32,
      supplier: "Quantum Devices",
    },
    {
      id: "INV-6303",
      name: "Modular Storage Unit",
      category: "Warehouse",
      stock: 112,
      reorderPoint: 90,
      incoming: 65,
      unitCost: 79,
      committed: 40,
      supplier: "Stack & Co.",
    },
    {
      id: "INV-7415",
      name: "Thermal Label Rolls (500)",
      category: "Supplies",
      stock: 280,
      reorderPoint: 180,
      incoming: 0,
      unitCost: 18,
      committed: 95,
      supplier: "Printify Ltd.",
    },
    {
      id: "INV-8920",
      name: "RFID Hand Scanner",
      category: "Hardware",
      stock: 14,
      reorderPoint: 25,
      incoming: 30,
      unitCost: 399,
      committed: 8,
      supplier: "WaveLink Systems",
    },
  ];

  const purchaseOrders: PurchaseOrder[] = [
    {
      id: "PO-8917",
      supplier: "Quantum Devices",
      eta: "Apr 18",
      status: "Scheduled",
      items: 15,
    },
    {
      id: "PO-8915",
      supplier: "Northwind Furnishings",
      eta: "Apr 21",
      status: "Delayed",
      items: 40,
    },
    {
      id: "PO-8909",
      supplier: "AudioKit",
      eta: "Apr 14",
      status: "Received",
      items: 80,
    },
    {
      id: "PO-8904",
      supplier: "WaveLink Systems",
      eta: "Apr 23",
      status: "Scheduled",
      items: 30,
    },
  ];

  const totalStockOnHand = inventory.reduce((acc, item) => acc + item.stock, 0);
  const totalCommitted = inventory.reduce((acc, item) => acc + item.committed, 0);
  const totalInventoryValue = inventory.reduce(
    (acc, item) => acc + item.stock * item.unitCost,
    0,
  );
  const lowStockItems = inventory.filter((item) => item.stock <= item.reorderPoint);
  const incomingUnits = inventory.reduce((acc, item) => acc + item.incoming, 0);

  const fulfillmentRate = Math.round(
    ((totalStockOnHand - totalCommitted) / totalStockOnHand) * 100,
  );

  const categoryBreakdown = inventory.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + item.stock;
    return acc;
  }, {});

  const trendData = [
    { month: "Nov", received: 420, fulfilled: 365 },
    { month: "Dec", received: 460, fulfilled: 392 },
    { month: "Jan", received: 396, fulfilled: 358 },
    { month: "Feb", received: 512, fulfilled: 448 },
    { month: "Mar", received: 478, fulfilled: 421 },
    { month: "Apr", received: 534, fulfilled: 489 },
  ];

  const maxTrendValue = Math.max(
    ...trendData.map((item) => Math.max(item.received, item.fulfilled)),
  );

  const inboundPerformance = [78, 112, 89, 125, 141, 134, 156];
  const outboundPerformance = [68, 104, 83, 118, 134, 127, 146];
  const sparkMax = Math.max(...inboundPerformance, ...outboundPerformance);

  return (
    <div className="flex min-h-screen flex-col text-slate-100">
      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="glass-panel relative hidden w-full max-w-xs flex-col justify-between px-6 py-8 lg:flex">
          <div>
            <div className="flex items-center gap-3 pb-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                <Boxes className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest text-slate-400">
                  Inventory HQ
                </p>
                <h1 className="text-xl font-semibold">Admin Console</h1>
              </div>
            </div>

            <nav className="space-y-2 text-sm font-medium text-slate-300">
              {[
                { label: "Overview", active: true },
                { label: "Stock Ledger", active: false },
                { label: "Replenishment", active: false },
                { label: "Suppliers", active: false },
                { label: "Analytics", active: false },
                { label: "Settings", active: false },
              ].map((item) => (
                <button
                  key={item.label}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 transition ${
                    item.active
                      ? "bg-slate-100/10 text-white shadow-[0_10px_30px_-20px_rgba(14,165,233,0.6)]"
                      : "hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.active && <ArrowUpRight className="h-4 w-4" />}
                </button>
              ))}
            </nav>
          </div>

          <div className="rounded-2xl border border-sky-500/30 bg-slate-900/60 p-5">
            <p className="text-sm font-semibold text-sky-300">Inbound SLA</p>
            <p className="mt-2 text-3xl font-bold tracking-tight">96.4%</p>
            <p className="mt-2 text-xs text-slate-400">
              Average time-to-shelf for received purchase orders in the last 30 days.
            </p>
          </div>
        </aside>

        <main className="flex-1 px-5 py-8 sm:px-8 lg:px-10">
          <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Operations Overview</h2>
              <p className="text-sm text-slate-400">
                Snapshot of fulfillment capacity, replenishment pipeline and inventory health.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
              <span className="rounded-full border border-white/10 px-3 py-1">
                Warehouse · SEA-2
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1">
                Updated 3 mins ago
              </span>
            </div>
          </header>

          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs font-medium uppercase tracking-widest text-slate-400">
                On Hand
                <ArrowUpRight className="h-4 w-4 text-sky-300" />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-semibold">{totalStockOnHand}</span>
                <span className="text-xs text-slate-400">units</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">
                {incomingUnits} inbound over next 10 days
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs font-medium uppercase tracking-widest text-slate-400">
                Commitments
                <ArrowDownRight className="h-4 w-4 text-amber-300" />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-semibold">{totalCommitted}</span>
                <span className="text-xs text-slate-400">units</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">
                {Math.round((totalCommitted / totalStockOnHand) * 100)}% reserved for orders
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs font-medium uppercase tracking-widest text-slate-400">
                Stock Value
                <BarChart3 className="h-4 w-4 text-violet-300" />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-semibold">
                  ${(totalInventoryValue / 1000).toFixed(1)}k
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-400">Calculated at landed cost</p>
            </div>

            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs font-medium uppercase tracking-widest text-slate-400">
                Fulfillment Capacity
                <UsersRound className="h-4 w-4 text-emerald-300" />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-semibold">{fulfillmentRate}%</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">Measured against real-time pick slots</p>
            </div>
          </section>

          <section className="mt-8 grid gap-5 lg:grid-cols-[2fr_1fr]">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Inventory Health
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">Movement overview</h3>
                </div>
                <div className="flex gap-2 text-xs">
                  <span className="flex items-center gap-1 rounded-full bg-sky-500/10 px-2 py-1 text-sky-200">
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                    Received
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-emerald-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Fulfilled
                  </span>
                </div>
              </div>

              <div className="mt-8 grid gap-6">
                <div className="grid grid-cols-6 gap-4 text-xs text-slate-400">
                  {trendData.map((item) => (
                    <div key={item.month} className="flex flex-col items-center gap-3">
                      <div className="flex h-32 w-full items-end justify-center gap-1 rounded-xl bg-white/5 p-2">
                        <div
                          className="w-2 rounded-full bg-sky-400/80"
                          style={{ height: `${(item.received / maxTrendValue) * 100}%` }}
                        />
                        <div
                          className="w-2 rounded-full bg-emerald-400/80"
                          style={{ height: `${(item.fulfilled / maxTrendValue) * 100}%` }}
                        />
                      </div>
                      <span>{item.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-panel flex flex-col justify-between rounded-2xl p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Throughput (7d rolling)
                </p>
                <h3 className="mt-1 text-lg font-semibold">Service level trend</h3>
              </div>

              <div className="mt-6 space-y-6">
                {[
                  { label: "Inbound", data: inboundPerformance, color: "bg-sky-400/80" },
                  { label: "Outbound", data: outboundPerformance, color: "bg-emerald-400/80" },
                ].map((series) => (
                  <div key={series.label}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{series.label}</span>
                      <span className="text-xs text-slate-400">
                        {series.data[series.data.length - 1]} orders/hr
                      </span>
                    </div>
                    <div className="mt-3 flex h-20 items-end gap-1 rounded-xl border border-white/10 bg-white/5 p-3">
                      {series.data.map((value, index) => (
                        <div
                          key={`${series.label}-${index}`}
                          className={`w-full rounded-full ${series.color}`}
                          style={{ height: `${(value / sparkMax) * 100}%` }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-5 2xl:grid-cols-[2fr_1fr]">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Stock Ledger
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">Active products</h3>
                </div>
                <button className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium transition hover:bg-white/20">
                  <PackageSearch className="h-4 w-4" />
                  Export report
                </button>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-xs uppercase tracking-wider text-slate-400">
                    <tr className="border-b border-white/5">
                      <th className="py-3">SKU</th>
                      <th className="py-3">Product</th>
                      <th className="py-3">Category</th>
                      <th className="py-3">On Hand</th>
                      <th className="py-3">Committed</th>
                      <th className="py-3">Incoming</th>
                      <th className="py-3">Supplier</th>
                      <th className="py-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {inventory.map((item) => {
                      const variance = item.stock - item.reorderPoint;
                      const status =
                        variance <= 0
                          ? { label: "Reorder now", tone: "bg-rose-500/15 text-rose-300" }
                          : variance < item.reorderPoint * 0.4
                            ? { label: "Watch level", tone: "bg-amber-500/15 text-amber-200" }
                            : { label: "Healthy", tone: "bg-emerald-500/15 text-emerald-200" };

                      return (
                        <tr key={item.id} className="hover:bg-white/5">
                          <td className="py-3 font-mono text-xs text-slate-400">
                            {item.id}
                          </td>
                          <td className="py-3 font-medium">{item.name}</td>
                          <td className="py-3 text-slate-300">{item.category}</td>
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <span>{item.stock}</span>
                              <div className="h-1 flex-1 rounded-full bg-white/10">
                                <div
                                  className={`h-1 rounded-full ${
                                    variance <= 0
                                      ? "bg-rose-400"
                                      : variance < item.reorderPoint * 0.4
                                        ? "bg-amber-400"
                                        : "bg-emerald-400"
                                  }`}
                                  style={{
                                    width: `${Math.min(
                                      (item.stock / (item.reorderPoint * 1.8)) * 100,
                                      100,
                                    )}%`,
                                  }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="py-3 text-slate-300">{item.committed}</td>
                          <td className="py-3 text-slate-300">
                            {item.incoming > 0 ? item.incoming : "—"}
                          </td>
                          <td className="py-3 text-slate-300">{item.supplier}</td>
                          <td className="py-3 text-right">
                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${status.tone}`}>
                              {status.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                      Purchase Orders
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">Inbound pipeline</h3>
                  </div>
                  <RefreshCw className="h-4 w-4 text-slate-400" />
                </div>

                <ul className="mt-6 space-y-4 text-sm">
                  {purchaseOrders.map((order) => (
                    <li key={order.id} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <div className="font-mono text-xs text-slate-400">{order.id}</div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            order.status === "Received"
                              ? "bg-emerald-500/15 text-emerald-200"
                              : order.status === "Delayed"
                                ? "bg-amber-500/15 text-amber-200"
                                : "bg-sky-500/15 text-sky-200"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">{order.supplier}</p>
                          <p className="text-xs text-slate-400">{order.items} units inbound</p>
                        </div>
                        <div className="text-right text-xs text-slate-400">
                          ETA <span className="font-semibold text-slate-200">{order.eta}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                      Alerts
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">Exceptions</h3>
                  </div>
                  <AlertTriangle className="h-4 w-4 text-rose-300" />
                </div>

                <ul className="mt-6 space-y-4 text-sm">
                  {lowStockItems.length === 0 && (
                    <li className="rounded-xl border border-white/5 bg-white/5 p-4 text-slate-300">
                      All items tracking above reorder thresholds.
                    </li>
                  )}
                  {lowStockItems.slice(0, 3).map((item) => (
                    <li
                      key={`alert-${item.id}`}
                      className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-white">{item.name}</p>
                          <p className="text-xs text-rose-100/80">
                            {item.stock} remaining · reorder at {item.reorderPoint}
                          </p>
                        </div>
                        <button className="rounded-full border border-rose-200/20 px-3 py-1 text-xs font-medium text-rose-100 transition hover:border-rose-200/60">
                          Create PO
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-5 xl:grid-cols-3">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Category mix
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">Distribution</h3>
                </div>
                <ShoppingCart className="h-4 w-4 text-slate-400" />
              </div>

              <div className="mt-6 space-y-4">
                {Object.entries(categoryBreakdown)
                  .sort((a, b) => b[1] - a[1])
                  .map(([category, units]) => (
                    <div key={category} className="space-y-2">
                      <div className="flex justify-between text-sm text-slate-300">
                        <span>{category}</span>
                        <span>{units} units</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10">
                        <div
                          className="h-2 rounded-full bg-slate-100/80"
                          style={{
                            width: `${(units / totalStockOnHand) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Recent activity
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">Operational log</h3>
                </div>
                <Boxes className="h-4 w-4 text-slate-400" />
              </div>

              <div className="mt-6 space-y-4 text-sm">
                {[
                  {
                    title: "Cycle count completed",
                    time: "Today · Aisle B",
                    detail: "No discrepancies across 38 SKUs",
                  },
                  {
                    title: "ASN #5478 checked in",
                    time: "2 hours ago · Dock 4",
                    detail: "Lift Co. delivered 50 standing desks",
                  },
                  {
                    title: "Exception triggered",
                    time: "Yesterday · Electronics",
                    detail: "4K Conferencing Camera fell below safety stock",
                  },
                ].map((entry) => (
                  <div
                    key={entry.title}
                    className="rounded-2xl border border-white/5 bg-white/5 p-4"
                  >
                    <p className="font-medium text-white">{entry.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{entry.time}</p>
                    <p className="mt-2 text-xs text-slate-300">{entry.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Audit summary
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">Compliance</h3>
                </div>
                <AlertTriangle className="h-4 w-4 text-slate-400" />
              </div>
              <div className="mt-6 space-y-5 text-sm">
                {[
                  {
                    label: "Adjustments processed",
                    value: 12,
                    delta: "+3 vs last week",
                    tone: "text-emerald-200",
                    icon: <ArrowUpRight className="h-4 w-4 text-emerald-300" />,
                  },
                  {
                    label: "Backorders outstanding",
                    value: 4,
                    delta: "-2 vs last week",
                    tone: "text-emerald-200",
                    icon: <ArrowDownRight className="h-4 w-4 text-emerald-300" />,
                  },
                  {
                    label: "Returns pending",
                    value: 7,
                    delta: "Escalated to QA",
                    tone: "text-amber-200",
                    icon: <AlertTriangle className="h-4 w-4 text-amber-300" />,
                  },
                ].map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        {metric.label}
                      </p>
                      <p className={`mt-2 text-xl font-semibold ${metric.tone}`}>
                        {metric.value}
                      </p>
                      <p className="text-xs text-slate-500">{metric.delta}</p>
                    </div>
                    <div className="rounded-full bg-white/5 p-3">{metric.icon}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
