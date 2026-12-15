import Link from "next/link";
import { ArrowUpRight, Gamepad2, ShieldCheck, Users, Trophy, Zap, ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  let memberCount = "—";
  try {
    const supabase = await createClient();
    const { count } = await supabase.from("profiles").select("*", { count: "exact", head: true });
    if (typeof count === "number") memberCount = count.toLocaleString("ru-RU");
  } catch {}
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="nav-wrap">
        <nav className="nav container">
          <Link href="/" className="brand"><span className="brand-mark"><Gamepad2 size={21}/></span>TRAK<span className="brand-dot">.</span></Link>
          <div className="nav-links"><a href="#features">Возможности</a><a href="#community">Сообщество</a></div>
          <div className="nav-actions"><Link href="/login" className="login-link">Войти</Link><Link href="/register" className="button button-small">Создать аккаунт <ArrowUpRight size={15}/></Link></div>
        </nav>
      </header>
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> ИГРОВОЕ СООБЩЕСТВО НОВОГО ПОКОЛЕНИЯ</div>
          <h1>ИГРАЙ.<br/><span>ОБЪЕДИНЯЙСЯ.</span><br/>ПОБЕЖДАЙ.</h1>
          <p className="hero-text">Твоё место в игровом мире. Создай профиль, знакомься с игроками и собирай свою историю побед вместе с TRAK.</p>
          <div className="hero-buttons"><Link href="/register" className="button">Начать бесплатно <ArrowUpRight size={17}/></Link><a href="#features" className="button button-ghost">Узнать больше <ChevronRight size={17}/></a></div>
          <div className="hero-proof"><div className="avatar-stack"><i>G</i><i>T</i><i>K</i><i>+</i></div><div><strong>{memberCount}</strong><span>участников сообщества</span></div></div>
        </div>
        <div className="hero-art" aria-label="Игровая графика TRAK">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="art-glow"/>
          <div className="game-card card-back"><div className="card-top"><span>TRAK / ARENA</span><span className="live"><i/> LIVE</span></div><div className="fake-lines"><b/><b/><b/></div><div className="card-bottom">PLAYER STATUS <strong>READY</strong></div></div>
          <div className="game-card card-front"><div className="card-top"><span>PLAYER PROFILE</span><span>01 / 04</span></div><div className="player-symbol"><Gamepad2 size={62} strokeWidth={1.2}/></div><div className="player-name">YOUR NEXT<br/><em>LEVEL.</em></div><div className="xp-row"><span>EXPERIENCE</span><strong>LVL. 01</strong></div><div className="xp-track"><i/></div><div className="card-bottom"><span>TRAK MEMBER</span><span>● ONLINE</span></div></div>
          <div className="float-tag tag-one"><Trophy size={17}/> <span>NEW LEVEL<br/><b>UNLOCKED</b></span></div><div className="float-tag tag-two"><Zap size={17}/> PLAY YOUR WAY</div>
        </div>
      </section>
      <section className="stats container" id="community"><div><strong>{memberCount}</strong><span>Зарегистрировано</span></div><div><strong>24/7</strong><span>Доступ к профилю</span></div><div><strong>∞</strong><span>Новые возможности</span></div><div className="stats-note">СООБЩЕСТВО<br/>РАСТЁТ ВМЕСТЕ С ТОБОЙ <ArrowUpRight size={18}/></div></section>
      <section className="features container" id="features"><div className="section-heading"><div><div className="eyebrow">ПОЧЕМУ TRAK</div><h2>ТВОЯ ИГРА.<br/><span>ТВОИ ПРАВИЛА.</span></h2></div><p>Всё необходимое для твоей игровой идентичности — в одном пространстве.</p></div>
        <div className="feature-grid"><article className="feature-card"><div className="feature-icon"><Users/></div><span className="feature-number">01 / PROFILE</span><h3>Твой профиль</h3><p>Личный кабинет с именем пользователя, датой регистрации и настройками аккаунта.</p></article><article className="feature-card"><div className="feature-icon"><ShieldCheck/></div><span className="feature-number">02 / SECURITY</span><h3>Безопасный вход</h3><p>Регистрация и авторизация с подтверждением электронной почты через Supabase Auth.</p></article><article className="feature-card"><div className="feature-icon"><Trophy/></div><span className="feature-number">03 / COMMUNITY</span><h3>Своя команда</h3><p>Основа для будущих игровых групп, рейтингов, достижений и общения.</p></article></div>
      </section>
      <section className="cta container"><div><div className="eyebrow">ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ</div><h2>ГОТОВ ВОЙТИ<br/><span>В ИГРУ?</span></h2></div><Link href="/register" className="button">Создать аккаунт <ArrowUpRight/></Link><div className="cta-orb"/></section>
      <footer className="footer container"><Link href="/" className="brand"><span className="brand-mark"><Gamepad2 size={18}/></span>TRAK<span className="brand-dot">.</span></Link><span>© 2026 TRAK. Играй на своих условиях.</span><a href="mailto:support@trak.example">Поддержка</a></footer>
    </main>
  );
}