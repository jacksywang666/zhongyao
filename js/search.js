/* =====================================================
   中华中药百科 - 搜索模块
   Chinese Materia Medica Encyclopedia - Search Module
   支持中文、拼音、英文、俄文、模糊搜索
   ===================================================== */

const SearchEngine = {
  _searchIndex: null,
  _pinyinMap: {},

  /** 构建搜索索引 */
  buildIndex(herbs) {
    this._searchIndex = herbs.map((herb, idx) => {
      // 生成拼音搜索键
      const pinyin = herb.pinyin || '';
      const pinyinNoTone = this._removeTone(pinyin); const pinyinCompact = this._removeTone(pinyin).replace(/\s+/g, "");
      const pinyinInitials = this._getInitials(pinyinNoTone);

      return {
        idx: idx,
        id: herb.id,
        searchText: [ pinyinCompact, 
          herb.name_zh || '',
          herb.name_en || '',
          herb.name_ru || '',
          herb.pinyin || '',
          pinyinNoTone,
          pinyinInitials,
          herb.latin_name || '',
          herb.category_zh || '',
          herb.category_en || '',
          herb.efficacy_zh || '',
          herb.efficacy_en || '',
          herb.indications_zh || '',
          herb.indications_en || '',
          (herb.aliases || []).join(' '),
          (herb.keywords || []).join(' ')
        ].join(' ').toLowerCase()
      };
    });
  },

  /** 去除声调 */
  _removeTone(pinyin) {
    if (!pinyin) return '';
    const toneMap = {
      'ā':'a','á':'a','ǎ':'a','à':'a',
      'ē':'e','é':'e','ě':'e','è':'e',
      'ī':'i','í':'i','ǐ':'i','ì':'i',
      'ō':'o','ó':'o','ǒ':'o','ò':'o',
      'ū':'u','ú':'u','ǔ':'u','ù':'u',
      'ǖ':'v','ǘ':'v','ǚ':'v','ǜ':'v'
    };
    let result = pinyin;
    for (const [k, v] of Object.entries(toneMap)) {
      result = result.replace(new RegExp(k, 'g'), v);
    }
    return result.toLowerCase();
  },

  /** 获取拼音首字母 */
  _getInitials(pinyinNoTone) {
    if (!pinyinNoTone) return '';
    return pinyinNoTone.split(/\s+/).map(part => part.charAt(0)).join('');
  },

  /** 执行搜索 */
  search(query, herbs, limit = 20) {
    if (!query || query.trim().length === 0) return [];
    if (!this._searchIndex) this.buildIndex(herbs);

    const q = query.trim().toLowerCase();
    const results = [];

    for (const item of this._searchIndex) {
      const herb = herbs[item.idx];
      if (!herb) continue;

      // 精确匹配分数更高
      let score = 0;
      const searchText = item.searchText;

      // 中文名精确匹配
      if (herb.name_zh === query.trim()) score += 100;
      // 中文名包含
      else if (herb.name_zh && herb.name_zh.includes(query.trim())) score += 50;

      // 拼音精确匹配
      const pinyinNoTone = this._removeTone(herb.pinyin || '');
      if (pinyinNoTone === q.replace(/\s+/g, '')) score += 90;
      else if (pinyinNoTone.includes(q.replace(/\s+/g, ''))) score += 40;

      // 英文名匹配
      if (herb.name_en && herb.name_en.toLowerCase() === q) score += 90;
      else if (herb.name_en && herb.name_en.toLowerCase().includes(q)) score += 35;

      // 俄文名匹配
      if (herb.name_ru && herb.name_ru.toLowerCase() === q) score += 90;
      else if (herb.name_ru && herb.name_ru.toLowerCase().includes(q)) score += 35;

      // 拼音首字母匹配
      const initials = this._getInitials(pinyinNoTone);
      if (initials && initials === q.replace(/\s+/g, '')) score += 30;

      // 全文字段模糊匹配
      const words = q.split(/\s+/);
      for (const word of words) {
        if (word.length < 2) continue;
        if (searchText.includes(word)) score += 10;
      }

      if (score > 0) {
        results.push({ herb, score });
      }
    }

    // 按分数排序
    results.sort((a, b) => b.score - a.score);
    return results.slice(0, limit).map(r => r.herb);
  },

  /** 按分类筛选 */
  filterByCategory(herbs, categoryKey) {
    return herbs.filter(h => h.category === categoryKey);
  },

  /** 筛选药食同源 */
  filterFoodTherapy(herbs) {
    return herbs.filter(h => h.food_therapy === true);
  },

  /** 症状关键词匹配 */
  searchBySymptoms(symptoms, herbs, limit = 12) {
    if (!symptoms || symptoms.trim().length === 0) return [];
    const q = symptoms.trim().toLowerCase();
    const results = [];

    for (const herb of herbs) {
      let score = 0;
      const searchFields = [
        herb.indications_zh || '',
        herb.indications_en || '',
        herb.efficacy_zh || '',
        herb.efficacy_en || '',
        herb.clinical_use || '',
        (herb.keywords || []).join(' ')
      ].join(' ').toLowerCase();

      if (searchFields.includes(q)) score += 50;

      const words = q.split(/[,，、\s]+/);
      for (const word of words) {
        if (word.length < 1) continue;
        if (searchFields.includes(word)) score += 25;
      }

      // 额外关键词匹配
      const kwMap = {
        '咳嗽': ['止咳','化痰','平喘','润肺','清肺'],
        '发热': ['清热','退热','解毒','凉血','泻火'],
        '失眠': ['安神','养心','镇静','催眠','补心'],
        '头痛': ['止痛','祛风','活血','平肝','通络'],
        '感冒': ['解表','散寒','清热','解毒','疏风'],
        '消化不良': ['消食','健脾','和胃','理气','化积'],
        '便秘': ['通便','润肠','泻下','清热','行气'],
        '关节疼痛': ['祛风湿','止痛','活血','通络','强筋骨']
      };

      for (const [kw, related] of Object.entries(kwMap)) {
        if (q.includes(kw)) {
          for (const r of related) {
            if (searchFields.includes(r)) score += 15;
          }
        }
      }

      if (score > 0) {
        results.push({ herb, score });
      }
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, limit).map(r => r.herb);
  }
};