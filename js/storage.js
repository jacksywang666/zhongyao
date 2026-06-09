/* =====================================================
   涓崕涓嵂鐧剧 - 鏈湴瀛樺偍妯″潡
   Chinese Materia Medica Encyclopedia - Storage Module
   绠＄悊鏀惰棌澶瑰拰娴忚鍘嗗彶
   ===================================================== */

const Storage = {
  _favKey: 'zhongyao_favorites',
  _historyKey: 'zhongyao_history',
  _maxHistory: 30,

  /** 鑾峰彇鎵€鏈夋敹钘?*/
  getFavorites() {
    try {
      const data = localStorage.getItem(this._favKey);
      return data ? JSON.parse(data) : [];
    } catch (e) { return []; }
  },

  /** 娣诲姞鏀惰棌 */
  addFavorite(id) {
    const favs = this.getFavorites();
    if (!favs.includes(id)) {
      favs.unshift(id);
      localStorage.setItem(this._favKey, JSON.stringify(favs));
      return true;
    }
    return false;
  },

  /** 绉婚櫎鏀惰棌 */
  removeFavorite(id) {
    let favs = this.getFavorites();
    const idx = favs.indexOf(id);
    if (idx > -1) {
      favs.splice(idx, 1);
      localStorage.setItem(this._favKey, JSON.stringify(favs));
      return true;
    }
    return false;
  },

  /** 鍒囨崲鏀惰棌 */
  toggleFavorite(id) {
    if (this.isFavorite(id)) {
      this.removeFavorite(id);
      return false;
    } else {
      this.addFavorite(id);
      return true;
    }
  },

  /** 鏄惁宸叉敹钘?*/
  isFavorite(id) {
    return this.getFavorites().includes(id);
  },

  /** 鑾峰彇鏀惰棌鏁伴噺 */
  getFavoriteCount() {
    return this.getFavorites().length;
  },

  /** 鑾峰彇娴忚鍘嗗彶 */
  getHistory() {
    try {
      const data = localStorage.getItem(this._historyKey);
      return data ? JSON.parse(data) : [];
    } catch (e) { return []; }
  },

  /** 娣诲姞娴忚璁板綍 */
  addHistory(id) {
    let history = this.getHistory();
    history = history.filter(h => h !== id);
    history.unshift(id);
    if (history.length > this._maxHistory) {
      history = history.slice(0, this._maxHistory);
    }
    localStorage.setItem(this._historyKey, JSON.stringify(history));
  },

  /** 鑾峰彇鏈€杩戞祻瑙堬紙鎸囧畾鏁伴噺锛?*/
  getRecentHistory(count = 8) {
    return this.getHistory().slice(0, count);
  },

  /** 娓呴櫎娴忚鍘嗗彶 */
  clearHistory() {
    localStorage.removeItem(this._historyKey);
  }
};
