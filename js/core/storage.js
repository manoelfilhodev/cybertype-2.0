// js/core/storage.js
export class Storage {
  constructor(prefix = "cybertype") {
    this.prefix = prefix;
  }

  // 🧠 grava um valor (objeto, número ou string)
  set(key, value) {
    try {
      const fullKey = `${this.prefix}_${key}`;
      localStorage.setItem(fullKey, JSON.stringify(value));
      return true;
    } catch (err) {
      console.error("Erro ao salvar em localStorage:", err);
      return false;
    }
  }

  // 📦 lê um valor salvo
  get(key, defaultValue = null) {
    try {
      const fullKey = `${this.prefix}_${key}`;
      const data = localStorage.getItem(fullKey);
      return data ? JSON.parse(data) : defaultValue;
    } catch (err) {
      console.error("Erro ao ler localStorage:", err);
      return defaultValue;
    }
  }

  // ❌ remove um item
  remove(key) {
    try {
      const fullKey = `${this.prefix}_${key}`;
      localStorage.removeItem(fullKey);
    } catch (err) {
      console.error("Erro ao remover item localStorage:", err);
    }
  }

  // 🧹 limpa tudo do jogo (apenas as chaves com prefixo)
  clearAll() {
    try {
      Object.keys(localStorage).forEach(k => {
        if (k.startsWith(this.prefix + "_")) {
          localStorage.removeItem(k);
        }
      });
      console.info(`[${this.prefix}] dados limpos com sucesso.`);
    } catch (err) {
      console.error("Erro ao limpar dados do jogo:", err);
    }
  }

  // 🏆 manipulação de ranking
  addScore(newScore) {
    const scores = this.get("ranking", []);
    scores.push({
      score: newScore,
      date: new Date().toISOString()
    });
    const sorted = scores.sort((a, b) => b.score - a.score).slice(0, 10);
    this.set("ranking", sorted);
    return sorted;
  }

  getRanking() {
    return this.get("ranking", []);
  }
}
