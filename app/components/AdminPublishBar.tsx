"use client";

import { useEffect, useState } from "react";
import { getDirtyCount, onDirtyChange, publishSite } from "@/lib/siteEdits";
import { useIsAdmin } from "./AdminProductTools";

/** Admin'e özel alt şerit: kaydedilmiş ama yayınlanmamış düzenleme varsa "Yayınla" düğmesi */
export default function AdminPublishBar() {
  const isAdmin = useIsAdmin();
  const [n, setN] = useState(0);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const sync = () => setN(getDirtyCount());
    sync();
    return onDirtyChange(sync);
  }, []);

  if (!isAdmin || (n === 0 && !msg)) return null;
  const go = async () => {
    setBusy(true);
    const r = await publishSite();
    setMsg(r.msg);
    setBusy(false);
    setTimeout(() => setMsg(""), 8000);
  };
  return (
    <div className="fixed bottom-4 left-4 z-[60] flex items-center gap-3 rounded-lg bg-stone-900 px-4 py-3 text-[14px] text-white shadow-xl">
      {n > 0 ? <span>{n} düzenleme yayına hazır</span> : null}
      {msg && <span className="text-amber-200">{msg}</span>}
      {n > 0 && <button type="button" onClick={go} disabled={busy} className="rounded-md bg-emerald-600 px-4 py-1.5 font-semibold disabled:opacity-60">{busy ? "…" : "Yayınla"}</button>}
    </div>
  );
}
