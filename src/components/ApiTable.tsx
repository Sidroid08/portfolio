import type { ApiEndpoint, HttpMethod } from "@/data/projects";

const methodStyles: Record<HttpMethod, string> = {
  GET: "bg-accent-50 text-accent-700",
  POST: "bg-emerald-50 text-emerald-700",
  PUT: "bg-amber-50 text-amber-700",
  PATCH: "bg-amber-50 text-amber-700",
  DELETE: "bg-rose-50 text-rose-700",
};

/**
 * Key routes / endpoints table for a case study.
 */
export function ApiTable({ endpoints }: { endpoints: ApiEndpoint[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-navy-100">
      <div className="border-b border-navy-100 bg-navy-50 px-4 py-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">
          Key endpoints
        </p>
      </div>
      <table className="w-full text-left text-sm">
        <caption className="sr-only">
          Representative API endpoints for this project.
        </caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Method</th>
            <th scope="col">Path</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-navy-100">
          {endpoints.map((ep) => (
            <tr key={`${ep.method}-${ep.path}`} className="align-top">
              <td className="whitespace-nowrap px-4 py-3">
                <span
                  className={`inline-block rounded px-2 py-0.5 font-mono text-xs font-semibold ${methodStyles[ep.method]}`}
                >
                  {ep.method}
                </span>
              </td>
              <td className="px-4 py-3">
                <code className="font-mono text-xs text-navy-800 sm:text-sm">
                  {ep.path}
                </code>
              </td>
              <td className="px-4 py-3 text-navy-600">{ep.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
