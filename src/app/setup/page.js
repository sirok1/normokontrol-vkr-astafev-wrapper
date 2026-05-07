import Link from "next/link";
import { redirect } from "next/navigation";
import { hasUsers } from "@/lib/users";

export const dynamic = "force-dynamic";

export default function Setup({ searchParams }) {
  if (hasUsers()) {
    redirect("/login");
  }

  const error = searchParams?.error === "1";
  const success = searchParams?.success === "1";

  return (
    <div className="flex min-h-full flex-1 items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Первичная настройка</h1>
        <p className="mt-2 text-sm text-slate-500">
          Создайте первого администратора.
        </p>
        <form
          action="/api/auth/setup"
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
            Создать администратора
          </button>
        </form>
        {success ? (
          <div className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            Администратор создан. Теперь можно войти.
          </div>
        ) : null}
        {error ? (
          <div className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">
            Не удалось создать администратора
          </div>
        ) : null}
        <div className="mt-4 text-sm text-slate-500">
          <Link href="/login" className="text-slate-900 underline">
            Назад ко входу
          </Link>
        </div>
      </div>
    </div>
  );
}
