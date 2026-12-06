import React from 'react';
import doctor from './assets/doctor.jpg';

const TEL = '+201000720303';
const LAND = '0224518745';
const WA = 'https://wa.me/201000720303';
const MAIL = 'info@drmohamedsafwat.com';

const CASES = [
  ['١', 'علاج البواسير بالليزر'],
  ['٢', 'علاج الشرخ الشرجي'],
  ['٣', 'علاج الناسور الشرجي'],
  ['٤', 'علاج الناسور العصعصي'],
  ['٥', 'أمراض الشرج'],
  ['٦', 'علاج الفتق'],
  ['٧', 'إزالة المرارة بالمنظار'],
];

const CREDS = [
  'ماجستير الجراحة العامة — كلية طب قصر العيني، جامعة القاهرة.',
  'بكالوريوس الطب والجراحة — كلية طب قصر العيني، جامعة القاهرة.',
  'المعادلة الأمريكية، ومعادلة المجلس الطبي بالولايات المتحدة وكندا.',
  'عضو جمعية دول البحر المتوسط لأمراض الشرج والمستقيم.',
  'عضو جمعية دول البحر المتوسط لأمراض الحوض.',
];

const ARTICLES = [
  'علامات شفاء البواسير',
  'الناسور الشعري — الناسور العصعصي',
  'أشكال الخراج في المؤخرة',
  'توسيع المخرج بعد عملية البواسير',
  'علاج ضيق المستقيم',
];

const BRANCHES = [
  ['جسر السويس (روكسي)', '٧٧ جسر السويس، بجوار إشارة روكسي، مصر الجديدة.', 'الأحد والثلاثاء والخميس', '٤ — ٨ مساءً'],
  ['مدينة نصر', '٥ شارع النصر، عمارات رابعة الاستثمارية، أعلى مطعم توم أند بصل.', 'السبت والإثنين والأربعاء', '٤ — ٨ مساءً'],
  ['مصر الجديدة', '١٥ شارع الخليفة المأمون أمام سوق العصر، و٣٢ شارع نزيه خليفة، المنتزه.', 'لم تُنشر على الموقع', 'بموعد سابق'],
  ['وسط البلد', '١٧ شارع قصر النيل، ميدان طلعت حرب.', 'لم تُنشر على الموقع', 'اسأل على التليفون'],
];

export function App() {
  return (
    <div className="j" dir="rtl" lang="ar">
      <a className="j-skip" href="#j-main">تجاوز إلى المحتوى</a>

      <header className="j-mast">
        <div className="j-mast-in">
          <p className="j-mast-name">د. محمد صفوت</p>
          <p className="j-mast-role">استشاري الجراحة العامة وجراحة المناظير وأمراض الشرج والمستقيم</p>
          <a className="j-mast-tel" href={'tel:' + TEL} dir="ltr">0100 072 0303</a>
        </div>
        <div className="j-mast-rule" aria-hidden="true" />
      </header>

      <main id="j-main">
        <section className="j-lead">
          <div className="j-lead-in">
            <div className="j-lead-a">
              <p className="j-kick">أمراض الشرج والمستقيم — القاهرة</p>
              <h1>
                جراحة الشرج والمستقيم
                <span className="j-h1-sub">بالليزر والمنظار</span>
              </h1>
              <p className="j-stand">
                البواسير والشرخ الشرجي والناسور الشرجي والعصعصي، والفتق، وحصوات المرارة — بالليزر والمنظار
                حسب الحالة. والمركز متخصص في أمراض الشرج والمستقيم، وله صفحة مستقلة لكل حالة من هذه الحالات.
              </p>
              <p className="j-stand j-stand-2">
                أربعة فروع في القاهرة، والكشف في فرعي روكسي ومدينة نصر من الرابعة إلى الثامنة مساءً.
              </p>
            </div>
            <figure className="j-plate">
              <img src={doctor} alt="د. محمد صفوت في غرفة الكشف" />
              <figcaption>د. محمد صفوت — صورة من موقع المركز.</figcaption>
              <dl className="j-card">
                <div><dt>موبايل وواتساب</dt><dd dir="ltr">0100 072 0303</dd></div>
                <div><dt>أرضي</dt><dd dir="ltr">02 2451 8745</dd></div>
                <div><dt>بريد</dt><dd dir="ltr">{MAIL}</dd></div>
              </dl>
            </figure>
          </div>
        </section>

        <section className="j-sec j-cases">
          <div className="j-sec-in">
            <div className="j-sec-head">
              <h2>الحالات</h2>
              <span className="j-sec-note">سبع حالات، كل واحدة لها صفحة على موقع المركز</span>
            </div>
            <ol className="j-contents">
              {CASES.map(([n, t]) => (
                <li key={n}>
                  <span className="j-c-n">{n}</span>
                  <span className="j-c-t">{t}</span>
                  <span className="j-c-lead" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="j-sec j-about">
          <div className="j-sec-in">
            <div className="j-sec-head">
              <h2>المؤهلات</h2>
              <span className="j-sec-note">كما هي منشورة على موقعه</span>
            </div>
            <div className="j-about-cols">
              <p className="j-drop">
                <span className="j-cap">د</span>
                محمد صفوت استشاري الجراحة العامة وجراحة المناظير وأمراض الشرج والمستقيم. حاصل على درجة
                الماجستير في الجراحة العامة من كلية طب قصر العيني، جامعة القاهرة، وعلى بكالوريوس الطب
                والجراحة من الكلية نفسها.
              </p>
              <ul className="j-creds">
                {CREDS.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="j-sec j-articles">
          <div className="j-sec-in">
            <div className="j-sec-head">
              <h2>من مقالات المركز</h2>
              <span className="j-sec-note">عناوين منشورة على موقعه</span>
            </div>
            <ul className="j-arts">
              {ARTICLES.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </section>

        <section className="j-sec j-hours">
          <div className="j-sec-in">
            <div className="j-sec-head">
              <h2>الفروع والمواعيد</h2>
              <span className="j-sec-note">الحجز بالتليفون أو واتساب</span>
            </div>
            <table className="j-table">
              <thead>
                <tr>
                  <th scope="col">الفرع</th>
                  <th scope="col">العنوان</th>
                  <th scope="col">الأيام</th>
                  <th scope="col">المواعيد</th>
                </tr>
              </thead>
              <tbody>
                {BRANCHES.map(([n, a, d, t]) => (
                  <tr key={n}>
                    <th scope="row">{n}</th>
                    <td>{a}</td>
                    <td className={d.startsWith('لم') ? 'j-unp' : ''}>{d}</td>
                    <td className={t === 'اسأل على التليفون' ? 'j-unp' : ''}>{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="j-note">
              فرعا مصر الجديدة ووسط البلد منشور لهما العنوان فقط، من غير أيام ولا ساعات — فالتليفون هو الطريق
              الوحيد لتحديد ميعاد فيهما.
            </p>
            <div className="j-cta">
              <a className="j-btn" href={'tel:' + TEL}>اتصل <span dir="ltr">0100 072 0303</span></a>
              <a className="j-btn j-btn-2" href={WA} target="_blank" rel="noreferrer">واتساب</a>
              <span className="j-land" dir="ltr">{LAND}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="j-foot">
        <div className="j-foot-in">
          <p className="j-foot-name">د. محمد صفوت — جراحة عامة ومناظير وأمراض الشرج والمستقيم</p>
          <p className="j-foot-line">تصميم عرض غير رسمي. البيانات والصور من الموقع الرسمي للمركز.</p>
        </div>
      </footer>
    </div>
  );
}
