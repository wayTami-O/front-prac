import Image from "next/image";
import { SiteHeader } from "@/components/layout/site-header";

const benefits = [
  {
    title: "Имидж и репутация",
    description:
      "Укрепление бренда как социально ответственной компании, заботящейся об экологии.",
    icon: "🌿",
  },
  {
    title: "Командообразование",
    description:
      "Совместная посадка леса — уникальный «тимбилдинг» на свежем воздухе.",
    icon: "🤝",
  },
  {
    title: "Экологический вклад",
    description:
      "Реальный вклад в восстановление лесов России и борьбу с климатическими изменениями.",
    icon: "🌍",
  },
];

const packages = [
  {
    title: "1 гектар",
    price: "100 000 ₽",
    badge: "Стартовый",
    features: [
      "Сертификат шефа 1 гектара",
      "Отметка в офисе",
      "Ежемесячные отчёты",
    ],
  },
  {
    title: "10 гектаров",
    price: "900 000 ₽",
    badge: "Популярно",
    features: [
      "Все преимущества 1 гектара",
      "Упоминание на сайте и в соцсетях",
      "Возможность расширить площадь",
      "Корпоративная посадка для сотрудников",
    ],
    accent: true,
  },
  {
    title: "100 гектаров",
    price: "8 000 000 ₽",
    badge: "Эксклюзивная зона",
    features: [
      "Все преимущества 10 гектаров",
      "Именной знак на территории",
      "PR-кампания в СМИ",
      "Ежегодная возможность «удалять гектар»",
    ],
  },
];

const partners = ["Sber Bank", "МТС", "VTB", "Google"];

export default function CompaniesPage() {
  return (
    <div className="min-h-screen bg-[#F5F8F3] text-foreground">
      <SiteHeader />
      <main className="flex flex-col gap-20 pb-20">
        <HeroSection />
        <BenefitsSection />
        <PackagesSection />
        <PartnersSection />
        <TestimonialSection />
        <ApplicationSection />
      </main>
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-[#B7E2AA] to-[#D9F0CC] py-16 text-center shadow-card">
      <div className="container space-y-4 px-4">
        <h1 className="text-3xl font-semibold text-foreground md:text-4xl">
          Корпоративное участие
        </h1>
        <p className="mx-auto max-w-3xl text-sm text-foreground/80 md:text-base">
          Экологическая ответственность как часть корпоративной культуры. Подарите
          сотрудникам и клиентам живой символ заботы об экологии.
        </p>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section className="container space-y-10 px-4 pt-12">
      <h2 className="text-center text-2xl font-semibold text-foreground md:text-3xl">
        Почему компаниям важно участвовать
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {benefits.map((benefit) => (
          <div
            key={benefit.title}
            className="flex flex-col gap-4 rounded-[24px] border border-[#D9E8D1] bg-white p-8 text-center shadow-soft"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E0F3D7] text-2xl text-[#4CAF50]">
              {benefit.icon}
            </span>
            <h3 className="text-lg font-semibold text-foreground">{benefit.title}</h3>
            <p className="text-sm text-muted">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PackagesSection() {
  return (
    <section className="container space-y-10 px-4">
      <h2 className="text-center text-2xl font-semibold text-foreground md:text-3xl">
        Форматы корпоративного участия
      </h2>
      <div className="grid gap-6 lg:grid-cols-3">
        {packages.map((pkg) => (
          <article
            key={pkg.title}
            className={`flex h-full flex-col gap-4 rounded-[28px] border border-[#E9D0C0] bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-card ${
              pkg.accent ? "border-[#F2994A] bg-[#FFF4EC]" : ""
            }`}
          >
            <span className="self-start rounded-full bg-[#FDE1CE] px-3 py-1 text-xs font-semibold text-[#C46721]">
              {pkg.badge}
            </span>
            <h3 className="text-xl font-semibold text-foreground">{pkg.title}</h3>
            <p className="text-2xl font-semibold text-[#F0672A]">{pkg.price}</p>
            <ul className="space-y-2 text-sm text-muted">
              {pkg.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F0672A]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={`mt-auto inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-white transition ${
                pkg.accent ? "bg-[#F0672A] hover:bg-[#d7581f]" : "bg-[#4CAF50] hover:bg-[#3E8F41]"
              }`}
            >
              Оставить заявку
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function PartnersSection() {
  return (
    <section className="bg-[#F8FBF5] py-12">
      <div className="container space-y-8 px-4 text-center">
        <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
          Наши корпоративные партнёры
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-8 text-lg font-semibold text-muted">
          {partners.map((partner) => (
            <span key={partner} className="rounded-xl border border-[#D9E8D1] px-6 py-3 shadow-soft">
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section className="container px-4">
      <div className="rounded-[28px] border border-[#D9E8D1] bg-white p-8 shadow-soft lg:flex lg:items-center lg:gap-8">
        <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full bg-[#E6F3EB] lg:mx-0">
          <Image
            src="/images/portret.jpg"
            alt="Иван Петров"
            fill
            className="object-cover"
          />
        </div>
        <div className="mt-6 space-y-3 text-sm text-muted lg:mt-0">
          <p>
            «Участие в программе шефства над лесом стало важной частью нашей корпоративной
            социальной ответственности. Сотрудники с большим энтузиазмом участвуют в посадках, а
            наши клиенты ценят нашу экологическую позицию.»
          </p>
          <p className="font-semibold text-foreground">
            Иван Петров<br />
            Директор по развитию, Газпромбанк
          </p>
        </div>
      </div>
    </section>
  );
}

function ApplicationSection() {
  return (
    <section className="container space-y-8 px-4">
      <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
        Оставьте заявку для компании
      </h2>
      <form className="grid gap-4 rounded-[28px] border border-[#D9E8D1] bg-white p-8 shadow-soft md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-muted">
          Название компании
          <input
            type="text"
            className="rounded-xl border border-stroke bg-[#F2F6ED] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#4CAF50]"
            placeholder="ООО «Пример»"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          ИНН
          <input
            type="text"
            className="rounded-xl border border-stroke bg-[#F2F6ED] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#4CAF50]"
            placeholder="7700000000"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Контактное лицо
          <input
            type="text"
            className="rounded-xl border border-stroke bg-[#F2F6ED] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#4CAF50]"
            placeholder="Иван Петров"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Должность
          <input
            type="text"
            className="rounded-xl border border-stroke bg-[#F2F6ED] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#4CAF50]"
            placeholder="Директор по развитию"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Телефон
          <input
            type="tel"
            className="rounded-xl border border-stroke bg-[#F2F6ED] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#4CAF50]"
            placeholder="+7 (999) 000-00-00"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Email
          <input
            type="email"
            className="rounded-xl border border-stroke bg-[#F2F6ED] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#4CAF50]"
            placeholder="company@forest.ru"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Интересующий формат участия
          <select className="rounded-xl border border-stroke bg-[#F2F6ED] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#4CAF50]">
            <option>1 гектар</option>
            <option>10 гектаров</option>
            <option>100 гектаров</option>
            <option>Индивидуальный проект</option>
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Выберите вариант
          <select className="rounded-xl border border-stroke bg-[#F2F6ED] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#4CAF50]">
            <option>Разовая посадка</option>
            <option>Постоянное шефство</option>
            <option>Корпоративное мероприятие</option>
          </select>
        </label>
        <label className="md:col-span-2 flex flex-col gap-2 text-sm text-muted">
          Комментарий
          <textarea
            rows={4}
            className="rounded-xl border border-stroke bg-[#F2F6ED] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[#4CAF50]"
            placeholder="Комментарий или вопросы"
          />
        </label>
        <div className="md:col-span-2 flex justify-center">
          <button
            type="submit"
            className="btn-primary inline-flex w-full max-w-xs justify-center bg-[#4CAF50] text-base hover:bg-[#3E8F41]"
          >
            Отправить заявку
          </button>
        </div>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-stroke bg-[#263320] py-10 text-sm text-white/80">
      <div className="container flex flex-col gap-6 md:flex-row md:justify-between">
        <div className="space-y-2">
          <p className="text-base font-semibold text-white">Деревья</p>
          <p>Посади лес, в который можно вернуться.</p>
          <p>© {new Date().getFullYear()} Деревья. Все права защищены.</p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-white">Контакты</p>
          <p>Email: info@derevya.ru</p>
          <p>Телефон: +7 (495) 123-45-67</p>
          <p>Адрес: Москва, ул. Лесная, д. 1</p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-white">Соцсети</p>
          <div className="flex gap-3">
            <span>VK</span>
            <span>Telegram</span>
            <span>YouTube</span>
          </div>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-white">Документы</p>
          <p>Политика конфиденциальности</p>
          <p>Пользовательское соглашение</p>
          <p>Оферта</p>
        </div>
      </div>
    </footer>
  );
}
