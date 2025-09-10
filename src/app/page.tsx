import DataList from "@/components/DataList";

export const metadata = {
  title: "Data Viewer — Assignment",
  description: "Card & Row views with search, filter, sort and pagination"
};

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Dataset Viewer</h1>
            <p className="text-sm text-slate-600">Card and Row views. Search, filter, sort, pagination.</p>
          </div>
          <div className="text-sm text-slate-500"> PrudentBit</div>
        </header>

        <DataList />
      </div>
    </main>
  );
}
