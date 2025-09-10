export default function FilterBar({
  issues,
  ages,
  selected,
  onChange
}: {
  issues: string[];
  ages: string[];
  selected: Record<string, string[]>;
  onChange: (next: Record<string, string[]>) => void;
}) {
  const toggle = (key: string, value: string) => {
    const prev = selected[key] || [];
    const next = prev.includes(value)
      ? prev.filter(v => v !== value)
      : [...prev, value];
    onChange({ ...selected, [key]: next });
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start">
      {/* Medical issue filter */}
      <div className="flex gap-2 items-center flex-wrap">
        <div className="text-sm font-medium mr-2">Medical Issue:</div>
        {issues.map(issue => (
          <button
            key={issue}
            onClick={() => toggle("medical_issue", issue)}
            className={`px-2 py-1 rounded text-sm border ${
              selected.medical_issue?.includes(issue)
                ? "bg-slate-900 text-white"
                : "bg-white"
            }`}
          >
            {issue}
          </button>
        ))}
      </div>

      {/* Age group filter */}
      <div className="flex gap-2 items-center flex-wrap">
        <div className="text-sm font-medium mr-2">Age Group:</div>
        {ages.map(age => (
          <button
            key={age}
            onClick={() => toggle("age", age)}
            className={`px-2 py-1 rounded text-sm border ${
              selected.age?.includes(age)
                ? "bg-slate-900 text-white"
                : "bg-white"
            }`}
          >
            {age}
          </button>
        ))}
      </div>
      <div className="ml-auto text-sm text-slate-500">Use filters to toggle</div>
    </div>
  );
}
