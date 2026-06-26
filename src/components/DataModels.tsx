import type { DataModel } from "@/data/projects";

/**
 * Compact schema preview for the Database / Data Model section.
 * Renders each model as a small "table" card with its fields.
 */
export function DataModels({ models }: { models: DataModel[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {models.map((model) => (
        <div
          key={model.name}
          className="overflow-hidden rounded-xl border border-navy-100 bg-white"
        >
          <div className="border-b border-navy-100 bg-navy-900 px-4 py-2.5">
            <p className="font-mono text-sm font-semibold text-white">
              {model.name}
            </p>
          </div>
          <ul className="divide-y divide-navy-50">
            {model.fields.map((field) => (
              <li
                key={field}
                className="px-4 py-2 font-mono text-xs text-navy-700"
              >
                {field}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
