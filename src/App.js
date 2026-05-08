import { useState, useEffect, useRef, useCallback } from "react";

const ALL_DISHES = [
  {code:"A1",name:"Пекинская утка",cat:"A"},
  {code:"A2",name:"Чон Чин запечённая рыба на огне",cat:"A"},
  {code:"A3",name:"Живая рыба в томатном средне-остром соусе",cat:"A"},
  {code:"A04",name:"Жареная рыба лента в сладком соусе",cat:"A"},
  {code:"A5",name:"Кальмары с овощами под соусом",cat:"A"},
  {code:"A6",name:"Мидии с имбирём и луком",cat:"A"},
  {code:"A8",name:"Тушёный говяжий хвост с брокколи",cat:"A"},
  {code:"A12",name:"Китайская рыба в особом соусе",cat:"A"},
  {code:"A13",name:"Живая рыба с маринованными овощами",cat:"A"},
  {code:"A17",name:"Домашняя курица в остром соусе",cat:"A"},
  {code:"A18",name:"Жареная курочка с особым арахисом",cat:"A"},
  {code:"A20",name:"Жареное филе курицы с бобами",cat:"A"},
  {code:"A24",name:"Жареная утка соломкой",cat:"A"},
  {code:"A25",name:"Тушёная говядина с помидорами",cat:"A"},
  {code:"A29",name:"Дапан из говяжьих ножек",cat:"A"},
  {code:"A30",name:"Говяжий шашлык с картофельной соломкой",cat:"A"},
  {code:"A31",name:"Говядина и шпинат с блинчиками в соусе",cat:"A"},
  {code:"A32",name:"Рёбрышки в особенном китайском соусе",cat:"A"},
  {code:"A33",name:"Шашлык из баранины с зирой на шпажках",cat:"A"},
  {code:"A34",name:"Кролик с красным и зелёным перцем",cat:"A"},
  {code:"C1",name:"Ассорти мясное",cat:"C"},
  {code:"C2",name:"Говядина с требухой",cat:"C"},
  {code:"C4",name:"Варёная говядина в остром соусе",cat:"C"},
  {code:"C5",name:"Ароматная говядина",cat:"C"},
  {code:"C6",name:"Салат из требухи в кисло-остром соусе",cat:"C"},
  {code:"C7",name:"Язык в кисло-остром соусе",cat:"C"},
  {code:"C9",name:"Говядина в кисло-остром соусе",cat:"C"},
  {code:"C10",name:"Говядина с огурцами",cat:"C"},
  {code:"C13",name:"Сёмга (сашими)",cat:"C"},
  {code:"C14",name:"Кешью с кунжутом",cat:"C"},
  {code:"C15",name:"Домашняя холодная курица с соусом",cat:"C"},
  {code:"C22",name:"Варёная утка",cat:"C"},
  {code:"C24",name:"Домашняя курица в средне-остром соусе",cat:"C"},
  {code:"C25",name:"Домашняя курица в пряно-остром соусе",cat:"C"},
  {code:"C27",name:"Чёрные яйца с зелёным перцем",cat:"C"},
  {code:"C28",name:"Тофу с яйцом на пару",cat:"C"},
  {code:"C29",name:"Перец барбекю баклажан",cat:"C"},
  {code:"C31",name:"Чёрная фунчоза в кисло-остром соусе",cat:"C"},
  {code:"C32",name:"Крахмал в кисло-остром соусе",cat:"C"},
  {code:"C33",name:"Огурцы и помидоры в чесночном соусе",cat:"C"},
  {code:"C35",name:"Морская капуста в кисло-остром соусе",cat:"C"},
  {code:"C36",name:"Баклажан в чесночном соусе",cat:"C"},
  {code:"C37",name:"Огурцы в сладком соевом соусе",cat:"C"},
  {code:"C38",name:"Грибной салат в кислом соусе",cat:"C"},
  {code:"C41",name:"Маш в кисло-остром соусе",cat:"C"},
  {code:"C42",name:"Шпинат с фунчозой",cat:"C"},
  {code:"C44",name:"Огурцы в чесночном соусе",cat:"C"},
  {code:"C46",name:"Салат из брокколи",cat:"C"},
  {code:"C47",name:"Салат из чёрных грибов",cat:"C"},
  {code:"C48/1",name:"Салат из кабачков",cat:"C"},
  {code:"C49",name:"Шпинат в имбирном соусе",cat:"C"},
  {code:"C50",name:"Тофу с зелёным луком",cat:"C"},
  {code:"C51",name:"Салат из спаржи",cat:"C"},
  {code:"C53",name:"Салат шпинат с арахисом",cat:"C"},
  {code:"C56",name:"Салат из моркови, морской капусты и фунчозы",cat:"C"},
  {code:"C57",name:"Салат из огурцов",cat:"C"},
  {code:"C62",name:"Салат из утки",cat:"C"},
  {code:"C64",name:"Салат из свежих овощей",cat:"C"},
  {code:"C65",name:"Салат из свежих фруктов",cat:"C"},
  {code:"C70",name:"Острая курица без соуса с зеленью",cat:"C"},
  {code:"C72",name:"Холодная говядина",cat:"C"},
  {code:"C82",name:"Медуза в кисло-чесночном соусе",cat:"C"},
  {code:"D1/1",name:"Варёные обычные креветки с соусом",cat:"D"},
  {code:"D1/2",name:"Варёные тигровые креветки с соусом",cat:"D"},
  {code:"D2/1",name:"Тигровые креветки (малые)",cat:"D"},
  {code:"D2/2",name:"Тигровые креветки (большие)",cat:"D"},
  {code:"D06",name:"Варёные тигровые креветки в особом китайском соусе",cat:"D"},
  {code:"D3/1",name:"Жареные обычные креветки с хрустящим перцем",cat:"D"},
  {code:"D3/2",name:"Жареные тигровые креветки с хрустящим перцем",cat:"D"},
  {code:"D4",name:"Морские гребешки с икрой",cat:"D"},
  {code:"D5/1",name:"Обычные креветки с солью и перцем",cat:"D"},
  {code:"D5/2",name:"Тигровые креветки с солью и перцем",cat:"D"},
  {code:"D7",name:"Креветки на жаровне",cat:"D"},
  {code:"D8",name:"Очищенные креветки с овощами",cat:"D"},
  {code:"D9",name:"Креветки в кисло-сладком соусе",cat:"D"},
  {code:"D10/1",name:"Жареные обычные креветки (Ганьго)",cat:"D"},
  {code:"D10/2",name:"Жареные тигровые креветки (Ганьго)",cat:"D"},
  {code:"D13",name:"Хрустящие очищенные креветки",cat:"D"},
  {code:"D16",name:"Королевские креветки на пару в чесночном соусе",cat:"D"},
  {code:"D17",name:"Осьминоги с луком в имбирном соусе",cat:"D"},
  {code:"D18",name:"Креветки с брокколи",cat:"D"},
  {code:"E03",name:"Жареные рыбки горбыль с острым хрустящим перцем",cat:"E"},
  {code:"E4",name:"Пряная варёная рыба (острая)",cat:"E"},
  {code:"E5",name:"Рыба на пару",cat:"E"},
  {code:"E6",name:"Судак в кисло-сладком соусе без костей",cat:"E"},
  {code:"E7",name:"Филе рыбы в кисло-сладком соусе",cat:"E"},
  {code:"E8",name:"Судак в кисло-остром соусе без костей",cat:"E"},
  {code:"E9",name:"Филе рыбы с ананасом",cat:"E"},
  {code:"E10",name:"Филе рыбы в кисло-остром соусе",cat:"E"},
  {code:"E11",name:"Кусочки рыбы с перцем",cat:"E"},
  {code:"E18/1",name:"Осётр на пару целиком",cat:"E"},
  {code:"E18/2",name:"Рыба на пару целиком + остро-кислый суп",cat:"E"},
  {code:"E19",name:"Жареные щупальцы кальмара",cat:"E"},
  {code:"E21",name:"Судак в остром соусе",cat:"E"},
  {code:"E22",name:"Живая рыба с золотыми грибами и фунчозой",cat:"E"},
  {code:"F01",name:"Жареная говядина с грибами шимиджи",cat:"F"},
  {code:"F5",name:"Жареная говядина с острым перцем",cat:"F"},
  {code:"F7",name:"Говядина варёная в остром соусе (горячее)",cat:"F"},
  {code:"F8",name:"Тушёные говяжьи ножки с перепелиным яйцом",cat:"F"},
  {code:"F10",name:"Говядина на жаровне",cat:"F"},
  {code:"F11",name:"Говядина с чёрным перцем на жаровне",cat:"F"},
  {code:"F12",name:"Жареная говядина с сельдереем",cat:"F"},
  {code:"F13",name:"Говядина с овощами",cat:"F"},
  {code:"F15",name:"Жареная говядина с грибами",cat:"F"},
  {code:"F16",name:"Жареная говядина с зелёным острым перцем",cat:"F"},
  {code:"F17",name:"Говядина с зирой",cat:"F"},
  {code:"F18",name:"Говядина с имбирём и луком",cat:"F"},
  {code:"F19",name:"Жареная говядина со стрелками чеснока",cat:"F"},
  {code:"F20",name:"Говядина с чёрными грибами",cat:"F"},
  {code:"F23",name:"Жареная говядина с зелёным перцем",cat:"F"},
  {code:"F26",name:"Говядина нарезанная соломкой с острым перцем",cat:"F"},
  {code:"F27",name:"Говядина с капустой и фунчозой",cat:"F"},
  {code:"F28",name:"Жареная говядина с рисовыми палочками в чёрном перце",cat:"F"},
  {code:"F29",name:"Жареная говядина с блинчиками",cat:"F"},
  {code:"F30",name:"Жареная цветная капуста с мясом",cat:"F"},
  {code:"F32",name:"Говядина нарезанная соломкой с зелёным перцем",cat:"F"},
  {code:"F36",name:"Говядина тушёная с картофелем по-домашнему",cat:"F"},
  {code:"F37",name:"Требуха с кинцаем",cat:"F"},
  {code:"F38",name:"Говядина с соломкой в соевом соусе",cat:"F"},
  {code:"F53",name:"Тофу на пару с фаршем",cat:"F"},
  {code:"F54",name:"Кишки говяжьи с перцем в казане под огнём",cat:"F"},
  {code:"F55",name:"Жареная говядина со спаржей",cat:"F"},
  {code:"F56",name:"Кишки говяжьи с сельдереем (острое)",cat:"F"},
  {code:"F63",name:"Говяжья требуха с красным и зелёным перцем и сельдереем",cat:"F"},
  {code:"G1",name:"Бараньи рёбра в кляре",cat:"G"},
  {code:"G6",name:"Баранина на жаровне",cat:"G"},
  {code:"G7",name:"Баранина с блинчиками",cat:"G"},
  {code:"G8",name:"Жареная баранина с китайским ямсом",cat:"G"},
  {code:"G10",name:"Жареная почка баранины с зирой",cat:"G"},
  {code:"G11",name:"Жареные почки баранины (острые)",cat:"G"},
  {code:"G12",name:"Баранина с зелёным перцем",cat:"G"},
  {code:"G13",name:"Баранина с капустой и фунчозой",cat:"G"},
  {code:"G14",name:"Баранина с луком",cat:"G"},
  {code:"G15",name:"Варёные бараньи рёбра",cat:"G"},
  {code:"G19",name:"Бараньи рёбрышки по-монгольски",cat:"G"},
  {code:"H4",name:"Дапанджи",cat:"H"},
  {code:"H5",name:"Тушёная курица с грибами и фунчозой",cat:"H"},
  {code:"H7",name:"Филе курицы на жаровне",cat:"H"},
  {code:"H8",name:"Жареное филе утки соломкой с имбирём",cat:"H"},
  {code:"H9",name:"Курица в кисло-сладком соусе",cat:"H"},
  {code:"H10",name:"Курица в кисло-остром соусе",cat:"H"},
  {code:"H11",name:"Филе курицы с грибами",cat:"H"},
  {code:"H12",name:"Филе курицы по Гунбао",cat:"H"},
  {code:"H16",name:"Дапанджи из домашней курицы",cat:"H"},
  {code:"H32",name:"Курица с красным и зелёным перцем, лимоном и сельдереем",cat:"H"},
  {code:"I1",name:"Фунчоза на жаровне (без мяса)",cat:"I"},
  {code:"I2",name:"Жареная картошка с перцем на огне (Ганьго)",cat:"I"},
  {code:"I3",name:"Жареная цветная капуста (без мяса)",cat:"I"},
  {code:"I4",name:"Жареный джандо",cat:"I"},
  {code:"I7",name:"Жареный баклажан в соевом соусе",cat:"I"},
  {code:"I13",name:"Тофу в остром соусе",cat:"I"},
  {code:"I16",name:"Тофу по-домашнему",cat:"I"},
  {code:"I17",name:"Помидоры с яйцом",cat:"I"},
  {code:"I19",name:"Джусай с яйцом",cat:"I"},
  {code:"I20",name:"Яйцо на пару",cat:"I"},
  {code:"I21",name:"Маш с джусаем",cat:"I"},
  {code:"I23",name:"Жареный ямс с чёрными грибами",cat:"I"},
  {code:"I24",name:"Жареный зелёный лук с чёрными грибами",cat:"I"},
  {code:"I25",name:"Жареный сельдерей с кешью",cat:"I"},
  {code:"I28",name:"Хрустящий баклажан в кисло-сладком соусе",cat:"I"},
  {code:"I32",name:"Жареный Дун Гуа (китайская редька)",cat:"I"},
  {code:"I33",name:"Фасоль с баклажаном",cat:"I"},
  {code:"I34",name:"Жареная фасоль с красным перцем",cat:"I"},
  {code:"I36",name:"Жареный баклажан с перцем",cat:"I"},
  {code:"I37",name:"Жареная капуста",cat:"I"},
  {code:"I39",name:"Жареная капуста в кисло-остром соусе",cat:"I"},
  {code:"I40",name:"Картофель соломкой в кисло-остром соусе",cat:"I"},
  {code:"I42",name:"Жареные брокколи с чесноком",cat:"I"},
  {code:"I44/1",name:"Салат-латук в чесночном соусе (вар.1)",cat:"I"},
  {code:"I44/2",name:"Салат-латук в чесночном соусе (вар.2)",cat:"I"},
  {code:"I45/1",name:"Китайская листовая капуста в чесночном соусе (вар.1)",cat:"I"},
  {code:"I45/2",name:"Китайская листовая капуста в чесночном соусе (вар.2)",cat:"I"},
  {code:"I49",name:"Цветная капуста в кляре",cat:"I"},
  {code:"I50",name:"Грибы в кляре (вешенки)",cat:"I"},
  {code:"I51",name:"Жареные китайские грибы шимиджи",cat:"I"},
  {code:"J1",name:"Pimple Soup (суп с клёцками)",cat:"J"},
  {code:"J2",name:"Овощной суп",cat:"J"},
  {code:"J3",name:"Кисло-острый суп с говядиной",cat:"J"},
  {code:"J7",name:"Суп с говяжьим фаршем и крахмалом",cat:"J"},
  {code:"J8",name:"Суп из морского гребешка",cat:"J"},
  {code:"J9",name:"Суп из грибов сморчки и куриного мяса",cat:"J"},
  {code:"J11",name:"Утиный суп с китайскими грибами",cat:"J"},
  {code:"J12",name:"Суп из проса с шариками из креветок",cat:"J"},
  {code:"K1",name:"Ассорти фруктовое",cat:"K"},
  {code:"K2",name:"Банан в карамели",cat:"K"},
  {code:"K3",name:"Яблоки в карамели",cat:"K"},
  {code:"K4",name:"Ананас в карамели",cat:"K"},
  {code:"K6",name:"Рисовые шарики с кунжутом",cat:"K"},
  {code:"K8",name:"Суп с кукурузой",cat:"K"},
  {code:"L1",name:"Суп из помидоров и лапши",cat:"L"},
  {code:"L2",name:"Суп лапша (не острый)",cat:"L"},
  {code:"L3",name:"Кислый суп лапша",cat:"L"},
  {code:"L4",name:"Острая лапша",cat:"L"},
  {code:"L6",name:"Лепёшка",cat:"L"},
  {code:"L7",name:"Фри",cat:"L"},
  {code:"L9",name:"Жареная рисовая лапша с овощами",cat:"L"},
  {code:"L10",name:"Пампушка",cat:"L"},
  {code:"L11",name:"Жареный рис с морепродуктами",cat:"L"},
  {code:"L12",name:"Жареный рис с яйцом",cat:"L"},
  {code:"L13",name:"Рис",cat:"L"},
  {code:"L15",name:"Китайские пельмени Цзяоцзы",cat:"L"},
  {code:"L15/1",name:"Пельмени Цзяоцзы с говядиной и джусаем",cat:"L"},
  {code:"M1",name:"Чунцинский Маосюэван",cat:"M"},
];

const CATS = [
  {val:"all",label:"Все категории"},
  {val:"A",label:"A — Основные блюда"},
  {val:"C",label:"C — Холодные закуски"},
  {val:"D",label:"D — Морепродукты (креветки)"},
  {val:"E",label:"E — Рыба горячая"},
  {val:"F",label:"F — Говядина"},
  {val:"G",label:"G — Баранина"},
  {val:"H",label:"H — Птица"},
  {val:"I",label:"I — Овощи"},
  {val:"J",label:"J — Супы"},
  {val:"K",label:"K — Десерты"},
  {val:"L",label:"L — Лапша/Рис"},
  {val:"M",label:"M — Спец"},
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length-1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function getFiltered(cat) {
  return cat === "all" ? [...ALL_DISHES] : ALL_DISHES.filter(d => d.cat === cat);
}

// ── CARDS ──
function CardsMode({ deck }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [localDeck, setLocalDeck] = useState(() => shuffle(deck));

  useEffect(() => { setLocalDeck(shuffle(deck)); setIdx(0); setFlipped(false); }, [deck]);

  const d = localDeck[idx] || localDeck[0];
  if (!d) return null;

  const next = () => { setIdx(i => (i+1) % localDeck.length); setFlipped(false); };
  const prev = () => { setIdx(i => (i-1+localDeck.length) % localDeck.length); setFlipped(false); };

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <span style={{fontSize:13,color:"#636366"}}>{idx+1} / {localDeck.length}</span>
        <button onClick={() => { setLocalDeck(shuffle(deck)); setIdx(0); setFlipped(false); }} style={styles.btnGhost}>Перемешать</button>
      </div>

      <div onClick={() => setFlipped(f => !f)} style={{...styles.card, background: flipped ? "#e8f1fb" : "#fff", cursor:"pointer", userSelect:"none"}}>
        <div style={{fontSize:40,fontWeight:600,letterSpacing:-1,marginBottom:10}}>{d.code}</div>
        {!flipped && <div style={{fontSize:13,color:"#aeaeb2"}}>нажми, чтобы увидеть название</div>}
        {flipped && <div style={{fontSize:18,fontWeight:500,marginTop:6,lineHeight:1.3}}>{d.name}</div>}
        {flipped && <div style={{fontSize:12,color:"#636366",marginTop:8,padding:"3px 10px",background:"#e5e5ea",borderRadius:20}}>Категория: {d.cat}</div>}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <button onClick={prev} style={styles.navBtn}>← Назад</button>
        <button onClick={next} style={styles.navBtn}>Вперёд →</button>
      </div>
    </div>
  );
}

// ── QUIZ ──
function buildQuestion(d, pool) {
  const type = Math.random() < 0.5 ? "code2name" : "name2code";
  const others = shuffle(pool.filter(x => x.code !== d.code)).slice(0, 3);
  const opts = shuffle([d, ...others]);
  return { d, type, opts };
}

function QuizMode({ deck }) {
  const [quizDeck, setQuizDeck] = useState(() => shuffle(deck));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [q, setQ] = useState(null);

  const buildQ = useCallback((deck, i) => {
    if (i < deck.length) setQ(buildQuestion(deck[i], deck));
  }, []);

  useEffect(() => {
    const d = shuffle(deck);
    setQuizDeck(d); setIdx(0); setScore(0); setChosen(null);
    if (d.length) setQ(buildQuestion(d[0], d));
  }, [deck]);

  const restart = () => {
    const d = shuffle(deck);
    setQuizDeck(d); setIdx(0); setScore(0); setChosen(null);
    if (d.length) setQ(buildQuestion(d[0], d));
  };

  const check = (opt) => { if (chosen) return; setChosen(opt.code); if (opt.code === q.d.code) setScore(s => s+1); };

  const next = () => {
    const ni = idx + 1;
    setIdx(ni); setChosen(null);
    buildQ(quizDeck, ni);
  };

  const done = idx >= quizDeck.length;
  const pct = quizDeck.length ? Math.round(score / quizDeck.length * 100) : 0;
  const barPct = idx > 0 ? Math.round(score / idx * 100) : 0;

  return (
    <div>
      <div style={{fontSize:13,color:"#636366",marginBottom:6}}>
        {done ? "Тест завершён!" : `Вопрос ${idx+1} из ${quizDeck.length} | Правильных: ${score}`}
      </div>
      <div style={{height:4,background:"#e5e5ea",borderRadius:4,marginBottom:14}}>
        <div style={{height:4,background:"#34c759",borderRadius:4,width:(done?pct:barPct)+"%",transition:"width .3s"}}/>
      </div>

      {!done && q && (
        <>
          <div style={{fontSize:17,fontWeight:500,marginBottom:14,lineHeight:1.4}}>
            {q.type === "code2name" ? `Что это за блюдо? Код: ${q.d.code}` : `Какой код у: «${q.d.name}»?`}
          </div>
          <div style={{display:"grid",gap:8}}>
            {q.opts.map(opt => {
              const label = q.type === "code2name" ? opt.name : opt.code;
              let bg = "#fff", border = "#d1d1d6", color = "#1c1c1e";
              if (chosen) {
                if (opt.code === q.d.code) { bg="#e8f8ed"; border="#34c759"; }
                else if (opt.code === chosen) { bg="#fff0ef"; border="#ff3b30"; }
              }
              return (
                <button key={opt.code} onClick={() => check(opt)}
                  style={{...styles.optBtn, background:bg, borderColor:border, color,
                    fontSize: q.type === "name2code" ? 18 : 14,
                    fontWeight: q.type === "name2code" ? 600 : 400}}>
                  {label}
                </button>
              );
            })}
          </div>
          {chosen && (
            <div style={{marginTop:12,fontSize:15,fontWeight:500}}>
              {chosen === q.d.code
                ? <span style={{color:"#34c759"}}>✓ Правильно!</span>
                : <span>
                    <span style={{color:"#ff3b30"}}>✗ Неверно.</span>{" "}
                    Правильный ответ: <b>{q.type==="code2name" ? q.d.name : q.d.code}</b>
                  </span>}
            </div>
          )}
          <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"}}>
            {chosen && <button onClick={next} style={styles.btnPrimary}>Следующий →</button>}
            <button onClick={restart} style={styles.btnSecondary}>Начать заново</button>
          </div>
        </>
      )}

      {done && (
        <div style={{marginTop:14,padding:18,background:"#fff",borderRadius:16,border:"1px solid #e5e5ea",textAlign:"center"}}>
          <div style={{fontSize:32,fontWeight:600}}>{score} / {quizDeck.length} ({pct}%)</div>
          <div style={{fontSize:14,color:"#636366",marginTop:4}}>
            {pct>=80 ? "Отлично! Ты готов к работе!" : pct>=60 ? "Хорошо! Ещё немного практики." : "Продолжай учить — ты справишься!"}
          </div>
          <button onClick={restart} style={{...styles.btnPrimary,marginTop:14}}>Начать заново</button>
        </div>
      )}
    </div>
  );
}

// ── INPUT / SPEED ──
function InputMode({ deck }) {
  const [query, setQuery] = useState("");
  const [speedState, setSpeedState] = useState(null); // null | {deck,idx,correct,timeLeft,ans,fb}
  const timerRef = useRef(null);
  const inputRef = useRef(null);

  const results = query.trim()
    ? ALL_DISHES.filter(d => d.code.toUpperCase().startsWith(query.trim().toUpperCase())).slice(0, 5)
    : [];

  const startSpeed = () => {
    const d = shuffle(deck);
    setSpeedState({deck:d, idx:0, correct:0, timeLeft:3, ans:"", fb:null, done:false});
  };

  useEffect(() => {
    if (!speedState || speedState.done) return;
    if (speedState.idx >= speedState.deck.length) {
      setSpeedState(s => ({...s, done:true}));
      return;
    }
    timerRef.current = setInterval(() => {
      setSpeedState(s => {
        if (!s || s.done) return s;
        if (s.timeLeft <= 1) {
          clearInterval(timerRef.current);
          const d = s.deck[s.idx];
          return {...s, timeLeft:0, fb:`✗ ${d.name}`};
        }
        return {...s, timeLeft: s.timeLeft - 1};
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [speedState?.idx, speedState?.done]);

  useEffect(() => {
    if (speedState?.fb !== null && speedState?.fb !== undefined && !speedState?.done) {
      const t = setTimeout(() => {
        setSpeedState(s =>
          s ? { ...s, idx: s.idx + 1, timeLeft: 3, ans: "", fb: null } : s
        );
      }, 900);
  
      return () => clearTimeout(t);
    }
  }, [speedState]);

  useEffect(() => {
    if (speedState && !speedState.done && speedState.fb === null) {
      inputRef.current?.focus();
    }
  }, [speedState]);
  const submitSpeed = () => {
    if (!speedState || speedState.fb !== null) return;
    clearInterval(timerRef.current);
    const d = speedState.deck[speedState.idx];
    const ans = speedState.ans.trim().toLowerCase();
    const name = d.name.toLowerCase();
    const ok = ans.includes(name.split(" ")[0]) || (name.includes(ans) && ans.length > 2);
    setSpeedState(s => ({...s, correct: s.correct + (ok?1:0), fb: ok ? "✓ Правильно!" : `✗ ${d.name}`}));
  };

  return (
    <div>
      <p style={{fontSize:14,color:"#636366",marginBottom:10}}>
        Введи код блюда (например <b>A1</b>, <b>F17</b>, <b>J3</b>) — и увидишь название:
      </p>
      <input
        value={query} onChange={e => setQuery(e.target.value)}
        placeholder="Код блюда..." autoComplete="off" autoCorrect="off" spellCheck={false}
        style={{...styles.codeInput, textTransform:"uppercase"}}
      />
      <div>
        {results.length === 0 && query.trim() && <div style={{padding:"12px 0",color:"#636366",fontSize:15}}>Не найдено</div>}
        {results.map(d => (
          <div key={d.code} style={{padding:"10px 0",borderBottom:"1px solid #e5e5ea",fontSize:15}}>
            <span style={{fontWeight:600,fontSize:17,color:"#0071e3"}}>{d.code}</span> — {d.name}
          </div>
        ))}
      </div>

      <div style={{marginTop:20,paddingTop:18,borderTop:"1px solid #e5e5ea"}}>
        <p style={{fontSize:13,color:"#636366",marginBottom:10}}>⚡ Скоростной режим — угадай за 3 секунды:</p>
        <button onClick={startSpeed} style={styles.btnWarning}>Старт скоростного</button>

        {speedState && (
          <div style={{marginTop:14}}>
            {speedState.done ? (
              <div style={{fontSize:16,fontWeight:600}}>Готово! {speedState.correct} / {speedState.deck.length} правильно</div>
            ) : speedState.idx >= speedState.deck.length ? null : (
              <>
                <div style={{fontSize:28,fontWeight:700,marginBottom:6,color:"#0071e3"}}>{speedState.deck[speedState.idx].code}</div>
                <div style={{fontSize:13,color:"#636366",marginBottom:8}}>⏱ {speedState.timeLeft} сек</div>
                <input ref={inputRef} value={speedState.ans}
                  onChange={e => setSpeedState(s => ({...s, ans:e.target.value}))}
                  onKeyDown={e => e.key==="Enter" && submitSpeed()}
                  placeholder="Название блюда..."
                  style={{width:"100%",padding:"12px 14px",borderRadius:10,border:"1px solid #d1d1d6",fontSize:15,fontFamily:"inherit",background:"#fff",color:"#1c1c1e",outline:"none",marginTop:6}}
                />
                {speedState.fb !== null && (
                  <div style={{marginTop:8,fontSize:14,fontWeight:500,color: speedState.fb.startsWith("✓") ? "#34c759" : "#ff3b30"}}>
                    {speedState.fb}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── STYLES ──
const styles = {
  card: {
    minHeight:200, border:"1px solid #e5e5ea", borderRadius:16,
    padding:"2rem 1.5rem", display:"flex", flexDirection:"column",
    alignItems:"center", justifyContent:"center", textAlign:"center",
    marginBottom:14, boxShadow:"0 2px 12px rgba(0,0,0,0.06)", transition:"background .2s",
  },
  navBtn: {
    padding:13, borderRadius:10, border:"1px solid #d1d1d6",
    background:"#fff", color:"#1c1c1e", fontSize:15, fontFamily:"inherit",
    cursor:"pointer", boxShadow:"0 1px 4px rgba(0,0,0,0.05)",
  },
  optBtn: {
    padding:"13px 14px", borderRadius:10, border:"1px solid #d1d1d6",
    cursor:"pointer", textAlign:"left", fontFamily:"inherit",
    lineHeight:1.3, boxShadow:"0 1px 3px rgba(0,0,0,0.04)",
    transition:"background .15s", width:"100%",
  },
  btnPrimary: {
    padding:"12px 22px", borderRadius:10, border:"none",
    background:"#0071e3", color:"#fff", fontSize:15, fontWeight:500,
    fontFamily:"inherit", cursor:"pointer",
  },
  btnSecondary: {
    padding:"12px 18px", borderRadius:10, border:"1px solid #d1d1d6",
    background:"#fff", color:"#636366", fontSize:13, fontFamily:"inherit", cursor:"pointer",
  },
  btnGhost: {
    padding:"7px 14px", borderRadius:8, border:"1px solid #d1d1d6",
    background:"#fff", color:"#636366", fontSize:13, fontFamily:"inherit", cursor:"pointer",
  },
  btnWarning: {
    padding:"12px 22px", borderRadius:10, border:"none",
    background:"#ff9500", color:"#fff", fontSize:15, fontWeight:500,
    fontFamily:"inherit", cursor:"pointer",
  },
  codeInput: {
    width:"100%", padding:"13px 14px", borderRadius:10,
    border:"1px solid #d1d1d6", fontSize:18, fontFamily:"inherit",
    fontWeight:600, letterSpacing:1, background:"#fff",
    color:"#1c1c1e", marginBottom:12, outline:"none",
  },
};

export default function App() {
  const [mode, setMode] = useState("cards");
  const [cat, setCat] = useState("all");
  const deck = getFiltered(cat);

  return (
    <div style={{fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",background:"#f5f5f7",minHeight:"100vh",color:"#1c1c1e"}}>
      {/* Header */}
      <div style={{background:"rgba(255,255,255,0.92)",backdropFilter:"blur(20px)",borderBottom:"1px solid #e5e5ea",padding:"14px 20px 10px",position:"sticky",top:0,zIndex:100}}>
        <div style={{fontSize:17,fontWeight:600,letterSpacing:-0.3}}>🍽 Тренажёр меню</div>
        <div style={{fontSize:12,color:"#636366",marginTop:1}}>Ресторан Император 2</div>
      </div>

      <div style={{maxWidth:520,margin:"0 auto",padding:"16px 16px 80px"}}>
        {/* Tabs */}
        <div style={{display:"flex",gap:6,background:"#e5e5ea",padding:4,borderRadius:12,marginBottom:14}}>
          {[["cards","Карточки"],["quiz","Тест"],["input","Написать код"]].map(([m,label]) => (
            <button key={m} onClick={() => setMode(m)}
              style={{flex:1,padding:"8px 4px",border:"none",borderRadius:9,fontSize:13,fontWeight:500,cursor:"pointer",
                fontFamily:"inherit",transition:"all .18s",
                background: mode===m ? "#fff" : "transparent",
                color: mode===m ? "#1c1c1e" : "#636366",
                boxShadow: mode===m ? "0 1px 4px rgba(0,0,0,0.12)" : "none"}}>
              {label}
            </button>
          ))}
        </div>

        {/* Filter */}
        <div style={{marginBottom:14}}>
          <select value={cat} onChange={e => setCat(e.target.value)}
            style={{width:"100%",padding:"11px 36px 11px 14px",borderRadius:10,border:"1px solid #d1d1d6",
              background:"#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23636366' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\") no-repeat right 14px center",
              color:"#1c1c1e",fontSize:14,fontFamily:"inherit",appearance:"none",WebkitAppearance:"none"}}>
            {CATS.map(c => <option key={c.val} value={c.val}>{c.label}</option>)}
          </select>
        </div>

        {/* Modes */}
        {mode === "cards" && <CardsMode deck={deck} />}
        {mode === "quiz"  && <QuizMode  deck={deck} />}
        {mode === "input" && <InputMode deck={deck} />}
      </div>
    </div>
  );
}