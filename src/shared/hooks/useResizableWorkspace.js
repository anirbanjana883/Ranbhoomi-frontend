import { useCallback, useEffect, useRef, useState } from 'react';
export default function useResizableWorkspace() {
  const [leftPaneWidth, setLeftPaneWidth] = useState(45);
  const [editorPaneHeight, setEditorPaneHeight] = useState(65);
  const lastEditorHeight = useRef(65);
  const containerRef = useRef(null);
  const rightPaneRef = useRef(null);
  const drag = useRef(null);
  const begin = useCallback((event, direction) => {
    event.preventDefault();
    drag.current = direction;
    document.body.style.cursor = direction === 'horizontal' ? 'col-resize' : 'row-resize';
    document.body.style.userSelect = 'none';
  }, []);
  useEffect(() => {
    const stop = () => {
      if (!drag.current) return;
      drag.current = null;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
    const move = event => {
      if (drag.current === 'horizontal' && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setLeftPaneWidth(Math.max(25, Math.min(75, (event.clientX - rect.left) / rect.width * 100)));
      }
      if (drag.current === 'vertical' && rightPaneRef.current) {
        const rect = rightPaneRef.current.getBoundingClientRect();
        const next = (event.clientY - rect.top) / rect.height * 100;
        setEditorPaneHeight(next < 10 ? 0 : next > 90 ? 100 : next);
      }
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', stop);
    window.addEventListener('blur', stop);
    return () => {
      stop();
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', stop);
      window.removeEventListener('blur', stop);
    };
  }, []);
  const toggleConsole = mode => {
    if (editorPaneHeight > 0 && editorPaneHeight < 100) lastEditorHeight.current = editorPaneHeight;
    setEditorPaneHeight(mode === 'hide' ? 100 : mode === 'full' ? 0 : lastEditorHeight.current);
  };
  const autoExpandConsole = () => setEditorPaneHeight(height => height === 100 ? lastEditorHeight.current : height > 75 ? 60 : height);
  return {
    leftPaneWidth,
    editorPaneHeight,
    containerRef,
    rightPaneRef,
    toggleConsole,
    autoExpandConsole,
    handleMouseDownHorizontal: event => begin(event, 'horizontal'),
    handleMouseDownVertical: event => begin(event, 'vertical')
  };
}
