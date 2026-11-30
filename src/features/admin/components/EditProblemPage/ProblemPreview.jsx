import { FaEye } from "react-icons/fa";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
export default function ProblemPreview({
  formData,
  getDifficultyColor,
  selectedTags,
  selectedCompanyTags,
  testCases
}) {
  return <div className="hidden lg:flex flex-1 flex-col bg-zinc-900 border border-zinc-800 rounded-xl  overflow-hidden mb-10">
          
          <div className="shrink-0 p-3 px-5 border-b border-zinc-800 bg-zinc-950/80 flex justify-between items-center">
            <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-wide flex items-center gap-2">
              <FaEye className="text-emerald-500" size={12} /> Live Render
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
            
            <div className="border-b border-zinc-800/50 pb-6">
              <h1 className="text-2xl font-bold text-zinc-100 mb-4 tracking-tight">{formData.title || "Untitled Problem"}</h1>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2 py-0.5 rounded border text-xs uppercase font-bold tracking-wide ${getDifficultyColor(formData.difficulty)}`}>{formData.difficulty}</span>
                <span className="px-2 py-0.5 rounded border text-xs uppercase font-bold tracking-wide bg-zinc-950 border-zinc-800 text-zinc-400">{formData.timeLimit}s</span>
                <span className="px-2 py-0.5 rounded border text-xs uppercase font-bold tracking-wide bg-zinc-950 border-zinc-800 text-zinc-400">{Math.round(formData.memoryLimit / 1000)}MB</span>
                {formData.isPremium && <span className="px-2 py-0.5 rounded border text-xs uppercase font-bold tracking-wide bg-amber-500/10 border-amber-500/20 text-amber-500">Premium</span>}
              </div>
            </div>

            
            <div>
               <h3 className="text-xs font-bold text-zinc-600 uppercase tracking-wide mb-2">Compiled Signature</h3>
               <div className="p-3 rounded-md bg-zinc-950 border border-zinc-800 font-mono text-xs overflow-x-auto text-zinc-300 ">
                  <span className="text-purple-400">{formData.signature.returnType}</span> <span className="text-blue-400">{formData.signature.functionName}</span>(
                  {formData.signature.parameters.map((p, i) => <span key={i}><span className="text-emerald-400">{p.type}</span> <span className="text-zinc-300">{p.name}</span>{i < formData.signature.parameters.length - 1 ? ", " : ""}</span>)}
                  )
               </div>
            </div>

            {(selectedTags.length > 0 || selectedCompanyTags.length > 0) && <div className="flex flex-wrap gap-2">
                {selectedTags.map((tag, i) => <span key={`tag-${i}`} className="px-2 py-0.5 bg-zinc-800 border border-zinc-700 text-zinc-300 rounded text-xs font-bold capitalize">{tag.replace(/-/g, " ")}</span>)}
                {selectedCompanyTags.map((tag, i) => <span key={`comp-${i}`} className="px-2 py-0.5 bg-blue-900/10 border border-blue-500/20 text-blue-400 rounded text-xs font-bold capitalize">{tag.replace(/-/g, " ")}</span>)}
              </div>}

            <div>
              <h3 className="text-xs font-bold text-zinc-600 uppercase tracking-wide mb-3 border-b border-zinc-800/50 pb-2">Description</h3>
              <div className="problem-description-markdown text-zinc-300 leading-relaxed text-sm">
                {formData.description ? <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{formData.description}</ReactMarkdown> : <p className="text-zinc-700 italic">Description preview...</p>}
              </div>
            </div>

            {testCases.filter(tc => tc.isSample).length > 0 && <div className="pt-2 border-t border-zinc-800/50">
                <h3 className="text-xs font-bold text-zinc-600 uppercase tracking-wide mb-4 mt-4">Sample Test Cases</h3>
                <div className="space-y-4">
                  {testCases.filter(tc => tc.isSample).map((tc, index) => <div key={`preview-tc-${index}`} className="bg-zinc-950/80 border border-zinc-800 rounded-lg p-4 ">
                      <p className="text-xs font-bold text-zinc-400 mb-3 uppercase tracking-wide">Example {index + 1}</p>
                      <div className="mb-3">
                        <span className="text-xs text-zinc-600 font-mono uppercase tracking-wide block mb-1">Input</span>
                        <div className="font-mono text-xs text-zinc-300 bg-zinc-900 p-2.5 rounded border border-zinc-800 whitespace-pre-wrap ">{tc.input}</div>
                      </div>
                      <div>
                        <span className="text-xs text-zinc-600 font-mono uppercase tracking-wide block mb-1">Output</span>
                        <div className="font-mono text-xs text-zinc-300 bg-zinc-900 p-2.5 rounded border border-zinc-800 whitespace-pre-wrap ">{tc.expectedOutput}</div>
                      </div>
                    </div>)}
                </div>
              </div>}

            {formData.solution && <div className="pt-4 border-t border-zinc-800/50">
                <h3 className="text-xs font-bold text-zinc-600 uppercase tracking-wide mb-3 mt-4">Solution / Editorial</h3>
                <div className="problem-description-markdown text-zinc-300 leading-relaxed text-sm">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{formData.solution}</ReactMarkdown>
                </div>
              </div>}

          </div>
        </div>;
}
