const fs = require('fs');

let content = fs.readFileSync('src/data/ideData.ts', 'utf-8');

// We need to parse ideData, modify it, and write it back.
// Since it's exported as a TS constant, we can't easily JSON.parse the whole file because of the `export const ideData: IDECategory[] = ` prefix.
const startMarker = 'export const ideData: IDECategory[] = ';
const startIdx = content.indexOf(startMarker);
let jsonStr = content.substring(startIdx + startMarker.length);
if (jsonStr.endsWith(';\n')) jsonStr = jsonStr.slice(0, -2);
else if (jsonStr.endsWith(';')) jsonStr = jsonStr.slice(0, -1);

let data = eval(jsonStr);

let stringsCat = data.find(c => c.category === 'Strings');
if (stringsCat) {
  // 1. KMP Algorithm
  let kmp = stringsCat.algorithms.find(a => a.id === 'kmp');
  if (kmp) {
    kmp.starterCode.cpp = `#include <iostream>
#include <vector>
#include <string>
using namespace std;

void computeLPSArray(string pat, int M, vector<int>& lps) {
    int len = 0;
    lps[0] = 0;
    int i = 1;
    while (i < M) {
        if (pat[i] == pat[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
}

void KMPSearch(string pat, string txt) {
    int M = pat.length();
    int N = txt.length();
    vector<int> lps(M);
    computeLPSArray(pat, M, lps);

    int i = 0;
    int j = 0;
    while ((N - i) >= (M - j)) {
        if (pat[j] == txt[i]) {
            j++;
            i++;
        }
        if (j == M) {
            cout << "Pattern found at index " << (i - j) << endl;
            j = lps[j - 1];
        } else if (i < N && pat[j] != txt[i]) {
            if (j != 0)
                j = lps[j - 1];
            else
                i = i + 1;
        }
    }
}

int main() {
    string txt, pat;
    if (cin >> txt >> pat) {
        KMPSearch(pat, txt);
    }
    return 0;
}`;
    kmp.testCases = [
      { input: 'ABABDABACDABABCABAB ABABCABAB', expectedOutput: 'Pattern found at index 10' },
      { input: 'GEEKSFORGEEKS GEEK', expectedOutput: 'Pattern found at index 0\\nPattern found at index 8' }
    ];
  }

  // 2. Z-Algorithm
  let zAlgo = stringsCat.algorithms.find(a => a.id === 'z-algorithm');
  if (zAlgo) {
    zAlgo.starterCode.cpp = `#include <iostream>
#include <vector>
#include <string>
using namespace std;

void getZarr(string str, vector<int>& Z) {
    int n = str.length();
    int L, R, k;
    L = R = 0;
    for (int i = 1; i < n; ++i) {
        if (i > R) {
            L = R = i;
            while (R < n && str[R - L] == str[R])
                R++;
            Z[i] = R - L;
            R--;
        } else {
            k = i - L;
            if (Z[k] < R - i + 1)
                Z[i] = Z[k];
            else {
                L = i;
                while (R < n && str[R - L] == str[R])
                    R++;
                Z[i] = R - L;
                R--;
            }
        }
    }
}

void search(string text, string pattern) {
    string concat = pattern + "$" + text;
    int l = concat.length();
    vector<int> Z(l);
    getZarr(concat, Z);

    for (int i = 0; i < l; ++i) {
        if (Z[i] == pattern.length()) {
            cout << "Pattern found at index " << i - pattern.length() - 1 << endl;
        }
    }
}

int main() {
    string text, pattern;
    if (cin >> text >> pattern) {
        search(text, pattern);
    }
    return 0;
}`;
    zAlgo.testCases = [
      { input: 'GEEKSFORGEEKS GEEK', expectedOutput: 'Pattern found at index 0\\nPattern found at index 8' },
      { input: 'AABAACAADAABAABA AABA', expectedOutput: 'Pattern found at index 0\\nPattern found at index 9\\nPattern found at index 12' }
    ];
  }

  // 3. Rolling Hash
  let rollingHash = stringsCat.algorithms.find(a => a.id === 'rolling-hash');
  if (rollingHash) {
    rollingHash.starterCode.cpp = `#include <iostream>
#include <vector>
#include <string>
using namespace std;

void search(string text, string pattern) {
    int n = text.length();
    int m = pattern.length();
    if (m > n) return;

    const int p = 31;
    const int m_mod = 1e9 + 9;
    
    vector<long long> p_pow(max(n, m));
    p_pow[0] = 1;
    for (int i = 1; i < (int)p_pow.size(); i++)
        p_pow[i] = (p_pow[i-1] * p) % m_mod;

    vector<long long> h(n + 1, 0);
    for (int i = 0; i < n; i++)
        h[i+1] = (h[i] + (text[i] - 'a' + 1) * p_pow[i]) % m_mod;

    long long h_s = 0;
    for (int i = 0; i < m; i++)
        h_s = (h_s + (pattern[i] - 'a' + 1) * p_pow[i]) % m_mod;

    for (int i = 0; i + m - 1 < n; i++) {
        long long cur_h = (h[i+m] + m_mod - h[i]) % m_mod;
        if (cur_h == (h_s * p_pow[i]) % m_mod) {
            cout << "Pattern found at index " << i << endl;
        }
    }
}

int main() {
    string text, pattern;
    if (cin >> text >> pattern) {
        search(text, pattern);
    }
    return 0;
}`;
    rollingHash.testCases = [
      { input: 'abracadabra abra', expectedOutput: 'Pattern found at index 0\\nPattern found at index 7' },
      { input: 'hellohello hell', expectedOutput: 'Pattern found at index 0\\nPattern found at index 5' }
    ];
  }
  
  // 4. Also fix Rabin-Karp output to have newlines so it reads better (like the others).
  let rk = stringsCat.algorithms.find(a => a.id === 'rabin-karp');
  if (rk) {
    rk.starterCode.cpp = rk.starterCode.cpp.replace('cout << "Pattern found at " << i;', 'cout << "Pattern found at index " << i << endl;');
    rk.testCases = [
      { input: 'GEEKSFORGEEKS GEEK', expectedOutput: 'Pattern found at index 0\\nPattern found at index 8' },
      { input: 'AABAACAADAABAABA AABA', expectedOutput: 'Pattern found at index 0\\nPattern found at index 9\\nPattern found at index 12' }
    ];
  }
}

let newDataStr = JSON.stringify(data, null, 2);
let newContent = content.substring(0, startIdx) + startMarker + newDataStr + ';\\n';
fs.writeFileSync('src/data/ideData.ts', newContent, 'utf-8');
console.log('Successfully updated string algorithms!');
