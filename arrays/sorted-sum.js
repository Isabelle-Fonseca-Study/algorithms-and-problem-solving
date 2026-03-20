/**
 * Problema: Sorted Sum
 * Plataforma: HackerRank
 *
 * Ideia:
 * Evita ordenar o prefixo a cada passo usando Fenwick Tree.
 * Mantém contagem e soma dos elementos já inseridos.
 *
 * Complexidade:
 * O(n log n)
 *
 * Conceitos:
 * - Binary Indexed Tree (Fenwick)
 * - Prefix Sum
 */

function sortedSum(a) {
    const MOD = 1000000007;
    const maxVal = 1000000;

    class Fenwick {
        constructor(size) {
            this.size = size;
            this.tree = new Array(size + 1).fill(0);
        }

        update(i, val) {
            while (i <= this.size) {
                this.tree[i] = (this.tree[i] + val) % MOD;
                i += i & -i;
            }
        }

        query(i) {
            let sum = 0;
            while (i > 0) {
                sum = (sum + this.tree[i]) % MOD;
                i -= i & -i;
            }
            return sum;
        }
    }

    let countBIT = new Fenwick(maxVal);
    let sumBIT = new Fenwick(maxVal);

    let result = 0;
    let prev = 0;

    for (let i = 0; i < a.length; i++) {
        let x = a[i];

        let countLessEqual = countBIT.query(x);
        let sumLessEqual = sumBIT.query(x);

        let countTotal = i;
        let sumTotal = sumBIT.query(maxVal);

        let sumGreater = (sumTotal - sumLessEqual + MOD) % MOD;

        let curr = (
            prev +
            ((countLessEqual + 1) * x) % MOD +
            sumGreater
        ) % MOD;

        result = (result + curr) % MOD;

        countBIT.update(x, 1);
        sumBIT.update(x, x);

        prev = curr;
    }

    return result;
}

module.exports = sortedSum;