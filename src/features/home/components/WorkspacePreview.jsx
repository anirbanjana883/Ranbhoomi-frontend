import { useState } from 'react';
import { FiCheckCircle, FiCode, FiPlay, FiSend } from 'react-icons/fi';
const examples = {
  Python: ['def twoSum(nums, target):', '    seen = {}', '    for i, num in enumerate(nums):', '        complement = target - num', '        if complement in seen:', '            return [seen[complement], i]', '        seen[num] = i'],
  JavaScript: ['function twoSum(nums, target) {', '  const seen = new Map();', '  for (let i = 0; i < nums.length; i++) {', '    const complement = target - nums[i];', '    if (seen.has(complement))', '      return [seen.get(complement), i];', '    seen.set(nums[i], i);', '  }', '}']
};
export default function WorkspacePreview() {
  const [language, setLanguage] = useState('Python');
  const [tab, setTab] = useState('Test case');
  return <div className="overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900">
    <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3"><span className="flex items-center gap-2 text-sm font-medium"><FiCode className="text-orange-400" /> The workspace</span><span className="rounded border border-zinc-700 px-2 py-0.5 text-xs text-zinc-400">Preview</span></div>
    <div className="flex items-center justify-between px-4 py-3"><div><span className="text-sm font-medium">1. Two Sum</span><span className="ml-3 text-xs text-emerald-400">Easy</span></div><select aria-label="Preview language" value={language} onChange={event => setLanguage(event.target.value)} className="rounded border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs">{Object.keys(examples).map(value => <option key={value}>{value}</option>)}</select></div>
    <div className="min-h-[235px] overflow-x-auto bg-[#1e1e1e] py-5 font-mono text-[13px] leading-7" aria-label="Example solution">
      {examples[language].map((line, index) => <div key={index} className="flex"><span className="w-11 shrink-0 select-none pr-4 text-right text-zinc-500" aria-hidden="true">{index + 1}</span><code className={line.includes('return') ? 'whitespace-pre pr-5 text-emerald-300' : index === 0 ? 'whitespace-pre pr-5 text-orange-300' : 'whitespace-pre pr-5 text-zinc-300'}>{line || ' '}</code></div>)}
    </div>
    <div role="tablist" aria-label="Preview console" className="flex gap-5 border-y border-zinc-800 px-4">{['Test case', 'Result'].map(value => <button key={value} id={`preview-${value.replace(' ', '-')}`} role="tab" aria-selected={tab === value} aria-controls="preview-panel" onClick={() => setTab(value)} className={`border-b-2 py-2.5 text-xs ${tab === value ? 'border-orange-500 text-zinc-100' : 'border-transparent text-zinc-400'}`}>{value}</button>)}</div>
    <div id="preview-panel" role="tabpanel" aria-labelledby={`preview-${tab.replace(' ', '-')}`} className="min-h-[96px] px-4 py-4 text-xs">
      {tab === 'Test case' ? <div className="flex gap-8"><div><p className="mb-1 text-zinc-400">nums</p><code className="text-zinc-100">[2, 7, 11, 15]</code></div><div><p className="mb-1 text-zinc-400">target</p><code className="text-zinc-100">9</code></div></div> : <div><p className="mb-2 flex items-center gap-2 text-emerald-400"><FiCheckCircle /> Expected result</p><code>[0, 1]</code><span className="ml-4 text-zinc-400">Illustrative example</span></div>}
    </div>
    <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-3"><span className="text-xs text-zinc-400">Think. Solve. Improve.</span><div className="flex gap-2" aria-hidden="true"><span className="flex items-center gap-1.5 rounded bg-zinc-800 px-3 py-1.5 text-xs"><FiPlay className="text-emerald-400" />Run</span><span className="flex items-center gap-1.5 rounded bg-orange-500 px-3 py-1.5 text-xs font-medium text-zinc-950"><FiSend />Submit</span></div></div>
  </div>;
}
