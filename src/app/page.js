import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";
import { userTargetFolder } from "@/lib/paths";
import fs from "fs";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const iframeSrc = "/flask";
  const userFolder = userTargetFolder(user.email);
  
  try {
    fs.mkdirSync(userFolder, { recursive: true });
  } catch (e) {
    console.error("Failed to create user directory:", e);
  }

  return (
    <div className="flex h-full flex-col flex-1">
      <header className="border-b border-slate-200 bg-white flex-none">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold">Нормоконтроль ВКР</h1>
            <p className="text-sm text-slate-500">
              Ваша папка: <code>{userFolder}</code>
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-3">
            <a
              href="/upload"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-100"
            >
              Загрузка
            </a>
            {user.isAdmin ? (
              <a
                href="/admin"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-100"
              >
                Админка
              </a>
            ) : null}
            <a
              href="/logout"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-100"
            >
              Выйти
            </a>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-6 h-full min-h-0">
        <div className="mb-4 text-sm text-slate-600 flex-none">
          В интерфейсе внутри iFrame укажите путь: <code>/data</code>
        </div>
        <div className="flex-1 min-h-[500px] h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col">
          <iframe
            src={iframeSrc}
            className="flex-1 w-full border-0"
            title="Нормоконтроль"
          />
        </div>
      </main>
    </div>
  );
}
