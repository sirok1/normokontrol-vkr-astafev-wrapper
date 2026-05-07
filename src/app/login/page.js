import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";
import { hasUsers } from "@/lib/users";

export const dynamic = "force-dynamic";

export default async function Login({ searchParams }) {
  const user = await getSessionUser();
  if (user) {
    redirect("/");
  }

  const error = searchParams?.error === "1";
  const showSetup = !hasUsers();

  return (
    <div className="flex min-h-full flex-1 items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Вход</h1>
        <p className="mt-2 text-sm text-slate-500">
          Авторизуйтесь, чтобы открыть интерфейс.
        </p>
        <form
          action="/api/auth/login"
          method="post"
          className="mt-6 space-y-4"
        >
          <div>
            <label className="text-sm text-slate-600">Email</label>
            <input
              type="email"
              name="email"
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Пароль</label>
            <input
              type="password"
              name="password"
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Войти
          </button>
        </form>
        {error ? (
          <div className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">
            Неверный email или пароль
          </div>
        ) : null}
        {showSetup ? (
          <div className="mt-4 text-sm text-slate-500">
            Нет администратора?{" "}
            <Link href="/setup" className="text-slate-900 underline">
              Создать первого
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
