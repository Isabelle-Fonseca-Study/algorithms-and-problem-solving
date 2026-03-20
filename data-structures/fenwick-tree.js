/**
 * Estrutura: Fenwick Tree (Binary Indexed Tree)
 *
 * Para que serve:
 * - Soma de prefixo eficiente
 * - Atualizações rápidas
 *
 * Complexidade:
 * - update: O(log n)
 * - query: O(log n)
 *
 * Uso comum:
 * - Problemas de soma dinâmica
 * - Contagem de elementos
 */

class Fenwick {
    constructor(size) {
        this.size = size;
        this.tree = new Array(size + 1).fill(0);
    }

    update(i, val) {
        while (i <= this.size) {
            this.tree[i] += val;
            i += i & -i;
        }
    }

    query(i) {
        let sum = 0;
        while (i > 0) {
            sum += this.tree[i];
            i -= i & -i;
        }
        return sum;
    }

    rangeQuery(l, r) {
        return this.query(r) - this.query(l - 1);
    }
}

module.exports = Fenwick;