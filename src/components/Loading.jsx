const Loading = ({ label = "Loading" }) => (
  <div
    role="status"
    aria-live="polite"
    className="fixed inset-0 z-50 grid min-h-screen place-items-center bg-stone-50/90 backdrop-blur-sm dark:bg-[#101713]/90"
  >
    <div className="flex flex-col items-center gap-4 text-emerald-800 dark:text-emerald-300">
      <span
        aria-hidden="true"
        className="size-10 animate-spin rounded-full border-4 border-emerald-900/15 border-t-emerald-700 dark:border-emerald-100/15 dark:border-t-emerald-300"
      />
      <span className="text-sm font-medium">{label}</span>
    </div>
  </div>
);

export default Loading;
