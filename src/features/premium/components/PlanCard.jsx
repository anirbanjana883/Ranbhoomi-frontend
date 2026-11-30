import { FiCheck } from 'react-icons/fi';
export default function PlanCard({
  plan,
  currentPlan,
  pendingPlan,
  onChoose
}) {
  const current = currentPlan === plan.key || plan.key === 'Scout' && ['Free', undefined].includes(currentPlan);
  return <article className={`relative flex flex-col rounded-xl border bg-zinc-900 p-6 sm:p-8 ${plan.featured ? 'border-orange-500/60' : 'border-zinc-700'}`}>
    {plan.featured && <span className="absolute -top-3 left-6 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-zinc-950">Recommended</span>}
    <h2 className="text-xl font-semibold">{plan.key}</h2><p className="mt-2 min-h-12 text-sm text-zinc-400">{plan.description}</p>
    <p className="my-7"><span className="text-4xl font-semibold tracking-tight">{plan.price ? `₹${plan.price.toLocaleString('en-IN')}` : 'Free'}</span>{plan.price > 0 && <span className="ml-2 text-sm text-zinc-400">/ 30 days</span>}</p>
    <ul className="mb-8 space-y-4 text-sm text-zinc-300">{plan.features.map(feature => <li key={feature} className="flex items-start gap-3"><FiCheck className="mt-0.5 shrink-0 text-emerald-400" />{feature}</li>)}</ul>
    <button disabled={current || !!pendingPlan} onClick={() => onChoose(plan)} className={`mt-auto w-full rounded-md px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-default disabled:opacity-60 ${plan.featured ? 'bg-orange-500 text-zinc-950 hover:bg-orange-400' : 'border border-zinc-600 bg-zinc-800 text-zinc-100 hover:bg-zinc-700'}`}>{pendingPlan === plan.key ? 'Opening checkout…' : current ? 'Current plan' : plan.price ? `Choose ${plan.key}` : 'Start practicing'}</button>
  </article>;
}
