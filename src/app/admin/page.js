import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";
import { listUsers } from "@/lib/users";

export const dynamic = "force-dynamic";

export default async function Admin({ searchParams }) {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (!user.isAdmin) {
    redirect("/");
  }

  const users = listUsers();
  const params = await searchParams;
  const error = params?.error === "1";
  const success = params?.success === "1";

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Админка</h1>
        <a
          href="/"
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-100"
        >
          Назад
        </a>
      </div>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Добавление пользователя</h2>
        <form
          action="/api/admin/create-user"
          method="post"
          className="mt-4 grid gap-4 sm:grid-cols-2"
        >
          <div className="sm:col-span-2">
            <label className="text-sm text-slate-600">Email</label>
            <input
              type="email"
              name="email"
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm text-slate-600">Пароль</label>
            <input
              type="password"
              name="password"
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" name="isAdmin" />
            Администратор
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Добавить
            </button>
          </div>
        </form>
        {success ? (
          <div className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            Пользователь добавлен
          </div>
        ) : null}
        {error ? (
          <div className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">
            Не удалось добавить пользователя
          </div>
        ) : null}
      </div>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Пользователи</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Роль</th>
                <th className="py-2">Создан</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-slate-100">
                  <td className="py-2 pr-4">{u.email}</td>
                  <td className="py-2 pr-4">
                    {u.isAdmin ? "Админ" : "Пользователь"}
                  </td>
                  <td className="py-2">{u.createdAt}</td>
                </tr>
              ))}
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="py-6 text-center text-slate-500"
                  >
                    Нет пользователей
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}