/* =====================================================
   中华中药百科 - 多语言国际化模块
   Chinese Materia Medica Encyclopedia - i18n Module
   ===================================================== */

const I18N = {
  currentLang: 'zh',

  translations: {
    zh: {
      // 导航
      nav_home: '首页',
      nav_categories: '分类',
      nav_food: '药食同源',
      nav_favorites: '收藏',
      nav_ai: 'AI 咨询',

      // Hero
      hero_title: '探索中华本草智慧',
      hero_desc: '收录数百种中药材的详细信息，传承千年中医药文化',
      search_placeholder: '搜索中药名称、拼音、英文名...',
      search_btn: '搜索',

      // 统计
      stat_herbs: '种药材',
      stat_categories: '个分类',
      stat_langs: '种语言',

      // 首页
      quick_categories: '快速分类',
      hot_herbs: '热门药材',
      random_herb: '随机推荐',
      recent_view: '最近浏览',
      view_all: '查看全部 →',

      // 分类页
      page_categories: '药材分类',
      page_food: '药食同源专区',
      food_desc: '既是食品又是药品的中药材，安全温和，适合日常养生',

      // 收藏
      page_favorites: '我的收藏',
      no_favorites: '还没有收藏任何药材',

      // AI
      page_ai: 'AI 智能咨询',
      ai_desc: '根据症状检索可能相关的中药（仅供参考，不构成医疗建议）',
      ai_placeholder: '请输入症状，如：咳嗽、发热、失眠、头痛...',
      ai_search_btn: '查询相关中药',
      ai_placeholder_text: '输入症状，AI 将为您推荐可能相关的中药',
      ai_disclaimer: '⚠️ 本功能仅为知识检索，不提供医疗诊断，请遵医嘱',
      ai_results: '查询结果',
      ai_no_results: '未找到相关中药，请尝试其他症状关键词',

      // 详情
      detail_back: '返回列表',
      detail_names: '名称',
      detail_classification: '分类',
      detail_nature: '性味',
      detail_meridian: '归经',
      detail_efficacy: '功效',
      detail_indication: '主治',
      detail_usage: '用法用量',
      detail_compatibility: '配伍',
      detail_incompatibility: '配伍禁忌',
      detail_contraindication: '使用禁忌',
      detail_pharmacology: '现代药理研究',
      detail_components: '主要成分',
      detail_origin: '产地',
      detail_harvest: '采收季节',
      detail_processing: '炮制方法',
      detail_storage: '储存方法',
      detail_references: '参考文献',
      detail_aliases: '别名',
      detail_food_therapy: '药食同源',
      detail_medical_insurance: '医保属性',
      detail_toxicity: '毒性等级',
      detail_pregnancy: '孕妇使用建议',
      detail_children: '儿童使用建议',
      detail_common_patent: '常见中成药',
      detail_clinical: '临床应用',
      detail_precautions: '注意事项',
      detail_related: '相关药材推荐',

      // 按钮/通用
      btn_back: '返回',
      btn_add_fav: '加入收藏',
      btn_remove_fav: '取消收藏',
      footer_disclaimer: '本站内容仅供参考，不构成医疗建议。使用中药请遵医嘱。',
      toast_fav_added: '已加入收藏',
      toast_fav_removed: '已取消收藏',
      toast_copied: '已复制',

      // 分类名称
      cat_tonic: '补益药',
      cat_heat_clearing: '清热药',
      cat_exterior_releasing: '解表药',
      cat_purgative: '泻下药',
      cat_phlegm: '化痰止咳平喘药',
      cat_qi_regulating: '理气药',
      cat_blood_invigorating: '活血化瘀药',
      cat_calming: '安神药',
      cat_liver_wind: '平肝息风药',
      cat_orifice_opening: '开窍药',
      cat_yang_tonic: '补阳药',
      cat_yin_tonic: '补阴药',
      cat_wind_damp: '祛风湿药',
      cat_astringent: '收涩药',
      cat_antiparasitic: '驱虫药',
      cat_digestive: '消食药',
      cat_diuretic: '利水渗湿药',
      cat_interior_warming: '温里药',
      cat_external: '外用药',
      cat_food_therapy: '药食同源',
    },

    en: {
      nav_home: 'Home',
      nav_categories: 'Categories',
      nav_food: 'Food Therapy',
      nav_favorites: 'Favorites',
      nav_ai: 'AI Consult',

      hero_title: 'Discover the Wisdom of Chinese Herbs',
      hero_desc: 'A comprehensive encyclopedia of Chinese Materia Medica, preserving millennia of herbal tradition',
      search_placeholder: 'Search herb name, pinyin, English...',
      search_btn: 'Search',

      stat_herbs: 'Herbs',
      stat_categories: 'Categories',
      stat_langs: 'Languages',

      quick_categories: 'Quick Categories',
      hot_herbs: 'Popular Herbs',
      random_herb: 'Random Picks',
      recent_view: 'Recently Viewed',
      view_all: 'View All →',

      page_categories: 'Herb Categories',
      page_food: 'Food Therapy Zone',
      food_desc: 'Herbs that are both food and medicine, safe and gentle for daily wellness',

      page_favorites: 'My Favorites',
      no_favorites: 'No herbs favorited yet',

      page_ai: 'AI Smart Consult',
      ai_desc: 'Find potentially relevant herbs by symptom (for reference only, not medical advice)',
      ai_placeholder: 'Enter symptoms e.g., cough, fever, insomnia, headache...',
      ai_search_btn: 'Find Herbs',
      ai_placeholder_text: 'Enter a symptom and AI will recommend potentially relevant herbs',
      ai_disclaimer: '⚠️ This is knowledge retrieval only, not medical diagnosis. Please consult a doctor.',
      ai_results: 'Results',
      ai_no_results: 'No matching herbs found. Try different symptom keywords.',

      detail_back: 'Back',
      detail_names: 'Names',
      detail_classification: 'Classification',
      detail_nature: 'Nature & Taste',
      detail_meridian: 'Meridian Tropism',
      detail_efficacy: 'Actions & Effects',
      detail_indication: 'Indications',
      detail_usage: 'Dosage & Administration',
      detail_compatibility: 'Compatibility',
      detail_incompatibility: 'Incompatibility',
      detail_contraindication: 'Contraindications',
      detail_pharmacology: 'Modern Pharmacological Research',
      detail_components: 'Main Components',
      detail_origin: 'Origin',
      detail_harvest: 'Harvest Season',
      detail_processing: 'Processing Methods',
      detail_storage: 'Storage',
      detail_references: 'References',
      detail_aliases: 'Aliases',
      detail_food_therapy: 'Food Therapy',
      detail_medical_insurance: 'Medical Insurance',
      detail_toxicity: 'Toxicity Level',
      detail_pregnancy: 'Pregnancy Recommendation',
      detail_children: 'Pediatric Recommendation',
      detail_common_patent: 'Common Patent Medicines',
      detail_clinical: 'Clinical Applications',
      detail_precautions: 'Precautions',
      detail_related: 'Related Herbs',

      btn_back: 'Back',
      btn_add_fav: 'Add to Favorites',
      btn_remove_fav: 'Remove from Favorites',
      footer_disclaimer: 'Content is for reference only and does not constitute medical advice. Consult a physician before using herbs.',
      toast_fav_added: 'Added to favorites',
      toast_fav_removed: 'Removed from favorites',
      toast_copied: 'Copied',

      cat_tonic: 'Tonic Herbs',
      cat_heat_clearing: 'Heat-Clearing Herbs',
      cat_exterior_releasing: 'Exterior-Releasing Herbs',
      cat_purgative: 'Purgative Herbs',
      cat_phlegm: 'Phlegm-Resolving Herbs',
      cat_qi_regulating: 'Qi-Regulating Herbs',
      cat_blood_invigorating: 'Blood-Invigorating Herbs',
      cat_calming: 'Calming Herbs',
      cat_liver_wind: 'Liver-Wind Calming Herbs',
      cat_orifice_opening: 'Orifice-Opening Herbs',
      cat_yang_tonic: 'Yang-Tonifying Herbs',
      cat_yin_tonic: 'Yin-Tonifying Herbs',
      cat_wind_damp: 'Wind-Damp Dispelling Herbs',
      cat_astringent: 'Astringent Herbs',
      cat_antiparasitic: 'Antiparasitic Herbs',
      cat_digestive: 'Digestive Herbs',
      cat_diuretic: 'Diuretic Herbs',
      cat_interior_warming: 'Interior-Warming Herbs',
      cat_external: 'External Use Herbs',
      cat_food_therapy: 'Food Therapy',
    },

    ru: {
      nav_home: 'Главная',
      nav_categories: 'Категории',
      nav_food: 'Диетотерапия',
      nav_favorites: 'Избранное',
      nav_ai: 'AI Консультация',

      hero_title: 'Откройте мудрость китайских трав',
      hero_desc: 'Полная энциклопедия китайской Materia Medica, сохраняющая тысячелетние традиции',
      search_placeholder: 'Поиск травы, пиньинь, английский...',
      search_btn: 'Поиск',

      stat_herbs: 'Трав',
      stat_categories: 'Категорий',
      stat_langs: 'Языка',

      quick_categories: 'Категории',
      hot_herbs: 'Популярные травы',
      random_herb: 'Случайный выбор',
      recent_view: 'Недавно просмотрено',
      view_all: 'Все →',

      page_categories: 'Категории трав',
      page_food: 'Зона диетотерапии',
      food_desc: 'Травы, которые являются и пищей, и лекарством, безопасны для ежедневного использования',

      page_favorites: 'Мои избранные',
      no_favorites: 'Нет избранных трав',

      page_ai: 'AI Консультация',
      ai_desc: 'Поиск трав по симптомам (только для справки, не медицинская рекомендация)',
      ai_placeholder: 'Введите симптомы: кашель, температура, бессонница...',
      ai_search_btn: 'Найти травы',
      ai_placeholder_text: 'Введите симптом, и AI порекомендует подходящие травы',
      ai_disclaimer: '⚠️ Только для ознакомления, не является медицинским диагнозом. Обратитесь к врачу.',
      ai_results: 'Результаты',
      ai_no_results: 'Ничего не найдено. Попробуйте другие ключевые слова.',

      detail_back: 'Назад',
      detail_names: 'Названия',
      detail_classification: 'Классификация',
      detail_nature: 'Природа и вкус',
      detail_meridian: 'Меридиан',
      detail_efficacy: 'Действие',
      detail_indication: 'Показания',
      detail_usage: 'Дозировка',
      detail_compatibility: 'Совместимость',
      detail_incompatibility: 'Несовместимость',
      detail_contraindication: 'Противопоказания',
      detail_pharmacology: 'Фармакология',
      detail_components: 'Компоненты',
      detail_origin: 'Происхождение',
      detail_harvest: 'Сбор',
      detail_processing: 'Обработка',
      detail_storage: 'Хранение',
      detail_references: 'Литература',
      detail_aliases: 'Синонимы',
      detail_food_therapy: 'Диетотерапия',
      detail_medical_insurance: 'Страховка',
      detail_toxicity: 'Токсичность',
      detail_pregnancy: 'Беременность',
      detail_children: 'Дети',
      detail_common_patent: 'Патентованные лекарства',
      detail_clinical: 'Клиническое применение',
      detail_precautions: 'Меры предосторожности',
      detail_related: 'Похожие травы',

      btn_back: 'Назад',
      btn_add_fav: 'В избранное',
      btn_remove_fav: 'Из избранного',
      footer_disclaimer: 'Материал только для ознакомления. Перед применением проконсультируйтесь с врачом.',
      toast_fav_added: 'Добавлено в избранное',
      toast_fav_removed: 'Удалено из избранного',
      toast_copied: 'Скопировано',

      cat_tonic: 'Тонизирующие',
      cat_heat_clearing: 'Жаропонижающие',
      cat_exterior_releasing: 'Потогонные',
      cat_purgative: 'Слабительные',
      cat_phlegm: 'Отхаркивающие',
      cat_qi_regulating: 'Регулирующие Ци',
      cat_blood_invigorating: 'Кровообращающие',
      cat_calming: 'Успокаивающие',
      cat_liver_wind: 'Успокаивающие печень',
      cat_orifice_opening: 'Открывающие отверстия',
      cat_yang_tonic: 'Тонизирующие Ян',
      cat_yin_tonic: 'Тонизирующие Инь',
      cat_wind_damp: 'Противовоспалительные',
      cat_astringent: 'Вяжущие',
      cat_antiparasitic: 'Противопаразитные',
      cat_digestive: 'Пищеварительные',
      cat_diuretic: 'Мочегонные',
      cat_interior_warming: 'Согревающие',
      cat_external: 'Наружные',
      cat_food_therapy: 'Диетотерапия',
    }
  },

  init() {
    const saved = localStorage.getItem('zhongyao_lang');
    if (saved && this.translations[saved]) {
      this.currentLang = saved;
    }
    this.applyLanguage();
  },

  setLanguage(lang) {
    if (this.translations[lang]) {
      this.currentLang = lang;
      localStorage.setItem('zhongyao_lang', lang);
      this.applyLanguage();
    }
  },

  t(key) {
    return this.translations[this.currentLang]?.[key]
      || this.translations['zh'][key]
      || key;
  },

  applyLanguage() {
    document.documentElement.lang = this.currentLang === 'ru' ? 'ru' : this.currentLang === 'en' ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = this.t(key);
      } else {
        el.textContent = this.t(key);
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = this.t(el.dataset.i18nPlaceholder);
    });
    // Update lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === this.currentLang);
    });
    // Dispatch event for dynamic content
    document.dispatchEvent(new CustomEvent('langChanged', { detail: { lang: this.currentLang } }));
  },

  // Get translated field from herb data
  getHerbField(herb, field) {
    if (this.currentLang === 'zh') return herb[field];
    const key = `${field}_${this.currentLang}`;
    return herb[key] || herb[field] || '';
  },

  getHerbName(herb) {
    if (this.currentLang === 'zh') return herb.name_zh || herb.name;
    return herb[`name_${this.currentLang}`] || herb.englishName || herb.name;
  }
};
