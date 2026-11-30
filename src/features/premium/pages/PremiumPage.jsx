import { FiShield, FiCreditCard } from 'react-icons/fi';
import { plans } from '../data/plans';
import PlanCard from '../components/PlanCard';
import useCheckout from '../hooks/useCheckout';
export default function PremiumPage() {
  const {
    userData,
    pendingPlan,
    error,
    message,
    buy
  } = useCheckout();
  return <div className="mx-auto max-w-[1140px] px-5 py-12 sm:px-8 sm:py-16">
    <header className="practice-intro mx-auto mb-12 text-center"><p className="mb-3 text-xs font-medium uppercase tracking-wider text-brand-400">Ranbhoomi Premium</p><h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Invest in your next chapter.</h1><p className="mt-4 text-base leading-7 text-zinc-400">Start for free. Choose more tools and more practice when you’re ready.</p></header>
    {error && <p role="alert" className="mb-6 rounded-lg border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">{error}</p>}
    {message && <p role="status" className="mb-6 rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-300">{message}</p>}
    <div className="grid gap-6 md:grid-cols-3">{plans.map(plan => <PlanCard key={plan.key} plan={plan} currentPlan={userData?.subscriptionPlan} pendingPlan={pendingPlan} onChoose={buy} />)}</div>
    <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-zinc-400"><span className="flex items-center gap-2"><FiShield />Secure checkout with Razorpay</span><span className="flex items-center gap-2"><FiCreditCard />Cards, UPI and supported payment methods</span></div>
    <section className="mx-auto mt-16 max-w-2xl border-t border-zinc-800 pt-8"><h2 className="mb-5 text-xl font-semibold">A few things to know</h2><div className="space-y-3">{[['Will my progress carry over?', 'Yes. Your solved problems, submissions, contest results, and learning progress stay with your account.'], ['How long does a paid plan last?', 'Paid access lasts 30 days after payment confirmation. Your profile shows your current subscription.'], ['When will my plan activate?', 'Your plan activates after the payment provider confirms the transaction. If activation is delayed, check your profile before paying again.']].map(([question, answer]) => <details key={question} className="rounded-lg border border-zinc-800 bg-zinc-900 px-5 py-4"><summary className="cursor-pointer text-sm font-medium">{question}</summary><p className="mt-3 text-sm leading-6 text-zinc-400">{answer}</p></details>)}</div></section>
  </div>;
}
