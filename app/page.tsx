"use client";

import { useState } from "react";

const uses = [
  ["01", "Анализ участка", "Собирает фотографии, топоплан, анкету и исследования в паспорт участка: условия, риски, возможности и список недостающих данных.", "Фото · топоплан · ТЗ"],
  ["02", "Концепция и зонирование", "Предлагает несколько сценариев территории и сравнивает их по стоимости, приватности, уходу и удобству.", "3–5 вариантов"],
  ["03", "Визуальные направления", "Создаёт атмосферные концепты сада, варианты материалов, сезонные состояния и идеи отдельных зон по фотографии.", "ImageGen"],
  ["04", "Ассортимент растений", "Формирует предварительную палитру по климату, почве, свету, декоративности и требуемому уровню ухода.", "Таблица + замены"],
  ["05", "Сметы и закупки", "Объединяет прайсы питомников, сопоставляет позиции, рассчитывает резерв, доставку и бюджетные сценарии.", "Excel · CSV"],
  ["06", "Документация", "Готовит пояснительные записки, ведомости, коммерческие предложения, презентации и регламенты ухода.", "DOCX · PDF · PPTX"],
  ["07", "Работа с клиентом", "Превращает встречи и переписку в протоколы, списки правок, вопросы на согласование и понятные письма.", "Меньше рутины"],
  ["08", "Сопровождение сада", "Создаёт календарь сезонных работ, карточки растений, журнал осмотров и инструкции для садовника.", "После сдачи"],
];

const skills = [
  ["imagegen", "Концепты и редактирование фотографий"],
  ["spreadsheets", "Сметы, ведомости, прайсы, графики"],
  ["documents", "ТЗ, записки, регламенты, предложения"],
  ["presentations", "Альбомы концепций для заказчика"],
  ["pdf", "Сборка и разбор проектных PDF"],
  ["visualize", "Схемы, матрицы и интерактивные сравнения"],
  ["browser", "Поиск и работа с сайтами поставщиков"],
  ["sites", "Калькуляторы и клиентские порталы"],
];

const agents = [
  ["Аналитик участка", "рельеф, инсоляция, ограничения"],
  ["Специалист по посадкам", "ассортимент, совместимость, сезонность"],
  ["Сметчик", "объёмы, цены, закупки, бюджет"],
  ["Визуальный дизайнер", "направления и варианты атмосферы"],
  ["Редактор документации", "единый комплект для клиента"],
  ["Контролёр качества", "противоречия и пропущенные требования"],
];

const promptText = "Изучи фотографии, топоплан и анкету заказчика. Составь паспорт участка: условия, ограничения, возможности, недостающие данные и вопросы до начала эскизного проектирования. Не придумывай отсутствующие размеры и отметки.";

export default function Home() {
  const [copied, setCopied] = useState(false);

  async function copyPrompt() {
    await navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main>
      <header className="nav shell">
        <a className="brand" href="#top" aria-label="В начало"><span>LD</span> Codex × Landscape</a>
        <nav aria-label="Навигация">
          <a href="#practice">Применение</a><a href="#skills">Скиллы</a><a href="#agents">Команда</a><a href="#start">Как начать</a>
        </nav>
      </header>

      <section className="hero shell" id="top">
        <div className="eyebrow"><i /> Практический гид · 2026</div>
        <h1>Codex для<br /><em>ландшафтного дизайна</em></h1>
        <div className="hero-bottom">
          <p>Не замена проектировщику и CAD-системе, а рабочая среда для анализа, вариантов, таблиц, визуальных концепций и проектной документации.</p>
          <a className="round-link" href="#practice" aria-label="Перейти к сценариям">↓</a>
        </div>
        <div className="terrain" aria-hidden="true"><span /><span /><span /><b>анализ</b><b>концепция</b><b>документы</b></div>
      </section>

      <section className="intro shell">
        <p className="section-no">00 / Главное</p>
        <blockquote>Наибольшая отдача — не в «автоматическом проектировании сада», а в сокращении ручной работы <em>вокруг проекта.</em></blockquote>
        <div className="stats"><div><strong>8</strong><span>практических сценариев</span></div><div><strong>5</strong><span>собственных скиллов для старта</span></div><div><strong>1</strong><span>связный проектный процесс</span></div></div>
      </section>

      <section className="section shell" id="practice">
        <div className="section-head"><div><p className="section-no">01 / Возможности</p><h2>От первого выезда<br />до ухода за садом</h2></div><p>Codex особенно полезен там, где нужно соединить много разнородных материалов и быстро получить проверяемый результат.</p></div>
        <div className="use-grid">{uses.map(([n, title, text, tag]) => <article className="use-card" key={n}><div><span>{n}</span><small>{tag}</small></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="flow-band">
        <div className="shell"><p className="section-no light">02 / Практика</p><h2>Один материал<br />работает <em>несколько раз</em></h2><div className="flow">{["Исходники", "Анализ", "Концепция", "Ведомости", "Презентация", "Смета"].map((x,i)=><div key={x}><span>0{i+1}</span><b>{x}</b>{i<5&&<i>→</i>}</div>)}</div><p className="flow-note">При изменении концепции связанные документы можно обновить последовательно — без повторного переноса данных вручную.</p></div>
      </section>

      <section className="section shell prompt-section">
        <div><p className="section-no">03 / Пример задания</p><h2>Начните с паспорта участка</h2><p className="muted">Хорошее задание задаёт источники, формат результата и запрещает додумывать отсутствующие факты.</p></div>
        <div className="prompt-card"><div className="prompt-top"><span>ПРОМПТ / SITE ANALYSIS</span><button onClick={copyPrompt}>{copied ? "Скопировано" : "Копировать"}</button></div><p>«{promptText}»</p></div>
      </section>

      <section className="section shell" id="skills">
        <div className="section-head"><div><p className="section-no">04 / Готовые инструменты</p><h2>Скиллы, которые уже<br />можно применять</h2></div><p>Специализированного официального Landscape Design Skill пока нет, но рабочий процесс хорошо собирается из универсальных скиллов.</p></div>
        <div className="skills-list">{skills.map(([name, desc],i)=><div key={name}><span>{String(i+1).padStart(2,"0")}</span><code>{name}</code><p>{desc}</p><b>↗</b></div>)}</div>
        <div className="custom-skills"><h3>Что стоит создать под свою практику</h3><div>{[["site-analysis","Паспорт участка и риски"],["planting-designer","Предварительный ассортимент"],["nursery-price-comparator","Сравнение питомников"],["landscape-estimator","Смета и объёмы"],["garden-care-plan","Календарь ухода"]].map(([a,b])=><article key={a}><code>{a}</code><p>{b}</p></article>)}</div></div>
      </section>

      <section className="agents section" id="agents"><div className="shell"><div className="section-head"><div><p className="section-no light">05 / Субагенты</p><h2>Проектная команда<br />внутри одной задачи</h2></div><p>Для большого объекта независимые части можно поручить нескольким агентам параллельно, а итог собрать в единый комплект.</p></div><div className="agent-grid">{agents.map(([a,b],i)=><article key={a}><span>0{i+1}</span><div className="avatar">{a.split(" ").map(x=>x[0]).join("")}</div><h3>{a}</h3><p>{b}</p></article>)}</div><p className="agent-note">Субагенты полезны для действительно независимых частей работы и расходуют больше ресурсов. Для одного письма или небольшой таблицы достаточно одного агента.</p></div></section>

      <section className="limits shell section">
        <div><p className="section-no">06 / Ответственность</p><h2>Где необходима<br />проверка специалиста</h2></div>
        <div className="limits-grid"><article className="yes"><span>CODEx — ХОРОШО</span><ul><li>структурирует исходники</li><li>сравнивает варианты и прайсы</li><li>готовит черновики документов</li><li>создаёт концептуальные изображения</li><li>находит противоречия и пробелы</li></ul></article><article className="no"><span>ПРОВЕРИТЬ ЧЕЛОВЕКУ</span><ul><li>геодезические отметки и уклоны</li><li>дренаж и инженерные решения</li><li>зимостойкость и инвазивность</li><li>реальные размеры на визуализациях</li><li>наличие, цены и нормы</li></ul></article></div>
      </section>

      <section className="start" id="start"><div className="shell"><p className="section-no light">07 / Первый эксперимент</p><h2>Возьмите один<br />небольшой реальный объект</h2><div className="starter-grid"><div><h3>Дайте Codex</h3><ul><li>10–20 фотографий</li><li>топоплан или схему</li><li>анкету заказчика</li><li>регион и бюджет</li><li>ведомость или прайс</li></ul></div><div><h3>Закажите последовательно</h3><ol><li>Паспорт участка</li><li>Три направления концепции</li><li>Предварительный ассортимент</li><li>Сравнительную смету</li><li>Презентацию заказчику</li><li>Календарь ухода</li></ol></div></div><div className="final-line"><p>Результат — меньше рутины,<br />больше времени на проектирование.</p><a href="#top">Наверх ↑</a></div></div></section>

      <footer className="shell"><span>Codex × Landscape Design</span><span>Практический обзор возможностей</span><span>2026</span></footer>
    </main>
  );
}
