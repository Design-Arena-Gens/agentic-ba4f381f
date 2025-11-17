export const dynamic = "force-static";

const obituaryDetails = {
  fullName: "شادروان حاجیه خانم فاطمه سادات موسوی",
  honorific: "همسر مرحوم حاج سید رضا موسوی",
  bornYear: 1320,
  passedDate: "پنج‌شنبه ۲۵ اسفند ۱۴۰۲",
  ceremonyDate: "جمعه ۲۷ اسفند ۱۴۰۲ ساعت ۱۵",
  ceremonyLocation: "حسینیه اعظم نیاوران (خیابان شهید باهنر، نبش کوچه بهار)",
  burialLocation: "آرامستان بهشت زهرا، قطعه ۲۴۲، ردیف ۷، شماره ۱۸",
  family: "از طرف خانواده‌های موسوی، رضایی و سایر بستگان",
  qrNote:
    "برای مشاهده آلبوم خاطرات و ارسال پیام تسلیت می‌توانید از کد QR استفاده کنید.",
};

const verses = {
  top: "کل من علیها فان",
  middle: "انا لله و انا الیه راجعون",
};

const highlights = [
  "برگزاری آیین سوگواری با رعایت پروتکل‌های بهداشتی",
  "پخش زنده مراسم از طریق لینک درج‌شده در کد QR",
  "محیا بودن فضای ویژه بانوان و آقایان به صورت مجزا",
];

const contactInfo = [
  {
    label: "شماره تماس خانواده",
    value: "۰۹۱۲ ۳۴۵ ۶۷۸۹",
  },
  {
    label: "شماره تماس هماهنگی",
    value: "۰۲۱ ۲۲۳۳ ۴۴۵۵",
  },
];

const prayers = [
  "خداوند روح پاکش را غریق رحمت واسعه خویش فرماید.",
  "حضور سبز شما موجب تسلی خاطر بازماندگان خواهد بود.",
];

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-obsidian-900 via-obsidian-800 to-obsidian-900 px-4 py-16">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_20px_60px_rgba(8,7,16,0.6)] backdrop-blur-xl">
        <div className="absolute inset-0 bg-subtle-floral opacity-20" aria-hidden="true" />
        <div className="relative grid gap-12 px-8 py-14 md:grid-cols-[1.25fr_1fr] md:px-12 md:py-16">
          <section className="space-y-10">
            <header className="flex flex-col gap-3 text-center md:text-right">
              <span className="text-sm tracking-[0.5em] text-obsidian-200">
                {verses.top}
              </span>
              <h1 className="font-lora text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
                {obituaryDetails.fullName}
              </h1>
              <p className="text-base text-obsidian-200">
                {obituaryDetails.honorific}
              </p>
              <div className="mx-auto mt-4 h-px w-32 bg-gradient-to-r from-transparent via-obsidian-100 to-transparent md:mx-0" />
              <p className="mt-3 text-sm text-obsidian-200">
                {verses.middle}
              </p>
            </header>

            <div className="grid gap-6 text-sm text-obsidian-100 md:text-base">
              <DetailRow label="سال تولد" value={`${obituaryDetails.bornYear}`} />
              <DetailRow label="تاریخ بازگشت" value={obituaryDetails.passedDate} />
              <DetailRow label="زمان و مکان برگزاری آیین" value={`${obituaryDetails.ceremonyDate} \n${obituaryDetails.ceremonyLocation}`} multiline />
              <DetailRow label="محل خاکسپاری" value={obituaryDetails.burialLocation} />
            </div>

            <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-obsidian-100">
              <h2 className="font-lora text-lg text-white">نکات مراسم</h2>
              <ul className="list-disc space-y-2 pr-5 text-sm md:text-base">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="rounded-2xl border border-white/10 bg-obsidian-900/60 px-6 py-5 text-obsidian-100"
                >
                  <p className="text-xs uppercase tracking-[0.4em] text-obsidian-300">
                    {info.label}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {info.value}
                  </p>
                </div>
              ))}
            </div>

            <footer className="space-y-4 rounded-3xl border border-white/10 bg-gradient-to-r from-white/10 via-white/5 to-white/10 px-6 py-6 text-center text-sm text-obsidian-100 shadow-inner md:text-base">
              <p>{obituaryDetails.family}</p>
              {prayers.map((sentence) => (
                <p key={sentence}>{sentence}</p>
              ))}
            </footer>
          </section>

          <aside className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-white/10 bg-white/10 px-7 py-8">
            <div className="text-center">
              <div className="mx-auto mb-6 h-36 w-36 rounded-full border border-white/20 bg-gradient-to-br from-white/20 via-white/5 to-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.35)]" />
              <p className="text-xs tracking-[0.4em] text-obsidian-200">یادگار نیک</p>
              <p className="mt-3 text-lg font-lora text-white">
                به یاد مادری مهربان
              </p>
            </div>

            <blockquote className="relative rounded-3xl border border-white/10 bg-white/5 px-5 py-6 text-center text-sm text-obsidian-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:text-base">
              <span className="absolute -top-5 right-6 h-10 w-10 rounded-full bg-obsidian-900/70 text-3xl text-white/70">
                &ldquo;
              </span>
              <p className="leading-7">
                «مهربانی‌اش سایه‌ای بود بر سر تمام نزدیکان؛ امروز با دلی سرشار از ایمان به تقدیر الهی، بدرقه‌اش می‌کنیم.»
              </p>
            </blockquote>

            <div className="flex w-full flex-col items-center gap-3 rounded-2xl border border-dashed border-white/20 bg-black/30 px-6 py-6 text-center text-obsidian-100">
              <div className="grid place-items-center">
                <div className="h-28 w-28 rounded-xl border border-white/15 bg-[radial-gradient(circle,rgba(255,255,255,0.4)_0%,rgba(255,255,255,0.05)_70%)]" />
              </div>
              <p className="text-xs text-obsidian-300">
                اسکن کد QR برای ارسال پیام تسلیت و مشاهده آلبوم خاطرات
              </p>
              <p className="text-[13px] text-obsidian-200">{obituaryDetails.qrNote}</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

interface DetailRowProps {
  label: string;
  value: string;
  multiline?: boolean;
}

function DetailRow({ label, value, multiline = false }: DetailRowProps) {
  return (
    <div className="grid gap-2 rounded-2xl border border-white/5 bg-black/20 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      <span className="text-xs uppercase tracking-[0.45em] text-obsidian-300">
        {label}
      </span>
      <span className={`text-base text-white md:text-lg ${multiline ? "whitespace-pre-line" : ""}`}>
        {value}
      </span>
    </div>
  );
}
