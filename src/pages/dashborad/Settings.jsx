import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/Authprovider";
import ConfirmDialog from "../../components/ConfirmDialog";

const settingGroups = [
  {
    title: "Profile",
    rows: [
      {
        label: "Your name",
        detail: "How you’ll appear in your workspace",
        value: "Jamie Davis",
      },
      {
        label: "Email address",
        detail: "Used for account updates and sign in",
        value: "jamie@example.com",
      },
    ],
  },
  {
    title: "Preferences",
    rows: [
      {
        label: "Appearance",
        detail: "Choose how Verdant looks on this device",
        value: "Light　⌄",
      },
      
    ],
  },
];

const Settings = () => {
  const { logout, loading, user } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(
    () => localStorage.getItem("verdant-theme") || "light",
  );
  const [logoutError, setLogoutError] = useState("");
  const [logoutOpen, setLogoutOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("verdant-theme", theme);
  }, [theme]);

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch {
      setLogoutError("Unable to log out. Please try again.");
      setLogoutOpen(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-[#fafbf9] dark:bg-[#101713]">
        <header className="flex h-14 items-center justify-between border-b border-stone-200 bg-white px-5 dark:border-white/10 dark:bg-[#151e18] md:px-8">
          <span className="text-xs font-medium text-stone-700 dark:text-stone-200">
            Workspace settings
          </span>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            Help &amp; feedback
          </span>
        </header>
        <main className="mx-auto max-w-3xl px-5 py-10">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            YOUR WORKSPACE
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-800 dark:text-stone-100">
            Settings
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Make Verdant feel a little more like yours.
          </p>

          <div className="mt-7 space-y-4">
            {settingGroups.map((group) => (
              <section
                key={group.title}
                className="rounded-xl border border-stone-200 bg-white p-5 dark:border-white/10 dark:bg-[#18221c]"
              >
                <h2 className="mb-2 text-sm font-semibold text-stone-700 dark:text-stone-200">
                  {group.title}
                </h2>
                {group.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 border-t border-stone-100 py-3 dark:border-white/10"
                  >
                    <div>
                      <p className="text-xs font-medium text-stone-700 dark:text-stone-200">
                        {row.label}
                      </p>
                      <p className="mt-1 text-[10px] text-stone-400 dark:text-stone-500">
                        {row.detail}
                      </p>
                    </div>
                    {row.label === "Appearance" ? (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={theme === "dark"}
                        onClick={() =>
                          setTheme(theme === "dark" ? "light" : "dark")
                        }
                        className={`relative h-6 w-11 rounded-full p-0.5 transition-colors ${theme === "dark" ? "bg-emerald-700" : "bg-stone-300"}`}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                      >
                        <span
                          className={`block size-5 rounded-full bg-white shadow transition-transform ${theme === "dark" ? "translate-x-5" : "translate-x-0"}`}
                        />
                      </button>
                    ) : row.toggle ? (
                      <span className="flex h-5 w-9 items-center justify-end rounded-full bg-emerald-700 p-0.5">
                        <span className="size-4 rounded-full bg-white" />
                      </span>
                    ) : (
                      <span className="rounded-md border border-stone-200 px-2.5 py-1.5 text-[10px] text-stone-500 dark:border-white/10 dark:text-stone-300">
                        {row.label === "Your name"
                          ? user?.name || "—"
                          : row.label === "Email address"
                            ? user?.email || "—"
                            : row.value}
                      </span>
                    )}

                  </div>
                ))}
              </section>
            ))}
            <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-white/10 dark:bg-[#18221c]">
              <h2 className="mb-2 text-sm font-semibold text-stone-700 dark:text-stone-200">
                Account
              </h2>
              <div className="flex items-center justify-between gap-4 border-t border-stone-100 py-3 dark:border-white/10">
                <div>
                  <p className="text-xs font-medium text-stone-700 dark:text-stone-200">
                    Log out
                  </p>
                  <p className="mt-1 text-[10px] text-stone-400 dark:text-stone-500">
                    Sign out of your Verdant account
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLogoutOpen(true)}
                  disabled={loading}
                  className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-400/20 dark:text-red-400 dark:hover:bg-red-400/10"
                >
                  {loading ? "Logging out…" : "Log out"}
                </button>
              </div>
              {logoutError && (
                <p
                  role="alert"
                  className="text-xs text-red-600 dark:text-red-400"
                >
                  {logoutError}
                </p>
              )}
            </section>
          </div>
        </main>
      </div>
      {logoutOpen && (
        <ConfirmDialog
          title="Log out of Verdant?"
          description="You’ll be signed out of this workspace. You can sign back in whenever you’re ready."
          confirmLabel="Log out"
          busy={loading}
          onCancel={() => setLogoutOpen(false)}
          onConfirm={handleLogout}
        />
      )}
    </>
  );
};

export default Settings;
