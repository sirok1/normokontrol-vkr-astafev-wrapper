import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";
import { userTargetFolder } from "@/lib/paths";

export const dynamic = "force-dynamic";

export default async function Upload({ searchParams }) {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const userFolder = userTargetFolder(user.email);
  const params = await searchParams;
  const success = params?.success === "1";
  const error = params?.error;

  let errorMessage = null;
  if (error === "missing") errorMessage = "Файл не выбран";
  if (error === "type") errorMessage = "Разрешены только .doc, .docx и .txt";
  if (error === "save") errorMessage = "Не удалось сохранить файл";

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Загрузка файла</h1>
        <a
          href="/"
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-100"
        >
          Назад
        </a>
      </div>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">
          Файл будет сохранён в <code>{userFolder}</code>
        </p>
        <form
          action="/api/upload"
          method="post"
          encType="multipart/form-data"
          className="mt-4 space-y-4"
        >
          <div>
            <label className="text-sm text-slate-600">Файл (.doc/.docx/.txt)</label>
            <input
              type="file"
              name="file"
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Загрузить
          </button>
        </form>
        {success ? (
          <div className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            Файл загружен
          </div>
        ) : null}
        {errorMessage ? (
          <div className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">
            {errorMessage}
          </div>
        ) : null}
      </div>
    </div>
  );
}