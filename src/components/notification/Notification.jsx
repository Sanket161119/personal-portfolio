import * as ToastPrimitive from "@radix-ui/react-toast";
import { CheckCircle2, CircleAlert, X } from "lucide-react";
import { useCallback, useState } from "react";

const Notification = () => {
  const [toast, setToast] = useState(null);

  const openNotification = useCallback((type, message, description) => {
    const normalizedType = String(type).toLowerCase();
    setToast({
      id: Date.now(),
      type: normalizedType.includes("success") ? "success" : "error",
      message,
      description,
    });
  }, []);

  const contextHolder = (
    <ToastPrimitive.Provider swipeDirection="right">
      {toast && (
        <ToastPrimitive.Root
          className={`data-[state=open]:animate-in data-[state=closed]:animate-out grid grid-cols-[auto_1fr_auto] items-start gap-3 rounded-xl border p-4 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.8)] ${
            toast.type === "success"
              ? "border-emerald-400/25 bg-[#0f1d19] text-emerald-100"
              : "border-rose-400/25 bg-[#21151a] text-rose-100"
          }`}
          duration={4000}
          key={toast.id}
          onOpenChange={(open) => !open && setToast(null)}
          open
        >
          {toast.type === "success" ? (
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 text-emerald-400" />
          ) : (
            <CircleAlert aria-hidden="true" className="mt-0.5 size-5 text-rose-400" />
          )}
          <div className="min-w-0">
            <ToastPrimitive.Title className="text-sm font-semibold">
              {toast.message}
            </ToastPrimitive.Title>
            {toast.description && (
              <ToastPrimitive.Description className="mt-1 text-sm leading-5 text-slate-300">
                {toast.description}
              </ToastPrimitive.Description>
            )}
          </div>
          <ToastPrimitive.Close
            aria-label="Close notification"
            className="grid size-7 place-items-center rounded-md text-slate-400 transition-colors hover:bg-white/8 hover:text-white"
          >
            <X aria-hidden="true" size={15} />
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
      )}
      <ToastPrimitive.Viewport className="fixed top-4 right-4 z-[2147483647] flex w-[calc(100%-32px)] max-w-sm flex-col gap-2 outline-none" />
    </ToastPrimitive.Provider>
  );

  return { openNotification, contextHolder };
};

export default Notification;