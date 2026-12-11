// Amer Karim Formula Reference - the physics and chemistry formulas of the course, searchable (no DOM)
(function (root) {
  'use strict';

  var FORMULAS = [
    { id: 'v-u-at', chapter: 'mechanics', topicAr: 'الحركة', expr: 'v = u + a t', symbolsAr: 'v السرعة النهائية، u الابتدائية، a التسارع، t الزمن', unit: 'm/s' },
    { id: 's-ut', chapter: 'mechanics', topicAr: 'الحركة', expr: 's = u t + ½ a t²', symbolsAr: 's الإزاحة، u السرعة الابتدائية، a التسارع، t الزمن', unit: 'm' },
    { id: 'v2-u2', chapter: 'mechanics', topicAr: 'الحركة', expr: 'v² = u² + 2 a s', symbolsAr: 'v السرعة النهائية، u الابتدائية، a التسارع، s الإزاحة', unit: 'm²/s²' },
    { id: 'newton2', chapter: 'mechanics', topicAr: 'قوانين نيوتن', expr: 'F = m a', symbolsAr: 'F القوة، m الكتلة، a التسارع', unit: 'N' },
    { id: 'weight', chapter: 'mechanics', topicAr: 'الوزن', expr: 'W = m g', symbolsAr: 'W الوزن، m الكتلة، g عجلة الجاذبية', unit: 'N' },
    { id: 'friction', chapter: 'mechanics', topicAr: 'الاحتكاك', expr: 'f = μ N', symbolsAr: 'f الاحتكاك، μ المعامل، N القوة العمودية', unit: 'N' },
    { id: 'momentum', chapter: 'mechanics', topicAr: 'الزخم', expr: 'p = m v', symbolsAr: 'p الزخم، m الكتلة، v السرعة', unit: 'kg m/s' },
    { id: 'work', chapter: 'energy', topicAr: 'الشغل', expr: 'W = F d cos θ', symbolsAr: 'W الشغل، F القوة، d الإزاحة، θ الزاوية', unit: 'J' },
    { id: 'ke', chapter: 'energy', topicAr: 'طاقة الحركة', expr: 'KE = ½ m v²', symbolsAr: 'KE الطاقة الحركية، m الكتلة، v السرعة', unit: 'J' },
    { id: 'pe', chapter: 'energy', topicAr: 'طاقة الوضع', expr: 'PE = m g h', symbolsAr: 'PE طاقة الوضع، m الكتلة، g الجاذبية، h الارتفاع', unit: 'J' },
    { id: 'power', chapter: 'energy', topicAr: 'القدرة', expr: 'P = W / t', symbolsAr: 'P القدرة، W الشغل، t الزمن', unit: 'W' },
    { id: 'heat', chapter: 'heat', topicAr: 'الحرارة النوعية', expr: 'Q = m c ΔT', symbolsAr: 'Q الحرارة، m الكتلة، c الحرارة النوعية، ΔT التغير', unit: 'J' },
    { id: 'latent', chapter: 'heat', topicAr: 'الحرارة الكامنة', expr: 'Q = m L', symbolsAr: 'Q الحرارة، m الكتلة، L الحرارة الكامنة', unit: 'J' },
    { id: 'ohm', chapter: 'electricity', topicAr: 'قانون أوم', expr: 'V = I R', symbolsAr: 'V الجهد، I التيار، R المقاومة', unit: 'V' },
    { id: 'power-electrical', chapter: 'electricity', topicAr: 'القدرة الكهربية', expr: 'P = V I', symbolsAr: 'P القدرة، V الجهد، I التيار', unit: 'W' },
    { id: 'coulomb', chapter: 'electricity', topicAr: 'قانون كولوم', expr: 'F = k q₁ q₂ / r²', symbolsAr: 'F القوة، q الشحنة، r المسافة، k ثابت كولوم', unit: 'N' },
    { id: 'capacitance', chapter: 'electricity', topicAr: 'السعة', expr: 'C = Q / V', symbolsAr: 'C السعة، Q الشحنة، V الجهد', unit: 'F' },
    { id: 'faraday', chapter: 'electricity', topicAr: 'التحليل الكهربي', expr: 'm = Q M / (z F)', symbolsAr: 'm الكتلة، Q الشحنة، M الكتلة المولية، z الإلكترونات، F فاراداي', unit: 'g' },
    { id: 'wave', chapter: 'waves', topicAr: 'الموجات', expr: 'v = f λ', symbolsAr: 'v السرعة، f التردد، λ الطول الموجي', unit: 'm/s' },
    { id: 'open-pipe', chapter: 'waves', topicAr: 'أنبوبة مفتوحة', expr: 'f = n v / 2L', symbolsAr: 'f التردد، n رقم النغمة، v السرعة، L الطول', unit: 'Hz' },
    { id: 'closed-pipe', chapter: 'waves', topicAr: 'أنبوبة مغلقة', expr: 'f = (2n − 1) v / 4L', symbolsAr: 'f التردد، n رقم النغمة، v السرعة، L الطول', unit: 'Hz' },
    { id: 'lens', chapter: 'optics', topicAr: 'العدسة', expr: '1/f = 1/u + 1/v', symbolsAr: 'f البعد البؤري، u بعد الجسم، v بعد الصورة', unit: 'm' },
    { id: 'snell', chapter: 'optics', topicAr: 'الانكسار', expr: 'n₁ sin θ₁ = n₂ sin θ₂', symbolsAr: 'n معامل الانكسار، θ الزاوية', unit: '-' },
    { id: 'magnification', chapter: 'optics', topicAr: 'التكبير', expr: 'm = v / u', symbolsAr: 'm التكبير، v بعد الصورة، u بعد الجسم', unit: '-' },
    { id: 'gas-combined', chapter: 'chemistry', topicAr: 'الغازات', expr: 'p₁ V₁ / T₁ = p₂ V₂ / T₂', symbolsAr: 'p الضغط، V الحجم، T الحرارة بالكلفن', unit: '-' },
    { id: 'ideal-gas', chapter: 'chemistry', topicAr: 'الغاز المثالي', expr: 'p V = n R T', symbolsAr: 'p الضغط، V الحجم، n المولات، R الثابت، T الحرارة', unit: 'Pa' },
    { id: 'moles', chapter: 'chemistry', topicAr: 'المولات', expr: 'n = m / M', symbolsAr: 'n المولات، m الكتلة، M الكتلة المولية', unit: 'mol' },
    { id: 'concentration', chapter: 'chemistry', topicAr: 'التركيز', expr: 'c = n / V', symbolsAr: 'c التركيز، n المولات، V الحجم باللتر', unit: 'mol/L' },
    { id: 'ph', chapter: 'chemistry', topicAr: 'الأس الهيدروجيني', expr: 'pH = −log[H⁺]', symbolsAr: 'pH الأس، [H⁺] تركيز أيون الهيدروجين', unit: '-' },
    { id: 'molar-volume', chapter: 'chemistry', topicAr: 'الحجم المولي', expr: 'V = n × 22.414', symbolsAr: 'V الحجم باللتر عند STP، n المولات', unit: 'L' }
  ];

  var CHAPTERS = {
    mechanics: 'الميكانيكا',
    energy: 'الشغل والطاقة',
    heat: 'الحرارة',
    electricity: 'الكهربية',
    waves: 'الموجات والصوت',
    optics: 'الضوء',
    chemistry: 'الكيمياء'
  };

  function all() { return FORMULAS.map(function (f) { return Object.assign({}, f); }); }

  function chapterName(key) {
    if (!CHAPTERS[key]) throw new Error('الفصل ' + key + ' مش معروف');
    return CHAPTERS[key];
  }
  function chapters() {
    return Object.keys(CHAPTERS).map(function (k) { return { key: k, nameAr: CHAPTERS[k], count: FORMULAS.filter(function (f) { return f.chapter === k; }).length }; });
  }

  // Search across the expression, the Arabic symbols line and the topic, case-insensitive
  function search(term) {
    var q = String(term == null ? '' : term).trim().toLowerCase();
    if (!q) return all();
    return FORMULAS.filter(function (f) {
      return f.expr.toLowerCase().indexOf(q) >= 0 ||
        f.symbolsAr.toLowerCase().indexOf(q) >= 0 ||
        f.topicAr.toLowerCase().indexOf(q) >= 0 ||
        f.chapter.toLowerCase().indexOf(q) >= 0;
    }).map(function (f) { return Object.assign({}, f); });
  }

  function byChapter(key) {
    chapterName(key);
    return FORMULAS.filter(function (f) { return f.chapter === key; }).map(function (f) { return Object.assign({}, f); });
  }

  function byId(id) {
    var found = FORMULAS.filter(function (f) { return f.id === id; });
    if (!found.length) throw new Error('مفيش قانون بالمعرّف ده');
    return Object.assign({}, found[0]);
  }

  // Every formula has to be complete, which is what the test suite and the page both rely on
  function validate() {
    var ids = {};
    FORMULAS.forEach(function (f) {
      ['id', 'chapter', 'topicAr', 'expr', 'symbolsAr', 'unit'].forEach(function (k) {
        if (!f[k] || String(f[k]).trim() === '') throw new Error('القانون ' + f.id + ' ناقص فيه ' + k);
      });
      if (ids[f.id]) throw new Error('المعرّف ' + f.id + ' متكرر');
      ids[f.id] = true;
      chapterName(f.chapter);
    });
    return { count: FORMULAS.length, chapters: Object.keys(CHAPTERS).length };
  }

  var api = {
    FORMULAS: FORMULAS,
    CHAPTERS: CHAPTERS,
    all: all,
    chapters: chapters,
    chapterName: chapterName,
    search: search,
    byChapter: byChapter,
    byId: byId,
    validate: validate
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FormulaRef = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);