// Arabic translations for every fixed sentence the analysis rules produce.
//
// The rules in marketlens.ts stay in English (that is also what is stored in
// the MongoDB news snapshots). When a request asks for `lang=ar`, each string
// is looked up here at response time. A sentence with no entry falls back to
// English, so if you edit a sentence in marketlens.ts, update its key here too.

export type Lang = "en" | "ar";

const AR: Record<string, string> = {
  // ── Shipping chokepoint rule ──────────────────────────────────────────────
  "Reduced shipping capacity can tighten global oil supply, lift energy prices, raise transportation costs, and increase inflation pressure.":
    "قد يؤدي تراجع طاقة الشحن إلى تقليص إمدادات النفط العالمية، ورفع أسعار الطاقة وتكاليف النقل، وزيادة الضغوط التضخمية.",
  "A verified reopening of the route, successful cargo rerouting, or evidence that supply is reaching buyers normally would weaken this view.":
    "تضعف هذه القراءة إذا تأكدت إعادة فتح المسار، أو نجحت إعادة توجيه الشحنات، أو ظهرت أدلة على وصول الإمدادات إلى المشترين بشكل طبيعي.",
  "A disruption at a major shipping chokepoint can reduce near-term available supply and lift crude risk premia.":
    "قد يؤدي اضطراب في ممر شحن رئيسي إلى تقليص الإمدادات المتاحة على المدى القريب ورفع علاوة المخاطر في أسعار الخام.",
  "The route reopens or cargo reroutes without meaningful delays.":
    "إعادة فتح المسار أو تحويل الشحنات دون تأخير يُذكر.",
  "Geopolitical stress and inflation risk can increase demand for defensive assets such as gold.":
    "قد تزيد التوترات الجيوسياسية ومخاطر التضخم الطلبَ على الأصول الدفاعية مثل الذهب.",
  "Tensions ease and inflation expectations fall back toward target.":
    "تراجع التوترات وعودة توقعات التضخم نحو المستوى المستهدف.",
  "Higher energy costs can pressure margins and reduce household purchasing power across the broad equity market.":
    "قد يضغط ارتفاع تكاليف الطاقة على هوامش أرباح الشركات ويقلّص القوة الشرائية للأسر، بما ينعكس على سوق الأسهم بوجه عام.",
  "The disruption proves brief or companies offset higher input costs without reducing demand.":
    "أن يكون الاضطراب قصير الأمد، أو أن تعوّض الشركات ارتفاع تكاليف المدخلات دون تراجع الطلب.",
  "More expensive fuel raises transportation, production, and distribution costs that can flow into consumer prices.":
    "يرفع غلاء الوقود تكاليف النقل والإنتاج والتوزيع، وقد ينتقل ذلك إلى أسعار المستهلكين.",
  "Oil prices normalize quickly or other disinflationary forces offset the shock.":
    "عودة أسعار النفط سريعًا إلى مستوياتها المعتادة، أو تعويض عوامل أخرى خافضة للتضخم أثرَ الصدمة.",
  "Higher crude prices can improve revenue expectations for upstream energy producers.":
    "قد يحسّن ارتفاع أسعار الخام توقعات الإيرادات لشركات إنتاج الطاقة.",
  "Crude prices reverse or the disruption has no effect on physical supply.":
    "انعكاس أسعار الخام أو عدم تأثر الإمدادات الفعلية بالاضطراب.",

  // ── OPEC / oil price rule ─────────────────────────────────────────────────
  "A tighter oil market can raise the cost of fuel and transport, supporting energy producers while creating a headwind for inflation-sensitive consumers and businesses.":
    "قد تؤدي سوق نفط أكثر شحًّا إلى رفع تكلفة الوقود والنقل، ما يدعم منتجي الطاقة ويشكّل عبئًا على المستهلكين والشركات الأكثر تأثرًا بالتضخم.",
  "A meaningful increase in production, a demand slowdown, or a sustained fall in crude prices would weaken this view.":
    "تضعف هذه القراءة إذا ارتفع الإنتاج بشكل ملموس، أو تباطأ الطلب، أو تراجعت أسعار الخام تراجعًا مستمرًا.",
  "Production changes and a sharp crude move directly change the balance between available supply and demand.":
    "تغيّر قراراتُ الإنتاج والتحركاتُ الحادة في أسعار الخام التوازنَ بين العرض المتاح والطلب بشكل مباشر.",
  "Supply expands or demand weakens enough to reverse the price move.":
    "توسّع الإمدادات أو ضعف الطلب بما يكفي لعكس حركة السعر.",
  "Fuel and freight costs can pass through to goods and services when oil stays elevated.":
    "قد تنتقل تكاليف الوقود والشحن إلى أسعار السلع والخدمات إذا بقي النفط مرتفعًا.",
  "The oil move fades before it reaches broader consumer prices.":
    "تلاشي حركة النفط قبل أن تصل إلى أسعار المستهلكين على نطاق أوسع.",
  "Higher realized prices can support cash flow and earnings expectations for energy producers.":
    "قد تدعم الأسعار المحققة الأعلى التدفقات النقدية وتوقعات الأرباح لمنتجي الطاقة.",
  "Costs rise faster than selling prices or crude reverses.":
    "ارتفاع التكاليف بوتيرة أسرع من أسعار البيع، أو انعكاس أسعار الخام.",

  // ── Rate hike rule ────────────────────────────────────────────────────────
  "Higher rates increase the discount rate applied to future cash flows, which can pressure growth stocks and raise the relative appeal of cash and the dollar.":
    "ترفع أسعار الفائدة الأعلى معدّلَ الخصم المطبّق على التدفقات النقدية المستقبلية، ما قد يضغط على أسهم النمو ويزيد الجاذبية النسبية للنقد والدولار.",
  "A softer inflation reading, a dovish central-bank signal, or falling Treasury yields would weaken this view.":
    "تضعف هذه القراءة إذا جاءت بيانات التضخم أخف، أو صدرت إشارة تيسيرية من البنك المركزي، أو تراجعت عوائد سندات الخزانة.",
  "Higher yields increase the opportunity cost of holding a non-yielding asset such as gold.":
    "ترفع العوائد الأعلى تكلفةَ الفرصة البديلة لحيازة أصل لا يدرّ عائدًا مثل الذهب.",
  "Real yields fall or safe-haven demand overwhelms the rate headwind.":
    "تراجع العوائد الحقيقية، أو تغلّب الطلب على الملاذات الآمنة على ضغط أسعار الفائدة.",
  "Long-duration growth companies are more sensitive to the rate used to value distant earnings.":
    "شركات النمو طويلة الأمد أكثر حساسية لمعدّل الفائدة المستخدم في تقييم أرباحها البعيدة.",
  "Earnings growth accelerates enough to offset the valuation pressure.":
    "تسارع نمو الأرباح بما يكفي لتعويض ضغط التقييم.",
  "Rising yields generally mean falling prices for existing fixed-rate bonds.":
    "ارتفاع العوائد يعني عادةً انخفاض أسعار السندات القائمة ذات العائد الثابت.",
  "Yields stabilize or decline as inflation and policy expectations cool.":
    "استقرار العوائد أو تراجعها مع هدوء توقعات التضخم والسياسة النقدية.",
  "Higher relative rates can attract capital toward dollar-denominated assets.":
    "قد تجذب أسعار الفائدة الأعلى نسبيًا رؤوسَ الأموال نحو الأصول المقوّمة بالدولار.",
  "Other central banks turn more hawkish or US rate expectations reverse.":
    "تشدّد البنوك المركزية الأخرى في سياستها، أو انعكاس توقعات الفائدة الأمريكية.",

  // ── Rate cut rule ─────────────────────────────────────────────────────────
  "Lower rates reduce financing pressure and can improve the present value of future earnings, especially for growth companies, while reducing support for the dollar.":
    "تخفّف أسعار الفائدة المنخفضة ضغوط التمويل وقد ترفع القيمة الحالية للأرباح المستقبلية، خاصةً لشركات النمو، بينما تقلّل الدعم للدولار.",
  "A hotter inflation reading, renewed rate-hike expectations, or rising Treasury yields would weaken this view.":
    "تضعف هذه القراءة إذا جاءت بيانات التضخم أعلى، أو عادت توقعات رفع الفائدة، أو ارتفعت عوائد سندات الخزانة.",
  "Lower discount rates can support valuations for companies whose expected cash flows are further in the future.":
    "قد تدعم معدلات الخصم المنخفضة تقييمات الشركات التي تتركّز تدفقاتها النقدية المتوقعة في المستقبل البعيد.",
  "Earnings disappoint or rate expectations turn higher again.":
    "مجيء الأرباح مخيبة للآمال، أو عودة توقعات الفائدة إلى الارتفاع.",
  "Cheaper financing can support demand and valuation across the broad equity market.":
    "قد يدعم التمويل الأرخص الطلبَ والتقييمات في سوق الأسهم بوجه عام.",
  "The rate cut signals a sharper economic slowdown rather than a soft landing.":
    "أن يكون خفض الفائدة إشارة إلى تباطؤ اقتصادي حاد بدلًا من هبوط سلس.",
  "Falling yields generally lift prices for existing fixed-rate bonds.":
    "تراجع العوائد يرفع عادةً أسعار السندات القائمة ذات العائد الثابت.",
  "Inflation pushes yields back up.":
    "دفع التضخم العوائدَ إلى الارتفاع مجددًا.",
  "Lower relative yields can reduce the incentive to hold dollar-denominated assets.":
    "قد تقلّل العوائد الأدنى نسبيًا الحافزَ لحيازة الأصول المقوّمة بالدولار.",
  "Safe-haven demand or stronger US growth supports the dollar anyway.":
    "دعم الطلب على الملاذات الآمنة أو قوة النمو الأمريكي للدولار رغم ذلك.",

  // ── Ceasefire rule ────────────────────────────────────────────────────────
  "A credible reduction in conflict risk can lower the premium in energy and defensive assets while improving risk appetite for equities.":
    "قد يؤدي تراجع موثوق في مخاطر النزاع إلى خفض علاوة المخاطر في الطاقة والأصول الدفاعية، مع تحسّن الإقبال على المخاطرة في الأسهم.",
  "A breach of the agreement, renewed attacks, or evidence that supply routes remain disrupted would weaken this view.":
    "تضعف هذه القراءة إذا خُرق الاتفاق، أو تجددت الهجمات، أو ظهرت أدلة على استمرار تعطّل طرق الإمداد.",
  "Less disruption risk can reduce the geopolitical premium embedded in crude prices.":
    "قد يقلّل انخفاضُ مخاطر الاضطراب العلاوةَ الجيوسياسية المضمّنة في أسعار الخام.",
  "Physical supply remains blocked or hostilities resume.":
    "استمرار تعطّل الإمدادات الفعلية أو استئناف الأعمال العدائية.",
  "Lower immediate safe-haven demand can reduce support for gold.":
    "قد يقلّل تراجعُ الطلب الفوري على الملاذات الآمنة الدعمَ للذهب.",
  "The agreement lacks credibility or another risk event emerges.":
    "افتقار الاتفاق إلى المصداقية أو ظهور حدث آخر ينطوي على مخاطر.",
  "Lower geopolitical risk can improve confidence in earnings, trade, and risk-taking.":
    "قد يعزّز تراجعُ المخاطر الجيوسياسية الثقةَ في الأرباح والتجارة والإقبال على المخاطرة.",
  "The ceasefire does not hold or economic damage is already entrenched.":
    "انهيار وقف إطلاق النار، أو أن يكون الضرر الاقتصادي قد ترسّخ بالفعل.",

  // ── Sanctions / conflict rule ─────────────────────────────────────────────
  "Escalating geopolitical risk can disrupt commodities, increase demand for defensive assets, and reduce appetite for risk-sensitive equities.":
    "قد يؤدي تصاعد المخاطر الجيوسياسية إلى اضطراب أسواق السلع، وزيادة الطلب على الأصول الدفاعية، وتراجع الإقبال على الأسهم الحساسة للمخاطر.",
  "De-escalation, a durable diplomatic agreement, or evidence that physical supply is unaffected would weaken this view.":
    "تضعف هذه القراءة في حال التهدئة، أو التوصل إلى اتفاق دبلوماسي دائم، أو ظهور أدلة على عدم تأثر الإمدادات الفعلية.",
  "Sanctions and conflict can restrict supply, shipping, or counterparties in energy markets.":
    "قد تقيّد العقوباتُ والنزاعاتُ الإمداداتِ أو الشحنَ أو الأطرافَ المتعاملة في أسواق الطاقة.",
  "Supply flows normally or sanctions are rolled back.":
    "تدفّق الإمدادات بشكل طبيعي أو رفع العقوبات.",
  "Investors often seek liquid defensive assets when policy and geopolitical outcomes become less certain.":
    "يتجه المستثمرون غالبًا إلى الأصول الدفاعية عالية السيولة عندما تزداد ضبابية المآلات السياسية والجيوسياسية.",
  "Risk premia fall as diplomacy improves.":
    "تراجع علاوات المخاطر مع تحسّن المسار الدبلوماسي.",
  "Escalation can raise input costs and reduce confidence in global growth and earnings.":
    "قد يرفع التصعيدُ تكاليفَ المدخلات ويضعف الثقة في النمو العالمي والأرباح.",
  "The event stays contained and earnings expectations remain intact.":
    "بقاء الحدث محدود النطاق وثبات توقعات الأرباح.",

  // ── Inflation rule ────────────────────────────────────────────────────────
  "Inflation data changes expectations for interest rates, purchasing power, and the value of future cash flows across markets.":
    "تغيّر بياناتُ التضخم التوقعاتِ بشأن أسعار الفائدة والقوة الشرائية وقيمة التدفقات النقدية المستقبلية عبر الأسواق.",
  "A follow-up inflation reading that reverses the trend, or a clear drop in inflation expectations, would weaken this view.":
    "تضعف هذه القراءة إذا جاءت قراءة تضخم لاحقة تعكس الاتجاه، أو تراجعت توقعات التضخم بوضوح.",
  "The headline directly reports on the pace or pressure of price growth.":
    "يتناول العنوان مباشرةً وتيرةَ ارتفاع الأسعار أو الضغوط عليها.",
  "Subsequent data shows the pressure was temporary.":
    "إظهار البيانات اللاحقة أن الضغوط كانت مؤقتة.",
  "Persistent price pressure can keep policy and yields higher, weighing on bond prices.":
    "قد تُبقي الضغوط السعرية المستمرة السياسةَ النقدية والعوائد عند مستويات مرتفعة، ما يضغط على أسعار السندات.",
  "Inflation cools and yields fall.":
    "تراجع التضخم وانخفاض العوائد.",
  "Gold can benefit from concern about purchasing-power erosion, although higher real yields can offset that support.":
    "قد يستفيد الذهب من المخاوف بشأن تآكل القوة الشرائية، وإن كانت العوائد الحقيقية الأعلى قد تحدّ من هذا الدعم.",
  "Real yields rise or inflation expectations fall.":
    "ارتفاع العوائد الحقيقية أو تراجع توقعات التضخم.",
  "Sticky inflation can keep rates elevated and pressure equity valuations and consumer demand.":
    "قد يُبقي التضخمُ المستعصي أسعارَ الفائدة مرتفعة ويضغط على تقييمات الأسهم وطلب المستهلكين.",
  "Inflation cools without a material earnings slowdown.":
    "تراجع التضخم دون تباطؤ ملموس في الأرباح.",

  // ── Inflation easing rule ─────────────────────────────────────────────────
  "Cooling inflation can ease pressure on interest rates, supporting bond prices and equity valuations.":
    "قد يخفّف تراجعُ التضخم الضغطَ على أسعار الفائدة، ما يدعم أسعار السندات وتقييمات الأسهم.",
  "A follow-up reading that shows prices re-accelerating would weaken this view.":
    "تضعف هذه القراءة إذا أظهرت بيانات لاحقة عودة الأسعار إلى التسارع.",
  "The headline points to slowing price growth.":
    "يشير العنوان إلى تباطؤ وتيرة ارتفاع الأسعار.",
  "Later data shows the slowdown was temporary.":
    "إظهار البيانات اللاحقة أن التباطؤ كان مؤقتًا.",
  "Easing price pressure can bring yields down, lifting bond prices.":
    "قد يؤدي تراجع الضغوط السعرية إلى انخفاض العوائد وارتفاع أسعار السندات.",
  "Yields rise for other reasons, such as heavy government borrowing.":
    "ارتفاع العوائد لأسباب أخرى، مثل زيادة الاقتراض الحكومي.",
  "Lower inflation can open room for rate cuts and support equity valuations.":
    "قد يفسح انخفاض التضخم المجال لخفض الفائدة ويدعم تقييمات الأسهم.",
  "Inflation is falling because demand is weakening sharply.":
    "أن يكون تراجع التضخم ناتجًا عن ضعف حاد في الطلب.",

  // ── Tariffs rule ──────────────────────────────────────────────────────────
  "Trade restrictions can raise input costs, disrupt supply chains, and change earnings expectations across globally exposed companies.":
    "قد ترفع القيودُ التجارية تكاليفَ المدخلات وتربك سلاسل الإمداد وتغيّر توقعات الأرباح للشركات المنكشفة على الأسواق العالمية.",
  "A negotiated rollback, exemption, or evidence that companies can absorb the cost without reducing demand would weaken this view.":
    "تضعف هذه القراءة إذا جرى التراجع عن القيود بالتفاوض، أو مُنحت إعفاءات، أو ظهرت أدلة على قدرة الشركات على استيعاب التكلفة دون تراجع الطلب.",
  "Tariffs can pressure margins and raise uncertainty for companies with cross-border supply chains.":
    "قد تضغط الرسوم الجمركية على الهوامش وترفع حالة عدم اليقين للشركات ذات سلاسل الإمداد العابرة للحدود.",
  "The policy is delayed, narrowed, or absorbed without earnings damage.":
    "تأجيل السياسة أو تضييق نطاقها أو استيعابها دون ضرر على الأرباح.",
  "Technology companies often have complex global manufacturing and revenue exposure.":
    "كثيرًا ما تمتلك شركات التكنولوجيا انكشافًا عالميًا معقّدًا في التصنيع والإيرادات.",
  "Exemptions protect key technology supply chains.":
    "حماية الإعفاءات لسلاسل الإمداد التكنولوجية الرئيسية.",
  "Import costs can pass through to businesses and consumers.":
    "قد تنتقل تكاليف الاستيراد إلى الشركات والمستهلكين.",
  "Trade flows reroute without higher final prices.":
    "إعادة توجيه التدفقات التجارية دون ارتفاع الأسعار النهائية.",

  // ── Labor market rule ─────────────────────────────────────────────────────
  "Labor-market data changes expectations for household demand and the path of interest rates, which can move both stocks and bonds.":
    "تغيّر بياناتُ سوق العمل التوقعاتِ بشأن طلب الأسر ومسار أسعار الفائدة، ما قد يحرّك الأسهم والسندات معًا.",
  "A later report that materially revises the signal, or a clear shift in inflation, would weaken this view.":
    "تضعف هذه القراءة إذا عدّل تقرير لاحق هذه الإشارة بشكل جوهري، أو حدث تحوّل واضح في التضخم.",
  "A resilient labor market can support consumer spending and company revenue, unless it keeps rates too high.":
    "قد تدعم سوقُ عمل متماسكة إنفاقَ المستهلكين وإيراداتِ الشركات، ما لم تُبقِ أسعار الفائدة مرتفعة أكثر من اللازم.",
  "Growth weakens sharply or rates stay restrictive for longer.":
    "ضعف النمو بشكل حاد أو بقاء أسعار الفائدة متشددة لفترة أطول.",
  "Strong labor data can reduce expectations for near-term rate cuts and lift yields.":
    "قد تقلّل بياناتُ العمل القوية توقعاتِ خفض الفائدة على المدى القريب وترفع العوائد.",
  "The data is revised lower or inflation falls quickly.":
    "تعديل البيانات بالخفض أو تراجع التضخم سريعًا.",

  // ── Fallback analysis text ────────────────────────────────────────────────
  "This headline directly references a market-moving economic or financial catalyst, but the first-order effect is mixed.":
    "يشير هذا العنوان مباشرةً إلى محفّز اقتصادي أو مالي مؤثّر في الأسواق، لكن أثره المباشر متباين.",
  "A follow-up release or price move that contradicts the initial catalyst would weaken this view.":
    "تضعف هذه القراءة إذا صدرت بيانات لاحقة أو حدثت حركة سعرية تناقض المحفّز الأولي.",

  // ── Gold vs stocks comparison ─────────────────────────────────────────────
  "Elevated geopolitical risk can increase demand for defensive assets.":
    "قد يزيد ارتفاعُ المخاطر الجيوسياسية الطلبَ على الأصول الدفاعية.",
  "Inflation and energy headlines can support gold as a store-of-value narrative.":
    "قد تدعم أخبار التضخم والطاقة صورةَ الذهب كمخزن للقيمة.",
  "Recent equity momentum remains a positive signal for stocks.":
    "لا يزال الزخم الأخير في الأسهم إشارة إيجابية لها.",
  "Higher-rate language can pressure gold and long-duration growth stocks.":
    "قد يضغط الحديث عن رفع الفائدة على الذهب وأسهم النمو طويلة الأمد.",
  "Geopolitical uncertainty can weigh on earnings expectations and risk appetite.":
    "قد تُثقل الضبابيةُ الجيوسياسية توقعاتِ الأرباح والإقبالَ على المخاطرة.",
  "Sticky inflation can keep policy restrictive for longer.":
    "قد يُبقي التضخمُ المستعصي السياسةَ النقدية متشددة لفترة أطول.",
  "The current mix is more supportive of gold than broad US stocks, mainly because defensive and inflation-sensitive signals are outweighing growth support.":
    "تدعم المعطيات الحالية الذهبَ أكثر من الأسهم الأمريكية عمومًا، ويعود ذلك أساسًا إلى أن الإشارات الدفاعية والمرتبطة بالتضخم تتفوّق على عوامل دعم النمو.",
  "The current mix is more supportive of broad US stocks, though the comparison can change quickly as rates and geopolitical headlines move.":
    "تدعم المعطيات الحالية الأسهمَ الأمريكية عمومًا بدرجة أكبر، وإن كانت المقارنة قد تتغيّر سريعًا مع تحرّك أسعار الفائدة والأخبار الجيوسياسية.",
  "The signals are mixed. Neither asset has a decisive edge from this snapshot, so treat the comparison as a framework for learning rather than a call to action.":
    "الإشارات متباينة، ولا يملك أيٌّ من الأصلين أفضلية حاسمة في هذه اللقطة؛ لذا تعامل مع المقارنة كإطار للتعلّم لا كدعوة إلى اتخاذ قرار.",

  // ── Market overview ───────────────────────────────────────────────────────
  "Alpha Vantage · GLD proxy": "Alpha Vantage · عبر صندوق GLD",
  "Alpha Vantage · SPY proxy": "Alpha Vantage · عبر صندوق SPY",
  "Alpha Vantage · USO proxy": "Alpha Vantage · عبر صندوق USO",
  Low: "منخفضة",
  Moderate: "معتدلة",
  Elevated: "مرتفعة",
  High: "عالية",
};

export function parseLang(value: unknown): Lang {
  return value === "ar" ? "ar" : "en";
}

export function tr(text: string, lang: Lang): string {
  if (lang === "en") return text;
  return AR[text] ?? text;
}

export function hasTranslation(text: string): boolean {
  return Object.prototype.hasOwnProperty.call(AR, text);
}

type LocalizableImpact = { rationale: string; whatWouldChangeView: string };
type LocalizableArticle = {
  explanation: string;
  whatWouldChangeView: string;
  impacts: LocalizableImpact[];
};

export function localizeNews<T extends { articles: LocalizableArticle[] }>(
  value: T,
  lang: Lang,
): T {
  if (lang === "en") return value;
  return {
    ...value,
    articles: value.articles.map((article) => ({
      ...article,
      explanation: tr(article.explanation, lang),
      whatWouldChangeView: tr(article.whatWouldChangeView, lang),
      impacts: article.impacts.map((impact) => ({
        ...impact,
        rationale: tr(impact.rationale, lang),
        whatWouldChangeView: tr(impact.whatWouldChangeView, lang),
      })),
    })),
  };
}

export function localizeOverview<
  T extends { assets: { source: string }[]; geopoliticalRiskLabel: string },
>(value: T, lang: Lang): T {
  if (lang === "en") return value;
  return {
    ...value,
    geopoliticalRiskLabel: tr(value.geopoliticalRiskLabel, lang),
    assets: value.assets.map((asset) => ({
      ...asset,
      source: tr(asset.source, lang),
    })),
  };
}

export function localizeComparison<
  T extends {
    supportiveFactors: string[];
    negativeFactors: string[];
    explanation: string;
  },
>(value: T, lang: Lang): T {
  if (lang === "en") return value;
  return {
    ...value,
    supportiveFactors: value.supportiveFactors.map((text) => tr(text, lang)),
    negativeFactors: value.negativeFactors.map((text) => tr(text, lang)),
    explanation: tr(value.explanation, lang),
  };
}

export function localizeXFeed<
  T extends {
    posts: {
      explanation: string | null;
      whatWouldChangeView: string | null;
      impacts: LocalizableImpact[];
    }[];
  },
>(value: T, lang: Lang): T {
  if (lang === "en") return value;
  return {
    ...value,
    posts: value.posts.map((post) => ({
      ...post,
      explanation: post.explanation && tr(post.explanation, lang),
      whatWouldChangeView: post.whatWouldChangeView && tr(post.whatWouldChangeView, lang),
      impacts: post.impacts.map((impact) => ({
        ...impact,
        rationale: tr(impact.rationale, lang),
        whatWouldChangeView: tr(impact.whatWouldChangeView, lang),
      })),
    })),
  };
}
