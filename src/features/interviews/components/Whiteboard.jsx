import { useEffect, useState } from 'react';
import { Tldraw, useEditor, createTLStore, throttle } from '@tldraw/tldraw';
import '@tldraw/tldraw/tldraw.css';
const TldrawSocketWrapper = ({
  socket,
  roomID
}) => {
  const editor = useEditor();
  useEffect(() => {
    if (editor) {
      editor.user.updateUserPreferences({
        colorScheme: 'dark'
      });
    }
  }, [editor]);
  useEffect(() => {
    if (!socket || !editor) return;
    const handleChange = change => {
      if (change.source !== 'user') return;
      const snapshot = editor.getSnapshot();
      socket.emit("tldraw-changed", {
        roomID,
        snapshot
      });
    };
    const throttledHandleChange = throttle(handleChange, 50);
    const unsubscribe = editor.store.listen(throttledHandleChange);
    return () => unsubscribe();
  }, [editor, socket, roomID]);
  useEffect(() => {
    if (!socket || !editor) return;
    const handleUpdate = ({
      snapshot
    }) => {
      requestAnimationFrame(() => {
        editor.loadSnapshot(snapshot);
      });
    };
    socket.on("tldraw-update", handleUpdate);
    return () => {
      socket.off("tldraw-update", handleUpdate);
    };
  }, [editor, socket]);
  return null;
};
const Whiteboard = ({
  socket,
  roomID
}) => {
  const [store] = useState(() => createTLStore());
  return <div className="absolute inset-0 w-full h-full z-10 bg-zinc-950 font-sans">
      <Tldraw store={store} persistenceKey={`ranbhoomi_${roomID}`} forceMobile={false} onMount={editor => {
      editor.user.updateUserPreferences({
        colorScheme: 'dark'
      });
    }}>
        <TldrawSocketWrapper socket={socket} roomID={roomID} />
      </Tldraw>
    </div>;
};
export default Whiteboard;
