"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Gamepad2, ArrowLeft, ArrowUpRight, LoaderCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const register = mode === "register";
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      if (register) {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { username } } });
        if (error) throw error;
        if (data.user) {
          const { error: profileError } = await supabase.from("profiles").upsert({ id: data.user.id, username });
          if (profileError) throw profileError;
        }
        setMessage("Аккаунт создан. Если включено подтверждение почты, проверь входящие письма.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/profile"); router.refresh();
      }
    } catch (err) { setMessage(err instanceof Error ? err.message : "Не удалось выполнить запрос."); }
    finally { setBusy(false); }
  }
  return <main className="auth-page"><div className="auth-glow"/><Link href="/" className="auth-back"><ArrowLeft size={16}/> На главную</Link><section className="auth-card">
    <Link href="/" className="brand auth-brand"><span className="brand-mark"><Gamepad2 size={21}/></span>TRAK<span className="brand-dot">.</span></Link>
    <div className="eyebrow">{register ? "ПРИСОЕДИНЯЙСЯ К СООБЩЕСТВУ" : "СНОВА РАДЫ ТЕБЯ ВИДЕТЬ"}</div>
    <h1>{register ? "Создать аккаунт" : "С возвращением"}</h1><p className="auth-sub">{register ? "Твой игровой профиль начинается здесь." : "Войди, чтобы открыть свой профиль."}</p>
    <form onSubmit={submit} className="auth-form">
      {register && <label>Имя игрока<input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Например, Shadow" minLength={3} maxLength={24} required /></label>}
      <label>Электронная почта<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required /></label>
      <label>Пароль<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Минимум 8 символов" minLength={8} required /></label>
      {message && <div className="notice" role="status">{message}</div>}
      <button className="button auth-submit" disabled={busy}>{busy ? <LoaderCircle className="spin"/> : register ? "Создать аккаунт" : "Войти"} {!busy && <ArrowUpRight size={17}/>}</button>
    </form>
    <div className="auth-switch">{register ? "Уже есть аккаунт?" : "Впервые на TRAK?"} <Link href={register ? "/login" : "/register"}>{register ? "Войти" : "Регистрация"}</Link></div>
    <p className="auth-legal">Продолжая, ты соглашаешься с правилами использования сайта.</p>
  </section><div className="auth-foot">TRAK GAMING COMMUNITY · 2026</div></main>;
}