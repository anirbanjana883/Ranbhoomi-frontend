import { FaTimes } from "react-icons/fa";
export default function RoadmapHeader({
  closeModal,
  modal,
  handleSubmit,
  Field,
  inputCls,
  setModal,
  DIFF_STYLES
}) {
  return <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 fade-in" style={{
    background: 'rgba(9,9,11,0.85)',
    backdropFilter: '(4px)'
  }} onMouseDown={e => {
    if (e.target === e.currentTarget) closeModal();
  }}>
          
          <div className="w-full sm:max-w-md bg-zinc-900 border border-zinc-800 sm:rounded-2xl rounded-t-2xl overflow-hidden  slide-in">

            
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
              <div>
                <h2 className="text-base font-bold text-zinc-100 capitalize">
                  {modal.mode === 'add' ? 'Add' : 'Edit'} {modal.type}
                </h2>
                <p className="text-xs text-zinc-600 mt-0.5">
                  {modal.mode === 'add' ? 'Create a new entry' : 'Update existing entry'}
                </p>
              </div>
              <button onClick={closeModal} className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 transition-colors">
                <FaTimes size={13} />
              </button>
            </div>

            
            <form onSubmit={handleSubmit}>
              <div className="px-5 py-5 space-y-4">

                {modal.type === 'roadmap' && modal.mode === 'add' && <Field label="Roadmap ID (unique slug)">
                    <input required type="text" placeholder="e.g. blind-75" className={inputCls} value={modal.data.roadmapId || ''} onChange={e => setModal(m => ({
              ...m,
              data: {
                ...m.data,
                roadmapId: e.target.value
              }
            }))} />
                  </Field>}

                <Field label="Title">
                  <input required type="text" placeholder={`Enter ${modal.type} title…`} className={inputCls} value={modal.data.title || ''} onChange={e => setModal(m => ({
              ...m,
              data: {
                ...m.data,
                title: e.target.value
              }
            }))} />
                </Field>

                {modal.type === 'question' && <>
                    <Field label="Practice Link">
                      <input type="url" placeholder="https://leetcode.com/problems/…" className={inputCls} value={modal.data.link || ''} onChange={e => setModal(m => ({
                ...m,
                data: {
                  ...m.data,
                  link: e.target.value
                }
              }))} />
                    </Field>

                    <Field label="Difficulty">
                      <div className="grid grid-cols-4 gap-2">
                        {['Basic', 'Easy', 'Medium', 'Hard'].map(d => <button key={d} type="button" onClick={() => setModal(m => ({
                  ...m,
                  data: {
                    ...m.data,
                    difficulty: d
                  }
                }))} className={`py-2 rounded-lg text-xs font-bold border transition-colors ${(modal.data.difficulty || 'Medium') === d ? DIFF_STYLES[d] : 'text-zinc-600 border-zinc-800 hover:border-zinc-700 hover:text-zinc-400'}`}>
                            {d}
                          </button>)}
                      </div>
                    </Field>
                  </>}
              </div>

              
              <div className="flex gap-3 px-5 pb-5">
                <button type="button" onClick={closeModal} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-zinc-400 bg-zinc-800 hover:bg-zinc-700 hover:text-white transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-bold text-zinc-950 bg-orange-500 hover:bg-orange-500 transition-colors">
                  {modal.mode === 'add' ? 'Create' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>;
}
