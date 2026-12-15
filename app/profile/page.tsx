import Link from "next/link";
import { redirect } from "next/navigation";
import { Gamepad2, LogOut, UserRound, ShieldCheck, CalendarDays, ArrowUpRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "./signout";

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("username, created_at").eq("id", user.id).single();
  const username = profile?.username || user.user_metadata?.username || "Игрок";
  return <main className="profile-page"><header className="profile-nav"><Link href="/" className="brand"><span className="brand-mark"><Gamepad2 size={20}/></span>TRAK<span className="brand-dot">.</span></Link><SignOutButton/></header><section className="profile-content"><div className="eyebrow"><span className="pulse"/> ЛИЧНЫЙ КАБИНЕТ</div><h1>ПРИВЕТ,<br/><span>{username.toUpperCase()}.</span></h1><p className="profile-lead">Добро пожаловать в своё игровое пространство.</p><div className="profile-grid"><article className="profile-panel profile-main"><div className="profile-avatar"><UserRound size={42}/></div><div><span className="feature-number">TRAK MEMBER</span><h2>{username}</h2><p>{user.email}</p></div><span className="online-pill">● ACTIVE</span></article><article className="profile-panel"><div className="feature-icon"><ShieldCheck/></div><span className="feature-number">ACCOUNT STATUS</span><h3>Аккаунт активен</h3><p>Ты успешно вошёл в систему TRAK.</p></article><article className="profile-panel"><div className="feature-icon"><CalendarDays/></div><span className="feature-number">JOINED TRAK</span><h3>{profile?.created_at ? new Date(profile.created_at).toLocaleDateString("ru-RU") : "Недавно"}</h3><p>Дата создания профиля</p></article></div><Link href="/" className="profile-home">Вернуться на главную <ArrowUpRight size={16}/></Link></section></main>;
}