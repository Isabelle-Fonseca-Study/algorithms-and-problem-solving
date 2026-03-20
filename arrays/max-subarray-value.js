/**
 * Problema: Max Subarray Value
 * Plataforma: HackerRank
 *
 * Ideia:
 * Transforma o array alternando sinais e reduz o problema
 * para encontrar o maior subarray sum (Kadane).
 *
 * Complexidade:
 * O(n)
 *
 * Conceitos:
 * - Kadane's Algorithm
 * - Transformação de sinal
 */

function maxSubarrayValue(arr) {
    const n = arr.length;

    let b = new Array(n);
    for (let i = 0; i < n; i++) {
        b[i] = (i % 2 === 0) ? arr[i] : -arr[i];
    }

    let maxEnding = b[0];
    let maxSoFar = b[0];

    let minEnding = b[0];
    let minSoFar = b[0];

    for (let i = 1; i < n; i++) {
        maxEnding = Math.max(b[i], maxEnding + b[i]);
        maxSoFar = Math.max(maxSoFar, maxEnding);

        minEnding = Math.min(b[i], minEnding + b[i]);
        minSoFar = Math.min(minSoFar, minEnding);
    }

    let maxAbs = Math.max(Math.abs(maxSoFar), Math.abs(minSoFar));

    return maxAbs * maxAbs;
}

module.exports = maxSubarrayValue;