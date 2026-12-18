import { Target, Layers, Database, ShieldCheck } from "lucide-react";

export default function AboutPage({ t }) {
  return (
    <main className="page-container">
      <h1>{t.about.title}</h1>
      <div className="about-grid">
        <div className="about-card">
          <Target size={24} className="accent-icon" />
          <h3>{t.about.storyTitle}</h3>
          <p>
            Как геймер, я хочу находить лучшие игры, видеть примерные даты их
            обновлений, добавлять свои проекты в каталог и оставлять отзывы —
            всё в одном удобном месте.
          </p>
        </div>
        <div className="about-card">
          <Layers size={24} className="accent-icon" />
          <h3>Многостраничность</h3>
          <p>
            6 страниц с переходами через React Router: Главная, Каталог, Детали
            игры, Избранное, Обновления и Контакты.
          </p>
        </div>
        <div className="about-card">
          <Database size={24} className="accent-icon" />
          <h3>Живой API + CRUD</h3>
          <p>
            Подгрузка данных через fetch с резервным локальным списком,
            добавление, редактирование и удаление игр с сохранением в
            localStorage.
          </p>
        </div>
        <div className="about-card">
          <ShieldCheck size={24} className="accent-icon" />
          <h3>Мультиязычность и темы</h3>
          <p>
            Мгновенное переключение RU/EN и Тёмная/Светлая тема с иконками
            lucide-react.
          </p>
        </div>
      </div>
    </main>
  );
}
