import { FiInbox } from 'react-icons/fi';
export default function EmptyState({
  title,
  description,
  action
}) {
  return <div className="flex flex-col items-center px-6 py-16 text-center">
      <FiInbox aria-hidden="true" className="mb-4 text-3xl text-zinc-500" />
      <h3 className="font-medium text-zinc-100">{title}</h3>
      {description && <p className="mt-2 max-w-md text-sm text-zinc-400">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>;
}
