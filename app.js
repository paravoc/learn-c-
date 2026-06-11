"use strict";

const TOKEN_BANKS = {
  core: [
    "int",
    "long",
    "double",
    "char",
    "bool",
    "auto",
    "const",
    "constexpr",
    "static",
    "inline",
    "namespace",
    "class",
    "struct",
    "enum",
    "public:",
    "private:",
    "protected:",
    "virtual",
    "override",
    "final",
    "noexcept",
    "explicit",
    "friend",
    "return",
    "if",
    "else",
    "switch",
    "case",
    "default:",
    "for",
    "while",
    "do",
    "break",
    "continue",
    "try",
    "catch",
    "throw",
    "new",
    "delete",
    "nullptr",
    "true",
    "false",
  ],
  stl: [
    "std::vector<int>",
    "std::string",
    "std::array<T,",
    "N>",
    "std::map<Key,",
    "Value>",
    "std::unordered_map",
    "std::set",
    "std::queue",
    "std::stack",
    "std::priority_queue",
    "std::optional",
    "std::variant",
    "std::span",
    "std::unique_ptr",
    "std::shared_ptr",
    "std::make_unique<T>()",
    "std::move(value)",
    "std::forward<T>(arg)",
    "std::begin(data)",
    "std::end(data)",
    "std::sort",
    "std::find",
    "std::find_if",
    "std::find_if_not",
    "std::lower_bound",
    "std::upper_bound",
    "std::binary_search",
    "std::equal_range",
    "std::accumulate",
    "std::reduce",
    "std::partial_sum",
    "std::adjacent_difference",
    "std::inclusive_scan",
    "std::exclusive_scan",
    "std::iota",
    "std::count",
    "std::count_if",
    "std::all_of",
    "std::any_of",
    "std::none_of",
    "std::min_element",
    "std::max_element",
    "std::minmax_element",
    "std::nth_element",
    "std::partial_sort",
    "std::stable_sort",
    "std::partition",
    "std::stable_partition",
    "std::partition_point",
    "std::is_sorted",
    "std::is_partitioned",
    "std::unique",
    "std::remove",
    "std::remove_if",
    "std::erase",
    "std::erase_if",
    "std::reverse",
    "std::rotate",
    "std::next_permutation",
    "std::prev_permutation",
    "std::merge",
    "std::inplace_merge",
    "std::set_union",
    "std::set_intersection",
    "std::set_difference",
    "std::set_symmetric_difference",
    "std::copy",
    "std::copy_if",
    "std::copy_n",
    "std::move",
    "std::fill",
    "std::generate",
    "std::transform",
    "std::clamp",
    "std::gcd",
    "std::lcm",
    "std::ranges::sort",
    "std::ranges::find",
    "std::ranges::lower_bound",
    "std::ranges::upper_bound",
    "std::ranges::min_element",
    "std::ranges::max_element",
    "std::ranges::unique",
    "std::ranges::reverse",
    "std::ranges::all_of",
    "std::ranges::any_of",
    "std::views::filter",
    "std::views::transform",
    "std::views::take",
    "std::views::drop",
    "std::views::reverse",
    "std::cout",
    "std::cin",
    "std::endl",
  ],
  syntax: [
    "#include",
    "<iostream>",
    "<vector>",
    "<algorithm>",
    "main()",
    "{",
    "}",
    "(",
    ")",
    "[",
    "]",
    ";",
    "::",
    "->",
    ".",
    ",",
    "=",
    "==",
    "!=",
    "<=",
    ">=",
    "&&",
    "||",
    "++i",
    "--j",
    "i++",
    "+=",
    "-=",
    "*=",
    "/=",
    "&value",
    "*ptr",
    "T&&",
    "const&",
    "operator()",
    "operator==",
    "template<typename",
    "T>",
  ],
  algorithms: [
    "for",
    "(int",
    "i",
    "=",
    "0;",
    "i",
    "<",
    "n;",
    "++i)",
    "{",
    "sum",
    "+=",
    "values[i];",
    "}",
    "if",
    "(left",
    "<=",
    "right)",
    "mid",
    "=",
    "left",
    "+",
    "(right",
    "-",
    "left)",
    "/",
    "2;",
    "while",
    "(!queue.empty())",
    "{",
    "auto",
    "node",
    "=",
    "queue.front();",
    "queue.pop();",
    "}",
    "return",
    "result;",
  ],
};

const CP_ALGORITHM_TOKENS = [
  "sort(a.begin(),a.end());",
  "sort(a.rbegin(),a.rend());",
  "stable_sort(a.begin(),a.end());",
  "partial_sort(a.begin(),a.begin()+k,a.end());",
  "nth_element(a.begin(),a.begin()+k,a.end());",
  "partition(a.begin(),a.end(),pred);",
  "stable_partition(a.begin(),a.end(),pred);",
  "partition_point(a.begin(),a.end(),pred);",
  "is_sorted(a.begin(),a.end())",
  "is_partitioned(a.begin(),a.end(),pred)",
  "lower_bound(a.begin(),a.end(),x)",
  "upper_bound(a.begin(),a.end(),x)",
  "binary_search(a.begin(),a.end(),x)",
  "equal_range(a.begin(),a.end(),x)",
  "min_element(a.begin(),a.end())",
  "max_element(a.begin(),a.end())",
  "minmax_element(a.begin(),a.end())",
  "accumulate(a.begin(),a.end(),0LL)",
  "partial_sum(a.begin(),a.end(),pref.begin())",
  "adjacent_difference(a.begin(),a.end(),diff.begin())",
  "iota(p.begin(),p.end(),0)",
  "next_permutation(p.begin(),p.end())",
  "prev_permutation(p.begin(),p.end())",
  "reverse(a.begin(),a.end());",
  "rotate(a.begin(),a.begin()+k,a.end());",
  "unique(a.begin(),a.end())",
  "erase(unique(a.begin(),a.end()),a.end())",
  "remove(a.begin(),a.end(),x)",
  "remove_if(a.begin(),a.end(),pred)",
  "count(a.begin(),a.end(),x)",
  "count_if(a.begin(),a.end(),pred)",
  "find(a.begin(),a.end(),x)",
  "find_if(a.begin(),a.end(),pred)",
  "all_of(a.begin(),a.end(),pred)",
  "any_of(a.begin(),a.end(),pred)",
  "none_of(a.begin(),a.end(),pred)",
  "merge(a.begin(),a.end(),b.begin(),b.end(),out.begin())",
  "set_union(a.begin(),a.end(),b.begin(),b.end(),out.begin())",
  "set_intersection(a.begin(),a.end(),b.begin(),b.end(),out.begin())",
  "set_difference(a.begin(),a.end(),b.begin(),b.end(),out.begin())",
  "gcd(a,b)",
  "lcm(a,b)",
  "__gcd(a,b)",
  "__builtin_popcount(x)",
  "__builtin_popcountll(x)",
  "__builtin_clz(x)",
  "__builtin_ctz(x)",
  "__builtin_parity(x)",
  "bitset<MAXN>",
  "mask&(1<<i)",
  "mask|=(1<<i)",
  "mask^=(1<<i)",
  "mask&=~(1<<i)",
  "(mask>>i)&1",
  "for(int",
  "mask=0;",
  "mask<(1<<n);",
  "++mask)",
  "for(int",
  "sub=mask;",
  "sub;",
  "sub=(sub-1)&mask)",
  "priority_queue<int>",
  "priority_queue<int,vector<int>,greater<int>>",
  "queue<int>",
  "deque<int>",
  "stack<int>",
  "set<int>",
  "multiset<int>",
  "map<int,int>",
  "unordered_map<int,int>",
  "unordered_set<int>",
  "vector<vector<int>>",
  "pair<int,int>",
  "tuple<int,int,int>",
  "make_pair(x,y)",
  "tie(x,y)=p;",
  "get<0>(t)",
  "emplace_back(x)",
  "push_back(x)",
  "push({d,v});",
  "q.push(v);",
  "q.front();",
  "q.pop();",
  "pq.top();",
  "pq.pop();",
  "auto",
  "[x,y]",
  "=",
  "p;",
  "auto",
  "[d,v]",
  "=",
  "pq.top();",
  "[](int",
  "x){return",
  "x%2==0;}",
  "[&](int",
  "u,int",
  "p)->void",
  "{",
  "};",
  "function<void(int,int)>",
  "dfs",
  "=",
  "[&](int",
  "v,int",
  "p){",
  "};",
  "ios::sync_with_stdio(false);",
  "cin.tie(nullptr);",
  "cout.tie(nullptr);",
  "const",
  "long",
  "long",
  "INF=4e18;",
  "const",
  "int",
  "MOD=1'000'000'007;",
  "vector<int>",
  "dist(n,INF);",
  "vector<int>",
  "parent(n,-1);",
  "vector<char>",
  "used(n,false);",
  "vector<long",
  "long>",
  "dp(n+1,0);",
  "adj[u].push_back(v);",
  "adj[v].push_back(u);",
  "while(!q.empty())",
  "while(!pq.empty())",
  "if(dist[to]>dist[v]+w)",
  "dist[to]=dist[v]+w;",
  "parent[to]=v;",
  "dfs(to,v);",
  "return",
  "ans;",
];

const BATTLE_TOKENS = [
  ...CP_ALGORITHM_TOKENS,
  "#include<bits/stdc++.h>",
  "using",
  "namespace",
  "std;",
  "using",
  "ll=long",
  "long;",
  "using",
  "pii=pair<int,int>;",
  "#define",
  "all(x)",
  "(x).begin(),(x).end()",
  "#define",
  "rall(x)",
  "(x).rbegin(),(x).rend()",
  "#define",
  "sz(x)",
  "(int)(x).size()",
  "template<class",
  "T>",
  "bool",
  "ckmin(T&",
  "a,const",
  "T&",
  "b){return",
  "b<a?a=b,true:false;}",
  "template<class",
  "T>",
  "bool",
  "ckmax(T&",
  "a,const",
  "T&",
  "b){return",
  "a<b?a=b,true:false;}",
  "auto",
  "cmp",
  "=",
  "[](const",
  "auto&",
  "a,const",
  "auto&",
  "b){return",
  "a.second<b.second;};",
  "sort(all(v),cmp);",
  "stable_sort(all(v),cmp);",
  "erase(remove(all(v),x),v.end());",
  "v.erase(unique(all(v)),v.end());",
  "compress",
  "coords",
  "id=lower_bound(all(xs),x)-xs.begin();",
  "Fenwick",
  "SegmentTree",
  "DSU",
  "rollback",
  "sparse_table",
  "binary_lifting",
  "two_pointers",
  "sliding_window",
  "prefix_sum",
  "difference_array",
  "coordinate_compression",
  "dijkstra",
  "bfs",
  "dfs",
  "toposort",
  "kahn",
  "floyd_warshall",
  "bellman_ford",
  "kruskal",
  "prim",
  "lca",
  "z_function",
  "prefix_function",
  "kmp",
  "manacher",
  "rolling_hash",
  "mod_pow",
  "mod_inv",
  "sieve",
  "spf",
  "nCr",
  "factorials",
  "inverse_factorials",
  "matrix_pow",
  "meet_in_the_middle",
  "bitmask_dp",
  "knapsack",
  "lis",
  "longest_increasing_subsequence",
  "monotonic_stack",
  "monotonic_queue",
  "ordered_set",
  "policy_based_data_structure",
  "tree<int,null_type,less<int>,rb_tree_tag,tree_order_statistics_node_update>",
  "find_by_order(k)",
  "order_of_key(x)",
];

const DRILL_BANKS = {
  "stl algorithms": {
    label: "STL algorithms",
    items: [
      {
        title: "sort ascending",
        code: "sort(a.begin(), a.end());",
      },
      {
        title: "sort descending",
        code: "sort(a.rbegin(), a.rend());",
      },
      {
        title: "custom sort by second",
        code: "sort(v.begin(), v.end(), [](const auto& lhs, const auto& rhs) {\n  return lhs.second < rhs.second;\n});",
      },
      {
        title: "stable sort",
        code: "stable_sort(v.begin(), v.end(), cmp);",
      },
      {
        title: "nth_element",
        code: "nth_element(a.begin(), a.begin() + k, a.end());",
      },
      {
        title: "partition",
        code: "auto mid = partition(a.begin(), a.end(), [](int x) {\n  return x < pivot;\n});",
      },
      {
        title: "stable_partition",
        code: "auto mid = stable_partition(a.begin(), a.end(), [](int x) {\n  return x % 2 == 0;\n});",
      },
      {
        title: "lower_bound index",
        code: "int pos = lower_bound(a.begin(), a.end(), x) - a.begin();",
      },
      {
        title: "upper_bound count <= x",
        code: "int cnt = upper_bound(a.begin(), a.end(), x) - a.begin();",
      },
      {
        title: "unique erase",
        code: "sort(a.begin(), a.end());\na.erase(unique(a.begin(), a.end()), a.end());",
      },
      {
        title: "erase remove",
        code: "a.erase(remove(a.begin(), a.end(), x), a.end());",
      },
      {
        title: "erase remove_if",
        code: "a.erase(remove_if(a.begin(), a.end(), [](int x) {\n  return x < 0;\n}), a.end());",
      },
      {
        title: "accumulate long long",
        code: "long long sum = accumulate(a.begin(), a.end(), 0LL);",
      },
      {
        title: "minmax element",
        code: "auto [mn, mx] = minmax_element(a.begin(), a.end());",
      },
      {
        title: "all_of predicate",
        code: "bool ok = all_of(a.begin(), a.end(), [](int x) {\n  return x > 0;\n});",
      },
      {
        title: "count_if predicate",
        description: "Считает количество элементов, подходящих под условие; часто заменяет ручной цикл.",
        code: "int cnt = count_if(a.begin(), a.end(), [](int x) {\n  return x % 2 == 0;\n});",
      },
      {
        title: "find_if position",
        description: "Находит первый элемент по условию и дает итератор; потом можно проверить it != end.",
        code: "auto it = find_if(a.begin(), a.end(), [](int x) {\n  return x >= target;\n});\nif (it != a.end()) {\n  int pos = it - a.begin();\n}",
      },
      {
        title: "partition point",
        description: "После partition или на отсортированном bool-предикате находит границу true/false.",
        code: "auto it = partition_point(a.begin(), a.end(), [](int x) {\n  return x < value;\n});",
      },
      {
        title: "partial sort top k",
        description: "Быстро получить первые k минимальных элементов без полной сортировки всего массива.",
        code: "partial_sort(a.begin(), a.begin() + k, a.end());",
      },
      {
        title: "rotate left k",
        description: "Циклически сдвигает массив: элемент a[k] становится первым.",
        code: "rotate(a.begin(), a.begin() + k, a.end());",
      },
      {
        title: "next permutation loop",
        description: "Перебор всех перестановок в лексикографическом порядке.",
        code: "sort(p.begin(), p.end());\ndo {\n  solve(p);\n} while (next_permutation(p.begin(), p.end()));",
      },
      {
        title: "merge sorted vectors",
        description: "Сливает два отсортированных массива в один отсортированный результат.",
        code: "vector<int> result;\nmerge(a.begin(), a.end(), b.begin(), b.end(), back_inserter(result));",
      },
      {
        title: "set intersection",
        description: "Пересечение двух отсортированных массивов, удобно после sort + unique.",
        code: "vector<int> common;\nset_intersection(a.begin(), a.end(), b.begin(), b.end(), back_inserter(common));",
      },
      {
        title: "transform square",
        description: "Применяет функцию ко всем элементам и записывает результат в другой массив.",
        code: "vector<long long> squares(a.size());\ntransform(a.begin(), a.end(), squares.begin(), [](long long x) {\n  return x * x;\n});",
      },
      {
        title: "copy_if filtered",
        description: "Копирует только элементы, которые проходят предикат.",
        code: "vector<int> positive;\ncopy_if(a.begin(), a.end(), back_inserter(positive), [](int x) {\n  return x > 0;\n});",
      },
      {
        title: "priority queue min heap",
        description: "Мини-куча через greater: top() будет минимальным элементом.",
        code: "priority_queue<int, vector<int>, greater<int>> pq;\npq.push(x);\nint best = pq.top();\npq.pop();",
      },
      {
        title: "map frequency",
        description: "Классический подсчет частот; unordered_map быстрее, map держит порядок ключей.",
        code: "unordered_map<int, int> freq;\nfor (int x : a) {\n  ++freq[x];\n}",
      },
      {
        title: "multiset erase one",
        description: "В multiset erase(value) удалит все равные, поэтому для одного элемента нужен erase(iterator).",
        code: "auto it = ms.find(x);\nif (it != ms.end()) {\n  ms.erase(it);\n}",
      },
      {
        title: "deque sliding minimum",
        description: "Монотонная очередь для минимума на скользящем окне за O(n).",
        code: "deque<int> dq;\nfor (int i = 0; i < n; ++i) {\n  while (!dq.empty() && a[dq.back()] >= a[i]) dq.pop_back();\n  dq.push_back(i);\n  if (dq.front() <= i - k) dq.pop_front();\n  if (i + 1 >= k) answer.push_back(a[dq.front()]);\n}",
      },
      {
        title: "ranges sort projection",
        description: "C++20 ranges позволяет сортировать по полю через projection без ручного компаратора.",
        code: "ranges::sort(v, {}, &Node::value);",
      },
      {
        title: "views filter transform",
        description: "views строят ленивый pipeline; полезно знать синтаксис даже если на контесте используешь редко.",
        code: "auto odds = a\n  | views::filter([](int x) { return x % 2 == 1; })\n  | views::transform([](int x) { return x * x; });",
      },
    ],
  },
  lambdas: {
    label: "Lambdas",
    items: [
      {
        title: "simple lambda",
        code: "auto is_even = [](int x) {\n  return x % 2 == 0;\n};",
      },
      {
        title: "capture by reference",
        code: "auto add_answer = [&](int value) {\n  answer += value;\n};",
      },
      {
        title: "capture by value",
        code: "auto shifted = [base](int x) {\n  return x + base;\n};",
      },
      {
        title: "lambda return type",
        code: "auto divide = [](long long a, long long b) -> long long {\n  return a / b;\n};",
      },
      {
        title: "recursive dfs lambda",
        code: "function<void(int, int)> dfs = [&](int v, int p) {\n  for (int to : g[v]) {\n    if (to == p) continue;\n    dfs(to, v);\n  }\n};",
      },
      {
        title: "generic lambda",
        code: "auto relax = [](auto& current, const auto& candidate) {\n  if (candidate < current) current = candidate;\n};",
      },
      {
        title: "comparator lambda",
        code: "auto cmp = [](const pair<int, int>& a, const pair<int, int>& b) {\n  return a.second < b.second;\n};",
      },
    ],
  },
  "fast templates": {
    label: "Fast templates",
    items: [
      {
        title: "fast io",
        code: "ios::sync_with_stdio(false);\ncin.tie(nullptr);",
      },
      {
        title: "main template",
        code: "#include <bits/stdc++.h>\nusing namespace std;\n\nusing ll = long long;\n\nint main() {\n  ios::sync_with_stdio(false);\n  cin.tie(nullptr);\n\n  return 0;\n}",
      },
      {
        title: "read vector",
        code: "int n;\ncin >> n;\nvector<int> a(n);\nfor (int& x : a) cin >> x;",
      },
      {
        title: "prefix sums",
        code: "vector<long long> pref(n + 1, 0);\nfor (int i = 0; i < n; ++i) {\n  pref[i + 1] = pref[i] + a[i];\n}",
      },
      {
        title: "range sum",
        code: "long long sum = pref[r + 1] - pref[l];",
      },
      {
        title: "coordinate compression",
        code: "vector<int> xs = a;\nsort(xs.begin(), xs.end());\nxs.erase(unique(xs.begin(), xs.end()), xs.end());\nfor (int& x : a) {\n  x = lower_bound(xs.begin(), xs.end(), x) - xs.begin();\n}",
      },
      {
        title: "ckmin ckmax",
        code: "template <class T>\nbool ckmin(T& a, const T& b) {\n  return b < a ? a = b, true : false;\n}\n\ntemplate <class T>\nbool ckmax(T& a, const T& b) {\n  return a < b ? a = b, true : false;\n}",
      },
    ],
  },
  graphs: {
    label: "Graphs",
    items: [
      {
        title: "undirected graph input",
        code: "vector<vector<int>> g(n);\nfor (int i = 0; i < m; ++i) {\n  int u, v;\n  cin >> u >> v;\n  --u; --v;\n  g[u].push_back(v);\n  g[v].push_back(u);\n}",
      },
      {
        title: "bfs distances",
        code: "vector<int> dist(n, -1);\nqueue<int> q;\ndist[s] = 0;\nq.push(s);\nwhile (!q.empty()) {\n  int v = q.front();\n  q.pop();\n  for (int to : g[v]) {\n    if (dist[to] != -1) continue;\n    dist[to] = dist[v] + 1;\n    q.push(to);\n  }\n}",
      },
      {
        title: "dfs recursive",
        code: "function<void(int)> dfs = [&](int v) {\n  used[v] = true;\n  for (int to : g[v]) {\n    if (!used[to]) dfs(to);\n  }\n};",
      },
      {
        title: "dijkstra",
        code: "const long long INF = 4e18;\nvector<long long> dist(n, INF);\npriority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;\ndist[s] = 0;\npq.push({0, s});\nwhile (!pq.empty()) {\n  auto [d, v] = pq.top();\n  pq.pop();\n  if (d != dist[v]) continue;\n  for (auto [to, w] : g[v]) {\n    if (dist[to] > d + w) {\n      dist[to] = d + w;\n      pq.push({dist[to], to});\n    }\n  }\n}",
      },
      {
        title: "toposort kahn",
        code: "queue<int> q;\nfor (int v = 0; v < n; ++v) {\n  if (indeg[v] == 0) q.push(v);\n}\nvector<int> order;\nwhile (!q.empty()) {\n  int v = q.front();\n  q.pop();\n  order.push_back(v);\n  for (int to : g[v]) {\n    if (--indeg[to] == 0) q.push(to);\n  }\n}",
      },
      {
        title: "dsu",
        code: "struct DSU {\n  vector<int> parent, size;\n\n  DSU(int n) : parent(n), size(n, 1) {\n    iota(parent.begin(), parent.end(), 0);\n  }\n\n  int find(int v) {\n    return parent[v] == v ? v : parent[v] = find(parent[v]);\n  }\n\n  bool unite(int a, int b) {\n    a = find(a);\n    b = find(b);\n    if (a == b) return false;\n    if (size[a] < size[b]) swap(a, b);\n    parent[b] = a;\n    size[a] += size[b];\n    return true;\n  }\n};",
      },
    ],
  },
  "dp and search": {
    label: "DP / search",
    items: [
      {
        title: "binary search answer",
        code: "long long left = 0, right = 1e18;\nwhile (left < right) {\n  long long mid = left + (right - left) / 2;\n  if (can(mid)) right = mid;\n  else left = mid + 1;\n}",
      },
      {
        title: "two pointers",
        code: "long long sum = 0;\nint left = 0;\nfor (int right = 0; right < n; ++right) {\n  sum += a[right];\n  while (sum > limit) {\n    sum -= a[left++];\n  }\n}",
      },
      {
        title: "knapsack 0/1",
        code: "vector<long long> dp(W + 1, 0);\nfor (auto [weight, value] : items) {\n  for (int w = W; w >= weight; --w) {\n    dp[w] = max(dp[w], dp[w - weight] + value);\n  }\n}",
      },
      {
        title: "lis length",
        code: "vector<int> d;\nfor (int x : a) {\n  auto it = lower_bound(d.begin(), d.end(), x);\n  if (it == d.end()) d.push_back(x);\n  else *it = x;\n}\nint lis = d.size();",
      },
      {
        title: "bitmask dp loop",
        code: "vector<int> dp(1 << n, INF);\ndp[0] = 0;\nfor (int mask = 0; mask < (1 << n); ++mask) {\n  for (int i = 0; i < n; ++i) {\n    if ((mask >> i) & 1) continue;\n    int next = mask | (1 << i);\n    dp[next] = min(dp[next], dp[mask] + cost[mask][i]);\n  }\n}",
      },
      {
        title: "iterate submasks",
        code: "for (int sub = mask; sub; sub = (sub - 1) & mask) {\n  // sub is a non-empty submask of mask\n}",
      },
    ],
  },
  math: {
    label: "Math",
    items: [
      {
        title: "mod pow",
        code: "long long mod_pow(long long a, long long power, long long mod) {\n  long long result = 1;\n  while (power > 0) {\n    if (power & 1) result = result * a % mod;\n    a = a * a % mod;\n    power >>= 1;\n  }\n  return result;\n}",
      },
      {
        title: "mod inverse prime",
        code: "long long mod_inv(long long x) {\n  return mod_pow(x, MOD - 2, MOD);\n}",
      },
      {
        title: "sieve",
        code: "vector<int> primes;\nvector<bool> is_prime(n + 1, true);\nis_prime[0] = is_prime[1] = false;\nfor (int i = 2; i <= n; ++i) {\n  if (!is_prime[i]) continue;\n  primes.push_back(i);\n  if (1LL * i * i <= n) {\n    for (long long j = 1LL * i * i; j <= n; j += i) {\n      is_prime[j] = false;\n    }\n  }\n}",
      },
      {
        title: "factorials mod",
        code: "vector<long long> fact(n + 1), inv_fact(n + 1);\nfact[0] = 1;\nfor (int i = 1; i <= n; ++i) fact[i] = fact[i - 1] * i % MOD;\ninv_fact[n] = mod_inv(fact[n]);\nfor (int i = n; i > 0; --i) inv_fact[i - 1] = inv_fact[i] * i % MOD;",
      },
      {
        title: "nCr mod",
        code: "long long C(int n, int k) {\n  if (k < 0 || k > n) return 0;\n  return fact[n] * inv_fact[k] % MOD * inv_fact[n - k] % MOD;\n}",
      },
    ],
  },
};

const EXTRA_CP_ALGORITHM_TOKENS = [
  "fenwick.add(i,delta);",
  "fenwick.sum(r)",
  "fenwick.sum(l,r)",
  "seg.set(pos,val);",
  "seg.query(l,r)",
  "lazy.push(v);",
  "build(v,tl,tr);",
  "query(v,tl,tr,l,r);",
  "update(v,tl,tr,pos,val);",
  "sparse[k][i]",
  "lg[r-l+1]",
  "up[v][j]",
  "tin[v]",
  "tout[v]",
  "timer++",
  "is_ancestor(u,v)",
  "lca(u,v)",
  "depth[to]=depth[v]+1;",
  "heavy[v]",
  "head[v]",
  "pos[v]",
  "decompose(v,h);",
  "mt19937 rng(chrono::steady_clock::now().time_since_epoch().count());",
  "uniform_int_distribution<int>(l,r)(rng)",
  "custom_hash",
  "splitmix64(x)",
  "unordered_map<long long,int,custom_hash>",
  "gp_hash_table<int,int>",
  "tree<int,null_type,less<int>,rb_tree_tag,tree_order_statistics_node_update>",
  "ordered_set",
  "find_by_order(k)",
  "order_of_key(x)",
  "prefix_function(s)",
  "z_function(s)",
  "hash(l,r)",
  "base_pow[i]",
  "poly_hash",
  "string_view",
  "s.substr(l,len)",
  "s.find(t)",
  "reverse(s.begin(),s.end());",
  "palindrome",
  "manacher_odd",
  "manacher_even",
  "longest_common_prefix",
  "suffix_array",
  "lcp_array",
  "trie[node][c]",
  "aho_corasick",
  "point",
  "cross(a,b)",
  "dot(a,b)",
  "orientation(a,b,c)",
  "convex_hull(points)",
  "rotate90(p)",
  "dist2(a,b)",
  "line_intersection",
  "ccw",
  "area2(poly)",
  "shoelace",
  "bipartite_matching",
  "kuhn(v)",
  "hopcroft_karp",
  "dinic",
  "add_edge(v,to,cap)",
  "bfs_level_graph",
  "dfs_flow",
  "min_cost_max_flow",
  "bellman_ford_relax",
  "negative_cycle",
  "floyd[k][i][j]",
  "kruskal_edges",
  "mst_weight",
  "euler_tour",
  "bridge",
  "cutpoint",
  "low[v]",
  "tin[v]",
  "scc",
  "kosaraju",
  "tarjan",
  "condensation_graph",
  "mex",
  "grundy",
  "nim_xor",
  "dp[l][r]",
  "divide_and_conquer_dp",
  "knuth_optimization",
  "convex_hull_trick",
  "li_chao_tree",
  "ternary_search",
  "meet_in_the_middle",
  "subset_sum",
  "SOS_dp",
  "mobius",
  "euler_phi",
  "linear_sieve",
  "spf[x]",
  "factorize(x)",
  "ext_gcd(a,b,x,y)",
  "crt",
  "modular_inverse",
  "matrix_multiply",
  "matrix_power",
  "gauss",
  "xor_basis",
  "basis.add(x)",
  "basis.max_xor()",
  "for(int l=0,r=0;r<n;++r)",
  "while(l<=r&&bad())",
  "ans=max(ans,r-l+1);",
  "events.push_back({x,type,id});",
  "sort(events.begin(),events.end());",
  "compress_coordinates",
  "offline_queries",
  "mo_algorithm",
  "block=sqrt(n)",
  "queries.sort(cmp_mo);",
  "add(pos);",
  "remove(pos);",
  "get_answer();",
];

Object.assign(DRILL_BANKS, {
  strings: {
    label: "Strings",
    items: [
      {
        title: "prefix function",
        description: "КМП: по префикс-функции быстро ищутся вхождения шаблона и границы строки.",
        code: "vector<int> prefix_function(const string& s) {\n  int n = s.size();\n  vector<int> pi(n);\n  for (int i = 1; i < n; ++i) {\n    int j = pi[i - 1];\n    while (j > 0 && s[i] != s[j]) j = pi[j - 1];\n    if (s[i] == s[j]) ++j;\n    pi[i] = j;\n  }\n  return pi;\n}",
      },
      {
        title: "z function",
        description: "Z-функция хранит длину совпадения суффикса с префиксом; часто быстрее набирается для поиска подстроки.",
        code: "vector<int> z_function(const string& s) {\n  int n = s.size();\n  vector<int> z(n);\n  for (int i = 1, l = 0, r = 0; i < n; ++i) {\n    if (i <= r) z[i] = min(r - i + 1, z[i - l]);\n    while (i + z[i] < n && s[z[i]] == s[i + z[i]]) ++z[i];\n    if (i + z[i] - 1 > r) {\n      l = i;\n      r = i + z[i] - 1;\n    }\n  }\n  return z;\n}",
      },
      {
        title: "rolling hash",
        description: "Полиномиальный хеш для сравнения подстрок за O(1) после предподсчета.",
        code: "vector<long long> pref(n + 1), power(n + 1, 1);\nfor (int i = 0; i < n; ++i) {\n  pref[i + 1] = (pref[i] * BASE + s[i]) % MOD;\n  power[i + 1] = power[i] * BASE % MOD;\n}\n\nauto get_hash = [&](int l, int r) {\n  return (pref[r] - pref[l] * power[r - l] % MOD + MOD) % MOD;\n};",
      },
      {
        title: "manacher odd",
        description: "Находит радиусы нечетных палиндромов за O(n), полезно для задач на подстроки-палиндромы.",
        code: "vector<int> manacher_odd(const string& s) {\n  int n = s.size();\n  vector<int> d(n);\n  for (int i = 0, l = 0, r = -1; i < n; ++i) {\n    int k = i > r ? 1 : min(d[l + r - i], r - i + 1);\n    while (0 <= i - k && i + k < n && s[i - k] == s[i + k]) ++k;\n    d[i] = k--;\n    if (i + k > r) {\n      l = i - k;\n      r = i + k;\n    }\n  }\n  return d;\n}",
      },
      {
        title: "trie insert",
        description: "Быстрый префиксный бор для словарей, XOR-задач и автоматов.",
        code: "struct Trie {\n  vector<array<int, 26>> next{array<int, 26>{}};\n  vector<int> terminal{0};\n\n  void add(const string& s) {\n    int v = 0;\n    for (char ch : s) {\n      int c = ch - 'a';\n      if (!next[v][c]) {\n        next[v][c] = next.size();\n        next.push_back({});\n        terminal.push_back(0);\n      }\n      v = next[v][c];\n    }\n    ++terminal[v];\n  }\n};",
      },
    ],
  },
  "data structures": {
    label: "Data structures",
    items: [
      {
        title: "fenwick tree",
        description: "Fenwick нужен для сумм на префиксе и точечных обновлений за O(log n).",
        code: "struct Fenwick {\n  int n;\n  vector<long long> bit;\n\n  Fenwick(int n) : n(n), bit(n + 1, 0) {}\n\n  void add(int index, long long delta) {\n    for (++index; index <= n; index += index & -index) bit[index] += delta;\n  }\n\n  long long sum_prefix(int index) const {\n    long long result = 0;\n    for (++index; index > 0; index -= index & -index) result += bit[index];\n    return result;\n  }\n\n  long long sum(int left, int right) const {\n    return sum_prefix(right) - (left == 0 ? 0 : sum_prefix(left - 1));\n  }\n};",
      },
      {
        title: "segment tree iterative",
        description: "Итеративное дерево отрезков короче рекурсивного и удобно для min/max/sum запросов.",
        code: "struct SegTree {\n  int n;\n  vector<long long> tree;\n\n  SegTree(const vector<int>& a) {\n    n = a.size();\n    tree.assign(2 * n, 0);\n    for (int i = 0; i < n; ++i) tree[n + i] = a[i];\n    for (int i = n - 1; i > 0; --i) tree[i] = tree[i << 1] + tree[i << 1 | 1];\n  }\n\n  void set_value(int pos, long long value) {\n    for (tree[pos += n] = value; pos > 1; pos >>= 1) {\n      tree[pos >> 1] = tree[pos] + tree[pos ^ 1];\n    }\n  }\n\n  long long query(int left, int right) const {\n    long long result = 0;\n    for (left += n, right += n; left < right; left >>= 1, right >>= 1) {\n      if (left & 1) result += tree[left++];\n      if (right & 1) result += tree[--right];\n    }\n    return result;\n  }\n};",
      },
      {
        title: "sparse table min",
        description: "Sparse table отвечает на idempotent RMQ, например минимум, за O(1) после O(n log n).",
        code: "vector<int> lg(n + 1);\nfor (int i = 2; i <= n; ++i) lg[i] = lg[i / 2] + 1;\nvector<vector<int>> st(lg[n] + 1, vector<int>(n));\nst[0] = a;\nfor (int k = 1; k <= lg[n]; ++k) {\n  for (int i = 0; i + (1 << k) <= n; ++i) {\n    st[k][i] = min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);\n  }\n}\n\nauto get_min = [&](int l, int r) {\n  int k = lg[r - l + 1];\n  return min(st[k][l], st[k][r - (1 << k) + 1]);\n};",
      },
      {
        title: "ordered set pbds",
        description: "PBDS дает k-й элемент и количество элементов меньше x за O(log n).",
        code: "#include <ext/pb_ds/assoc_container.hpp>\n#include <ext/pb_ds/tree_policy.hpp>\nusing namespace __gnu_pbds;\n\ntemplate <class T>\nusing ordered_set = tree<T, null_type, less<T>, rb_tree_tag, tree_order_statistics_node_update>;\n\nordered_set<int> os;\nos.insert(x);\nint less_count = os.order_of_key(x);\nint kth = *os.find_by_order(k);",
      },
    ],
  },
  "advanced graphs": {
    label: "Advanced graphs",
    items: [
      {
        title: "binary lifting lca",
        description: "LCA через двоичные подъемы: быстро отвечать на общего предка в дереве.",
        code: "const int LOG = 20;\nvector<array<int, LOG>> up(n);\nvector<int> depth(n);\n\nfunction<void(int, int)> dfs = [&](int v, int p) {\n  up[v][0] = p;\n  for (int j = 1; j < LOG; ++j) up[v][j] = up[up[v][j - 1]][j - 1];\n  for (int to : g[v]) {\n    if (to == p) continue;\n    depth[to] = depth[v] + 1;\n    dfs(to, v);\n  }\n};",
      },
      {
        title: "bridge dfs",
        description: "По tin/low находятся мосты, точки сочленения и компоненты реберной двусвязности.",
        code: "vector<int> tin(n, -1), low(n, -1);\nint timer = 0;\nfunction<void(int, int)> dfs = [&](int v, int parent_edge) {\n  tin[v] = low[v] = timer++;\n  for (auto [to, id] : g[v]) {\n    if (id == parent_edge) continue;\n    if (tin[to] != -1) {\n      low[v] = min(low[v], tin[to]);\n    } else {\n      dfs(to, id);\n      low[v] = min(low[v], low[to]);\n      if (low[to] > tin[v]) bridges.push_back(id);\n    }\n  }\n};",
      },
      {
        title: "kuhn matching",
        description: "Кун для максимального паросочетания в двудольном графе, часто хватает на средние ограничения.",
        code: "vector<int> match_right(m, -1);\nfunction<bool(int)> kuhn = [&](int v) {\n  if (used[v]) return false;\n  used[v] = true;\n  for (int to : g[v]) {\n    if (match_right[to] == -1 || kuhn(match_right[to])) {\n      match_right[to] = v;\n      return true;\n    }\n  }\n  return false;\n};",
      },
      {
        title: "dinic maxflow skeleton",
        description: "Dinic нужен для max flow/min cut; главное запомнить ребро, обратное ребро, bfs уровней и dfs потока.",
        code: "struct Edge { int to, rev; long long cap; };\nvector<vector<Edge>> g;\n\nvoid add_edge(int v, int to, long long cap) {\n  Edge a{to, (int)g[to].size(), cap};\n  Edge b{v, (int)g[v].size(), 0};\n  g[v].push_back(a);\n  g[to].push_back(b);\n}",
      },
    ],
  },
  geometry: {
    label: "Geometry",
    items: [
      {
        title: "point ops",
        description: "Минимальный набор для геометрии: сложение, вычитание, dot, cross.",
        code: "struct Point {\n  long long x, y;\n\n  Point operator-(const Point& other) const {\n    return {x - other.x, y - other.y};\n  }\n};\n\nlong long cross(Point a, Point b) {\n  return a.x * b.y - a.y * b.x;\n}\n\nlong long dot(Point a, Point b) {\n  return a.x * b.x + a.y * b.y;\n}",
      },
      {
        title: "orientation",
        description: "Знак cross показывает поворот: против часовой, по часовой или коллинеарность.",
        code: "int orientation(Point a, Point b, Point c) {\n  long long value = cross(b - a, c - a);\n  if (value > 0) return 1;\n  if (value < 0) return -1;\n  return 0;\n}",
      },
      {
        title: "convex hull",
        description: "Монотонная цепь строит выпуклую оболочку за O(n log n).",
        code: "vector<Point> convex_hull(vector<Point> p) {\n  sort(p.begin(), p.end(), [](Point a, Point b) {\n    return tie(a.x, a.y) < tie(b.x, b.y);\n  });\n  vector<Point> hull;\n  for (Point pt : p) {\n    while (hull.size() >= 2 && cross(hull.back() - hull[hull.size() - 2], pt - hull.back()) <= 0) {\n      hull.pop_back();\n    }\n    hull.push_back(pt);\n  }\n  int lower_size = hull.size();\n  for (int i = (int)p.size() - 2; i >= 0; --i) {\n    Point pt = p[i];\n    while ((int)hull.size() > lower_size && cross(hull.back() - hull[hull.size() - 2], pt - hull.back()) <= 0) {\n      hull.pop_back();\n    }\n    hull.push_back(pt);\n  }\n  if (!hull.empty()) hull.pop_back();\n  return hull;\n}",
      },
    ],
  },
});

Object.assign(DRILL_BANKS, {
  vector: {
    label: "Vector",
    items: [
      {
        title: "vector create read",
        description: "Базовое создание vector фиксированного размера и быстрый ввод всех элементов.",
        code: "int n;\ncin >> n;\nvector<int> a(n);\nfor (int& x : a) {\n  cin >> x;\n}",
      },
      {
        title: "vector push emplace",
        description: "push_back копирует/перемещает готовое значение, emplace_back строит элемент сразу внутри vector.",
        code: "vector<pair<int, int>> edges;\nedges.push_back({u, v});\nedges.emplace_back(u, v);",
      },
      {
        title: "vector reserve",
        description: "reserve заранее выделяет память и снижает число реаллокаций при большом количестве push_back.",
        code: "vector<int> values;\nvalues.reserve(n);\nfor (int i = 0; i < n; ++i) {\n  values.push_back(read_value());\n}",
      },
      {
        title: "vector resize assign clear",
        description: "resize меняет размер, assign перезаполняет, clear удаляет элементы без обязательного освобождения capacity.",
        code: "a.resize(n);\na.assign(n, 0);\na.clear();",
      },
      {
        title: "vector erase one position",
        description: "erase по итератору удаляет один элемент, но все элементы справа сдвигаются за O(n).",
        code: "if (pos >= 0 && pos < (int)a.size()) {\n  a.erase(a.begin() + pos);\n}",
      },
      {
        title: "vector erase range",
        description: "Удаление полуинтервала [l, r), стандартный синтаксис для vector/string/deque.",
        code: "a.erase(a.begin() + l, a.begin() + r);",
      },
      {
        title: "vector front back empty",
        description: "front/back можно вызывать только если контейнер не пустой.",
        code: "if (!a.empty()) {\n  int first = a.front();\n  int last = a.back();\n}",
      },
      {
        title: "vector 2d",
        description: "Частая заготовка для таблиц DP, матриц и графов без весов.",
        code: "vector<vector<int>> dp(n, vector<int>(m, INF));",
      },
      {
        title: "vector sort unique compression base",
        description: "Сортировка плюс удаление дублей: база для координатного сжатия.",
        code: "sort(xs.begin(), xs.end());\nxs.erase(unique(xs.begin(), xs.end()), xs.end());",
      },
      {
        title: "vector lower bound id",
        description: "Получить индекс сжатой координаты или позицию вставки в отсортированном vector.",
        code: "int id = lower_bound(xs.begin(), xs.end(), x) - xs.begin();",
      },
    ],
  },
  "string functions": {
    label: "String",
    items: [
      {
        title: "getline after int",
        description: "После cin >> n нужен ignore, чтобы getline не прочитал остаток строки.",
        code: "int n;\ncin >> n;\ncin.ignore(numeric_limits<streamsize>::max(), '\\n');\nstring line;\ngetline(cin, line);",
      },
      {
        title: "string substr",
        description: "substr(pos, len) берет подстроку длины len начиная с pos.",
        code: "string part = s.substr(pos, len);",
      },
      {
        title: "string find",
        description: "find возвращает string::npos, если подстрока не найдена.",
        code: "size_t pos = s.find(pattern);\nif (pos != string::npos) {\n  cout << pos << '\\n';\n}",
      },
      {
        title: "string rfind",
        description: "rfind ищет последнее вхождение подстроки или символа.",
        code: "size_t pos = s.rfind('/');\nstring name = pos == string::npos ? s : s.substr(pos + 1);",
      },
      {
        title: "string append push pop",
        description: "push_back/pop_back удобны для построения ответа по одному символу.",
        code: "string answer;\nanswer.push_back(ch);\nif (!answer.empty()) answer.pop_back();\nanswer += suffix;",
      },
      {
        title: "string stoi stoll",
        description: "stoi/stoll переводят строку в число, to_string делает обратное.",
        code: "int x = stoi(token);\nlong long y = stoll(big_token);\nstring s = to_string(x + y);",
      },
      {
        title: "string sort chars",
        description: "Строку можно сортировать как контейнер символов.",
        code: "sort(s.begin(), s.end());\ns.erase(unique(s.begin(), s.end()), s.end());",
      },
      {
        title: "string reverse palindrome",
        description: "Быстрая проверка палиндрома через reversed copy.",
        code: "string t = s;\nreverse(t.begin(), t.end());\nbool palindrome = s == t;",
      },
      {
        title: "string char checks",
        description: "Функции ctype требуют cast к unsigned char в строгом коде, но на контестах часто пишут кратко.",
        code: "if (isdigit(ch)) digit_count++;\nif (isalpha(ch)) letter_count++;\nch = tolower(ch);",
      },
      {
        title: "string split by spaces",
        description: "stringstream быстро разбивает строку по пробелам.",
        code: "stringstream ss(line);\nstring word;\nwhile (ss >> word) {\n  words.push_back(word);\n}",
      },
    ],
  },
  "map unordered_map": {
    label: "Map / unordered_map",
    items: [
      {
        title: "unordered_map frequency",
        description: "Главный шаблон словаря частот для чисел и строк.",
        code: "unordered_map<int, int> freq;\nfor (int x : a) {\n  ++freq[x];\n}",
      },
      {
        title: "unordered_map reserve",
        description: "reserve и max_load_factor снижают риск медленной работы unordered_map на больших данных.",
        code: "unordered_map<long long, int> mp;\nmp.reserve(n * 2);\nmp.max_load_factor(0.7);",
      },
      {
        title: "map find contains",
        description: "find не создает ключ, в отличие от operator[]. В C++20 есть contains.",
        code: "auto it = mp.find(key);\nif (it != mp.end()) {\n  cout << it->second << '\\n';\n}\nif (mp.contains(key)) {\n  ++answer;\n}",
      },
      {
        title: "map lower upper bound",
        description: "В ordered map lower_bound/upper_bound работают по ключам за O(log n).",
        code: "auto it = mp.lower_bound(x);\nif (it != mp.end()) {\n  auto [key, value] = *it;\n}",
      },
      {
        title: "map erase while iterate",
        description: "Безопасное удаление при обходе: erase возвращает следующий итератор.",
        code: "for (auto it = mp.begin(); it != mp.end(); ) {\n  if (bad(it->first, it->second)) it = mp.erase(it);\n  else ++it;\n}",
      },
      {
        title: "map iterate pairs",
        description: "Structured bindings дают короткий обход key/value.",
        code: "for (auto [key, value] : mp) {\n  cout << key << ' ' << value << '\\n';\n}",
      },
      {
        title: "unordered_map vector bucket",
        description: "Словарь списков: частый паттерн для группировки по ключу.",
        code: "unordered_map<int, vector<int>> positions;\nfor (int i = 0; i < n; ++i) {\n  positions[a[i]].push_back(i);\n}",
      },
      {
        title: "map prefix sums by key",
        description: "map хранит ключи отсортированными, поэтому подходит для sweep line и событий.",
        code: "map<int, long long> delta;\ndelta[l] += value;\ndelta[r + 1] -= value;\nlong long current = 0;\nfor (auto [x, d] : delta) {\n  current += d;\n}",
      },
    ],
  },
  "set multiset": {
    label: "Set / multiset",
    items: [
      {
        title: "set insert find erase",
        description: "set хранит уникальные элементы отсортированными, все базовые операции O(log n).",
        code: "set<int> s;\ns.insert(x);\nif (s.find(x) != s.end()) {\n  s.erase(x);\n}",
      },
      {
        title: "set lower upper",
        description: "lower_bound ищет первый элемент >= x, upper_bound первый > x.",
        code: "auto it = s.lower_bound(x);\nif (it != s.end()) {\n  int value = *it;\n}",
      },
      {
        title: "set predecessor",
        description: "Предыдущий элемент нужно брать аккуратно: нельзя делать --begin().",
        code: "auto it = s.lower_bound(x);\nif (it != s.begin()) {\n  --it;\n  int predecessor = *it;\n}",
      },
      {
        title: "multiset erase one",
        description: "В multiset erase(x) удалит все x, поэтому один экземпляр удаляют через iterator.",
        code: "auto it = ms.find(x);\nif (it != ms.end()) {\n  ms.erase(it);\n}",
      },
      {
        title: "multiset min max",
        description: "begin() дает минимум, prev(end()) дает максимум.",
        code: "int mn = *ms.begin();\nint mx = *prev(ms.end());",
      },
      {
        title: "multiset sliding window",
        description: "База для задач на окно: добавить справа, удалить слева, быстро читать min/max.",
        code: "multiset<int> window;\nwindow.insert(a[r]);\nif (r >= k) {\n  window.erase(window.find(a[r - k]));\n}\nint minimum = *window.begin();",
      },
    ],
  },
  "queue stack deque": {
    label: "Queue / stack / deque",
    items: [
      {
        title: "queue bfs core",
        description: "queue: push, front, pop. База для BFS.",
        code: "queue<int> q;\nq.push(start);\nwhile (!q.empty()) {\n  int v = q.front();\n  q.pop();\n}",
      },
      {
        title: "stack dfs iterative",
        description: "stack: push, top, pop. Удобно заменить рекурсию на итеративный DFS.",
        code: "stack<int> st;\nst.push(start);\nwhile (!st.empty()) {\n  int v = st.top();\n  st.pop();\n}",
      },
      {
        title: "deque both ends",
        description: "deque умеет push/pop с обеих сторон за O(1).",
        code: "deque<int> dq;\ndq.push_back(x);\ndq.push_front(y);\ndq.pop_back();\ndq.pop_front();",
      },
      {
        title: "deque 0-1 bfs",
        description: "0-1 BFS: ребро веса 0 кладем в начало, веса 1 в конец.",
        code: "if (dist[to] > dist[v] + w) {\n  dist[to] = dist[v] + w;\n  if (w == 0) dq.push_front(to);\n  else dq.push_back(to);\n}",
      },
      {
        title: "monotonic deque max",
        description: "Монотонная очередь для максимума на окне.",
        code: "while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();\ndq.push_back(i);\nif (dq.front() <= i - k) dq.pop_front();\nint maximum = a[dq.front()];",
      },
    ],
  },
  "priority queue": {
    label: "Priority queue",
    items: [
      {
        title: "max heap",
        description: "priority_queue по умолчанию максимум наверху.",
        code: "priority_queue<int> pq;\npq.push(x);\nint largest = pq.top();\npq.pop();",
      },
      {
        title: "min heap",
        description: "Мини-куча через greater и vector как контейнер.",
        code: "priority_queue<int, vector<int>, greater<int>> pq;\npq.push(x);\nint smallest = pq.top();\npq.pop();",
      },
      {
        title: "priority queue pair",
        description: "pair сортируется лексикографически; для Dijkstra обычно кладут {distance, vertex}.",
        code: "priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;\npq.push({dist[start], start});",
      },
      {
        title: "lazy deletion heap",
        description: "Если из heap нельзя удалить произвольный элемент, часто используют ленивое удаление.",
        code: "while (!pq.empty() && deleted[pq.top().second]) {\n  pq.pop();\n}\nif (!pq.empty()) {\n  auto [value, id] = pq.top();\n}",
      },
    ],
  },
  "bitset pair tuple": {
    label: "Bitset / pair / tuple",
    items: [
      {
        title: "bitset basics",
        description: "bitset хранит фиксированное число битов и быстро делает &, |, ^, count.",
        code: "bitset<MAXN> bits;\nbits.set(i);\nbits.reset(j);\nbits.flip(k);\nint ones = bits.count();",
      },
      {
        title: "bitset shifts",
        description: "Сдвиги bitset часто используются в subset sum DP.",
        code: "bitset<MAX_SUM + 1> can;\ncan[0] = 1;\nfor (int x : a) {\n  can |= can << x;\n}",
      },
      {
        title: "pair structured binding",
        description: "Structured binding делает код с pair короче и читабельнее.",
        code: "pair<int, int> p = {x, y};\nauto [first, second] = p;",
      },
      {
        title: "tuple tie get",
        description: "tuple хранит несколько значений; get<N> достает поле по индексу.",
        code: "tuple<int, int, string> item = {id, score, name};\nauto [id_value, score_value, name_value] = item;\nint id_again = get<0>(item);",
      },
      {
        title: "sort vector tuple",
        description: "tuple и pair сортируются лексикографически без компаратора.",
        code: "vector<tuple<int, int, int>> events;\nevents.push_back({x, type, id});\nsort(events.begin(), events.end());",
      },
    ],
  },
});

DRILL_BANKS.vector.items.push(
  {
    title: "vector init value",
    description: "Create vector with n equal values.",
    code: "vector<int> a(n, -1);",
  },
  {
    title: "vector from range",
    description: "Copy half-open range [l, r) into a new vector.",
    code: "vector<int> part(a.begin() + l, a.begin() + r);",
  },
  {
    title: "vector copy",
    description: "Make an independent copy of another vector.",
    code: "vector<int> b = a;",
  },
  {
    title: "vector swap",
    description: "Swap contents in O(1) by exchanging internal buffers.",
    code: "a.swap(b);",
  },
  {
    title: "vector shrink capacity",
    description: "Ask vector to release unused reserved memory.",
    code: "a.shrink_to_fit();",
  },
  {
    title: "vector insert one",
    description: "Insert one element before position pos.",
    code: "a.insert(a.begin() + pos, value);",
  },
  {
    title: "vector insert range",
    description: "Insert all elements of b into a at position pos.",
    code: "a.insert(a.begin() + pos, b.begin(), b.end());",
  },
  {
    title: "vector erase remove if",
    description: "Remove all elements matching predicate.",
    code: "a.erase(remove_if(a.begin(), a.end(), [](int x) {\n  return x < 0;\n}), a.end());",
  },
  {
    title: "vector remove value",
    description: "Remove all elements equal to value.",
    code: "a.erase(remove(a.begin(), a.end(), value), a.end());",
  },
  {
    title: "vector sort custom",
    description: "Sort structs or pairs with a custom comparator.",
    code: "sort(a.begin(), a.end(), [](const auto& lhs, const auto& rhs) {\n  return lhs.key < rhs.key;\n});",
  },
  {
    title: "vector stable sort custom",
    description: "Stable custom sort keeps original order for equivalent keys.",
    code: "stable_sort(a.begin(), a.end(), [](const auto& lhs, const auto& rhs) {\n  return lhs.score > rhs.score;\n});",
  },
  {
    title: "vector descending sort",
    description: "Sort values descending.",
    code: "sort(a.begin(), a.end(), greater<int>());",
  },
  {
    title: "vector reverse",
    description: "Reverse vector in place.",
    code: "reverse(a.begin(), a.end());",
  },
  {
    title: "vector rotate",
    description: "Move a[k] to the beginning.",
    code: "rotate(a.begin(), a.begin() + k, a.end());",
  },
  {
    title: "vector nth element",
    description: "Place k-th order statistic at index k.",
    code: "nth_element(a.begin(), a.begin() + k, a.end());",
  },
  {
    title: "vector top k sorted",
    description: "Sort only first k smallest elements.",
    code: "partial_sort(a.begin(), a.begin() + k, a.end());",
  },
  {
    title: "vector min element index",
    description: "Find index of minimum element.",
    code: "int pos = min_element(a.begin(), a.end()) - a.begin();",
  },
  {
    title: "vector max element index",
    description: "Find index of maximum element.",
    code: "int pos = max_element(a.begin(), a.end()) - a.begin();",
  },
  {
    title: "vector minmax values",
    description: "Get min and max iterators in one pass.",
    code: "auto [mn, mx] = minmax_element(a.begin(), a.end());",
  },
  {
    title: "vector count value",
    description: "Count exact value occurrences.",
    code: "int cnt = count(a.begin(), a.end(), x);",
  },
  {
    title: "vector count predicate",
    description: "Count values matching predicate.",
    code: "int cnt = count_if(a.begin(), a.end(), [](int x) {\n  return x % 2 == 0;\n});",
  },
  {
    title: "vector find value",
    description: "Find first exact value.",
    code: "auto it = find(a.begin(), a.end(), x);\nif (it != a.end()) {\n  int pos = it - a.begin();\n}",
  },
  {
    title: "vector binary search",
    description: "Check if sorted vector contains x.",
    code: "bool exists = binary_search(a.begin(), a.end(), x);",
  },
  {
    title: "vector equal range count",
    description: "Count occurrences of x in sorted vector.",
    code: "auto [left, right] = equal_range(a.begin(), a.end(), x);\nint cnt = right - left;",
  },
  {
    title: "vector lower bound safe",
    description: "Use lower_bound and check bounds before dereference.",
    code: "auto it = lower_bound(a.begin(), a.end(), x);\nif (it != a.end()) {\n  int value = *it;\n}",
  },
  {
    title: "vector prefix sum",
    description: "Build prefix sums with pref[0] = 0.",
    code: "vector<long long> pref(a.size() + 1);\nfor (int i = 0; i < (int)a.size(); ++i) {\n  pref[i + 1] = pref[i] + a[i];\n}",
  },
  {
    title: "vector suffix sum",
    description: "Build suffix sums from right to left.",
    code: "vector<long long> suff(n + 1);\nfor (int i = n - 1; i >= 0; --i) {\n  suff[i] = suff[i + 1] + a[i];\n}",
  },
  {
    title: "vector range sum",
    description: "Get sum on [l, r] from prefix sums.",
    code: "long long sum = pref[r + 1] - pref[l];",
  },
  {
    title: "vector adjacent diff",
    description: "Difference between adjacent elements.",
    code: "vector<int> diff(n);\nadjacent_difference(a.begin(), a.end(), diff.begin());",
  },
  {
    title: "vector partial sums stl",
    description: "STL prefix sums into another vector.",
    code: "vector<long long> pref(n);\npartial_sum(a.begin(), a.end(), pref.begin());",
  },
  {
    title: "vector iota permutation",
    description: "Create 0..n-1 permutation.",
    code: "vector<int> p(n);\niota(p.begin(), p.end(), 0);",
  },
  {
    title: "vector next permutation",
    description: "Iterate permutations in lexicographic order.",
    code: "sort(p.begin(), p.end());\ndo {\n  solve(p);\n} while (next_permutation(p.begin(), p.end()));",
  },
  {
    title: "vector transform",
    description: "Apply function to all elements.",
    code: "vector<long long> b(a.size());\ntransform(a.begin(), a.end(), b.begin(), [](long long x) {\n  return x * x;\n});",
  },
  {
    title: "vector filter copy_if",
    description: "Copy only elements satisfying predicate.",
    code: "vector<int> good;\ncopy_if(a.begin(), a.end(), back_inserter(good), [](int x) {\n  return x > 0;\n});",
  },
  {
    title: "vector merge sorted",
    description: "Merge two sorted vectors.",
    code: "vector<int> result;\nmerge(a.begin(), a.end(), b.begin(), b.end(), back_inserter(result));",
  },
  {
    title: "vector set union",
    description: "Union of two sorted unique vectors.",
    code: "vector<int> result;\nset_union(a.begin(), a.end(), b.begin(), b.end(), back_inserter(result));",
  },
  {
    title: "vector set intersection",
    description: "Intersection of two sorted unique vectors.",
    code: "vector<int> result;\nset_intersection(a.begin(), a.end(), b.begin(), b.end(), back_inserter(result));",
  },
  {
    title: "vector all any none",
    description: "Quick predicate checks over all elements.",
    code: "bool all_positive = all_of(a.begin(), a.end(), [](int x) { return x > 0; });\nbool has_zero = any_of(a.begin(), a.end(), [](int x) { return x == 0; });\nbool no_bad = none_of(a.begin(), a.end(), [](int x) { return x < -INF; });",
  },
  {
    title: "vector partition",
    description: "Move matching elements before non-matching ones.",
    code: "auto mid = partition(a.begin(), a.end(), [](int x) {\n  return x < pivot;\n});",
  },
  {
    title: "vector emplace matrix row",
    description: "Append a whole row into 2D vector.",
    code: "vector<vector<int>> matrix;\nmatrix.emplace_back(m, 0);",
  }
);

DRILL_BANKS["string functions"].items.push(
  {
    title: "string init repeated char",
    description: "Create string with n copies of one character.",
    code: "string s(n, '0');",
  },
  {
    title: "string length empty",
    description: "Check size and empty state.",
    code: "if (!s.empty()) {\n  int n = s.size();\n}",
  },
  {
    title: "string front back",
    description: "Read first and last characters safely.",
    code: "if (!s.empty()) {\n  char first = s.front();\n  char last = s.back();\n}",
  },
  {
    title: "string push char",
    description: "Append one character.",
    code: "s.push_back(ch);",
  },
  {
    title: "string pop char",
    description: "Remove last character if it exists.",
    code: "if (!s.empty()) {\n  s.pop_back();\n}",
  },
  {
    title: "string append string",
    description: "Append another string or literal.",
    code: "s += other;\ns.append(\"suffix\");",
  },
  {
    title: "string insert char",
    description: "Insert one character at position pos.",
    code: "s.insert(s.begin() + pos, ch);",
  },
  {
    title: "string insert text",
    description: "Insert substring at index pos.",
    code: "s.insert(pos, text);",
  },
  {
    title: "string erase pos len",
    description: "Erase len characters starting from pos.",
    code: "s.erase(pos, len);",
  },
  {
    title: "string erase char iterator",
    description: "Erase one character by iterator.",
    code: "s.erase(s.begin() + pos);",
  },
  {
    title: "string erase remove char",
    description: "Remove every occurrence of a character.",
    code: "s.erase(remove(s.begin(), s.end(), ch), s.end());",
  },
  {
    title: "string erase spaces",
    description: "Remove all whitespace characters.",
    code: "s.erase(remove_if(s.begin(), s.end(), [](unsigned char c) {\n  return isspace(c);\n}), s.end());",
  },
  {
    title: "string replace segment",
    description: "Replace substring [pos, pos + len).",
    code: "s.replace(pos, len, replacement);",
  },
  {
    title: "string compare",
    description: "Lexicographic comparison works with normal operators.",
    code: "if (a < b) {\n  swap(a, b);\n}",
  },
  {
    title: "string starts with",
    description: "C++20 starts_with for prefix checks.",
    code: "if (s.starts_with(prefix)) {\n  answer++;\n}",
  },
  {
    title: "string ends with",
    description: "C++20 ends_with for suffix checks.",
    code: "if (s.ends_with(suffix)) {\n  answer++;\n}",
  },
  {
    title: "string manual prefix",
    description: "Prefix check without C++20.",
    code: "bool ok = s.size() >= p.size() && s.compare(0, p.size(), p) == 0;",
  },
  {
    title: "string manual suffix",
    description: "Suffix check without C++20.",
    code: "bool ok = s.size() >= t.size() && s.compare(s.size() - t.size(), t.size(), t) == 0;",
  },
  {
    title: "string find char",
    description: "Find first occurrence of a character.",
    code: "size_t pos = s.find(ch);\nif (pos != string::npos) {\n  use(pos);\n}",
  },
  {
    title: "string find from position",
    description: "Continue search from a known index.",
    code: "size_t pos = s.find(pattern, start_pos);",
  },
  {
    title: "string find all occurrences",
    description: "Collect all occurrences of pattern.",
    code: "vector<int> positions;\nfor (size_t pos = s.find(pattern); pos != string::npos; pos = s.find(pattern, pos + 1)) {\n  positions.push_back(pos);\n}",
  },
  {
    title: "string count char",
    description: "Count one character.",
    code: "int cnt = count(s.begin(), s.end(), ch);",
  },
  {
    title: "string count digits",
    description: "Count digit characters.",
    code: "int digits = count_if(s.begin(), s.end(), [](unsigned char c) {\n  return isdigit(c);\n});",
  },
  {
    title: "string lowercase all",
    description: "Convert string to lowercase.",
    code: "transform(s.begin(), s.end(), s.begin(), [](unsigned char c) {\n  return tolower(c);\n});",
  },
  {
    title: "string uppercase all",
    description: "Convert string to uppercase.",
    code: "transform(s.begin(), s.end(), s.begin(), [](unsigned char c) {\n  return toupper(c);\n});",
  },
  {
    title: "string trim left",
    description: "Erase leading spaces.",
    code: "s.erase(s.begin(), find_if(s.begin(), s.end(), [](unsigned char c) {\n  return !isspace(c);\n}));",
  },
  {
    title: "string trim right",
    description: "Erase trailing spaces.",
    code: "s.erase(find_if(s.rbegin(), s.rend(), [](unsigned char c) {\n  return !isspace(c);\n}).base(), s.end());",
  },
  {
    title: "string split by char",
    description: "Split string by delimiter character.",
    code: "vector<string> parts;\nstring current;\nstringstream ss(s);\nwhile (getline(ss, current, ',')) {\n  parts.push_back(current);\n}",
  },
  {
    title: "string join vector",
    description: "Join strings with delimiter.",
    code: "string result;\nfor (int i = 0; i < (int)parts.size(); ++i) {\n  if (i > 0) result += ',';\n  result += parts[i];\n}",
  },
  {
    title: "string parse ints line",
    description: "Read all ints from a line.",
    code: "stringstream ss(line);\nint x;\nwhile (ss >> x) {\n  values.push_back(x);\n}",
  },
  {
    title: "string to long long",
    description: "Parse long long.",
    code: "long long value = stoll(s);",
  },
  {
    title: "string from number",
    description: "Convert number to string.",
    code: "string s = to_string(value);",
  },
  {
    title: "string char frequency",
    description: "Frequency of lowercase letters.",
    code: "array<int, 26> freq{};\nfor (char c : s) {\n  ++freq[c - 'a'];\n}",
  },
  {
    title: "string anagram check",
    description: "Check anagrams by sorting.",
    code: "sort(a.begin(), a.end());\nsort(b.begin(), b.end());\nbool same = a == b;",
  },
  {
    title: "string unique chars",
    description: "Get sorted unique characters.",
    code: "sort(s.begin(), s.end());\ns.erase(unique(s.begin(), s.end()), s.end());",
  },
  {
    title: "string reverse in place",
    description: "Reverse string.",
    code: "reverse(s.begin(), s.end());",
  },
  {
    title: "string rotate",
    description: "Cyclic shift string left by k.",
    code: "rotate(s.begin(), s.begin() + k, s.end());",
  },
  {
    title: "string next permutation",
    description: "Generate next lexicographic permutation.",
    code: "sort(s.begin(), s.end());\ndo {\n  solve(s);\n} while (next_permutation(s.begin(), s.end()));",
  },
  {
    title: "string binary representation",
    description: "Build binary representation manually.",
    code: "string bits;\nwhile (x > 0) {\n  bits.push_back(char('0' + (x & 1)));\n  x >>= 1;\n}\nreverse(bits.begin(), bits.end());",
  },
  {
    title: "string remove leading zeros",
    description: "Normalize numeric string.",
    code: "int pos = 0;\nwhile (pos + 1 < (int)s.size() && s[pos] == '0') ++pos;\ns.erase(0, pos);",
  }
);

const STRUCTURE_DRILL_EXTENSIONS = {
  "map unordered_map": [
    {
      title: "map operator increment",
      description: "Useful for ordered frequency maps; operator[] creates missing key with zero value.",
      code: "map<int, int> freq;\nfor (int x : a) {\n  ++freq[x];\n}",
    },
    {
      title: "map update max per key",
      description: "Keep best value for every key.",
      code: "map<int, int> best;\nbest[key] = max(best[key], value);",
    },
    {
      title: "map decrement erase zero",
      description: "Frequency cleanup keeps the map small.",
      code: "if (--freq[x] == 0) {\n  freq.erase(x);\n}",
    },
    {
      title: "unordered_map string frequency",
      description: "Fast word or token frequency counter.",
      code: "unordered_map<string, int> freq;\nfor (const string& word : words) {\n  ++freq[word];\n}",
    },
    {
      title: "unordered_map reserve load",
      description: "Reserve buckets before many insertions.",
      code: "unordered_map<int, int> mp;\nmp.reserve(n * 2);\nmp.max_load_factor(0.7);",
    },
    {
      title: "map first last key",
      description: "Ordered map gives minimum and maximum keys from begin and prev(end).",
      code: "int first_key = mp.begin()->first;\nint last_key = prev(mp.end())->first;",
    },
    {
      title: "map predecessor key",
      description: "Largest key strictly smaller than x.",
      code: "auto it = mp.lower_bound(x);\nif (it != mp.begin()) {\n  --it;\n  int key = it->first;\n}",
    },
    {
      title: "map successor key",
      description: "Smallest key greater or equal to x.",
      code: "auto it = mp.lower_bound(x);\nif (it != mp.end()) {\n  int key = it->first;\n}",
    },
    {
      title: "map range iterate",
      description: "Iterate ordered keys in [left, right].",
      code: "for (auto it = mp.lower_bound(left); it != mp.end() && it->first <= right; ++it) {\n  use(it->first, it->second);\n}",
    },
    {
      title: "map erase range",
      description: "Erase keys in a half-open ordered range.",
      code: "auto first = mp.lower_bound(left);\nauto last = mp.lower_bound(right);\nmp.erase(first, last);",
    },
    {
      title: "map clear size empty",
      description: "Basic container state operations.",
      code: "if (!mp.empty()) {\n  int count = mp.size();\n  mp.clear();\n}",
    },
    {
      title: "map at after find",
      description: "Use at only after checking that the key exists.",
      code: "auto it = mp.find(key);\nif (it != mp.end()) {\n  int value = mp.at(key);\n}",
    },
    {
      title: "map insert if absent",
      description: "insert does not overwrite an existing key.",
      code: "auto [it, inserted] = mp.insert({key, value});\nif (!inserted) {\n  it->second += value;\n}",
    },
    {
      title: "map try emplace vector",
      description: "Create value only when key is absent.",
      code: "auto [it, inserted] = mp.try_emplace(key, vector<int>{});\nit->second.push_back(pos);",
    },
    {
      title: "map insert or assign",
      description: "Overwrite existing key or create a new one.",
      code: "mp.insert_or_assign(key, value);",
    },
    {
      title: "map vector bucket",
      description: "Group positions or ids by ordered key.",
      code: "map<int, vector<int>> bucket;\nbucket[value].push_back(index);",
    },
    {
      title: "map set bucket",
      description: "Group unique ids by key.",
      code: "map<int, set<int>> by_value;\nby_value[value].insert(id);",
    },
    {
      title: "map coordinate id",
      description: "Build value to compressed id table after sorting unique values.",
      code: "map<int, int> id;\nfor (int i = 0; i < (int)xs.size(); ++i) {\n  id[xs[i]] = i;\n}",
    },
    {
      title: "unordered_map positions",
      description: "Store all indexes where each value appears.",
      code: "unordered_map<int, vector<int>> pos;\nfor (int i = 0; i < n; ++i) {\n  pos[a[i]].push_back(i);\n}",
    },
    {
      title: "map frequency to vector",
      description: "Move key-value pairs into vector for custom sorting.",
      code: "vector<pair<int, int>> items(mp.begin(), mp.end());",
    },
    {
      title: "map sort by frequency",
      description: "Sort map contents by value instead of key.",
      code: "vector<pair<int, int>> items(mp.begin(), mp.end());\nsort(items.begin(), items.end(), [](auto a, auto b) {\n  return a.second > b.second;\n});",
    },
    {
      title: "unordered_map contains",
      description: "C++20 direct key existence check.",
      code: "if (mp.contains(key)) {\n  ++answer;\n}",
    },
    {
      title: "map count key",
      description: "count is 0 or 1 for map and unordered_map.",
      code: "if (mp.count(key)) {\n  use(mp[key]);\n}",
    },
    {
      title: "map sweep line delta",
      description: "Difference events for ordered sweep line.",
      code: "map<int, long long> delta;\ndelta[l] += value;\ndelta[r + 1] -= value;",
    },
    {
      title: "map sweep accumulate",
      description: "Process sweep line events in key order.",
      code: "long long current = 0;\nfor (auto [x, change] : delta) {\n  current += change;\n  answer = max(answer, current);\n}",
    },
    {
      title: "unordered_map two sum",
      description: "Classic complement lookup in O(n) average.",
      code: "unordered_map<int, int> seen;\nfor (int x : a) {\n  if (seen.count(target - x)) answer++;\n  ++seen[x];\n}",
    },
    {
      title: "unordered_map prefix sum count",
      description: "Count subarrays with sum k.",
      code: "unordered_map<long long, int> seen;\nseen[0] = 1;\nlong long pref = 0;\nfor (int x : a) {\n  pref += x;\n  answer += seen[pref - k];\n  ++seen[pref];\n}",
    },
    {
      title: "map merge counts",
      description: "Add all frequencies from another map.",
      code: "for (auto [key, value] : other) {\n  freq[key] += value;\n}",
    },
    {
      title: "map min value scan",
      description: "Find key with smallest stored value.",
      code: "auto best = min_element(mp.begin(), mp.end(), [](auto a, auto b) {\n  return a.second < b.second;\n});",
    },
    {
      title: "map erase old keys",
      description: "Erase all keys smaller than limit.",
      code: "while (!mp.empty() && mp.begin()->first < limit) {\n  mp.erase(mp.begin());\n}",
    },
    {
      title: "nested map count",
      description: "Two-dimensional frequency table.",
      code: "map<int, map<int, int>> cnt;\n++cnt[x][y];",
    },
    {
      title: "map char frequency",
      description: "Ordered character counts.",
      code: "map<char, int> freq;\nfor (char c : s) {\n  ++freq[c];\n}",
    },
    {
      title: "map word frequency output",
      description: "Print words in lexicographic order with counts.",
      code: "map<string, int> freq;\nfor (const string& word : words) ++freq[word];\nfor (auto [word, count] : freq) cout << word << ' ' << count << '\\n';",
    },
    {
      title: "unordered_map long long",
      description: "Use long long keys for prefix sums or hashes.",
      code: "unordered_map<long long, int> cnt;\n++cnt[value];",
    },
    {
      title: "map pair key",
      description: "pair works as ordered key without a custom comparator.",
      code: "map<pair<int, int>, int> dist;\ndist[{x, y}] = steps;",
    },
    {
      title: "map emplace hint",
      description: "Hint can speed up insertion when keys are increasing.",
      code: "auto hint = mp.end();\nfor (auto [key, value] : items) {\n  hint = mp.emplace_hint(hint, key, value);\n}",
    },
    {
      title: "map swap clear memory",
      description: "Swap with empty map to release nodes.",
      code: "map<int, int>().swap(mp);",
    },
    {
      title: "multimap equal range",
      description: "Get all values with one duplicated key.",
      code: "auto [first, last] = mm.equal_range(key);\nfor (auto it = first; it != last; ++it) {\n  use(it->second);\n}",
    },
    {
      title: "unordered_map custom hash use",
      description: "Use custom_hash when adversarial tests can hurt unordered_map.",
      code: "unordered_map<long long, int, custom_hash> safe_map;\nsafe_map.reserve(n * 2);",
    },
    {
      title: "map interval add",
      description: "Store intervals by left endpoint.",
      code: "map<int, int> segment;\nsegment[left] = right;",
    },
    {
      title: "map lower bound interval",
      description: "Find interval with greatest left <= x.",
      code: "auto it = segment.upper_bound(x);\nif (it != segment.begin()) {\n  --it;\n  bool inside = it->first <= x && x <= it->second;\n}",
    },
    {
      title: "map take smallest bucket",
      description: "Use ordered map as priority buckets by key.",
      code: "auto it = buckets.begin();\nint key = it->first;\nint id = it->second.back();\nit->second.pop_back();\nif (it->second.empty()) buckets.erase(it);",
    },
  ],
  "set multiset": [
    {
      title: "set contains c++20",
      description: "Direct existence check for set.",
      code: "if (s.contains(x)) {\n  answer++;\n}",
    },
    {
      title: "set count key",
      description: "count is 0 or 1 for set.",
      code: "if (s.count(x)) {\n  use(x);\n}",
    },
    {
      title: "set state ops",
      description: "Check size and clear set.",
      code: "if (!s.empty()) {\n  int n = s.size();\n  s.clear();\n}",
    },
    {
      title: "set erase key",
      description: "Erase by key if it exists.",
      code: "s.erase(x);",
    },
    {
      title: "set erase iterator",
      description: "Erase one element by iterator.",
      code: "auto it = s.find(x);\nif (it != s.end()) {\n  s.erase(it);\n}",
    },
    {
      title: "set successor strict",
      description: "First element strictly greater than x.",
      code: "auto it = s.upper_bound(x);\nif (it != s.end()) {\n  int successor = *it;\n}",
    },
    {
      title: "set predecessor strict",
      description: "Last element strictly smaller than x.",
      code: "auto it = s.lower_bound(x);\nif (it != s.begin()) {\n  --it;\n  int predecessor = *it;\n}",
    },
    {
      title: "set nearest value",
      description: "Check closest candidates around lower_bound.",
      code: "auto it = s.lower_bound(x);\nif (it != s.end()) best = min(best, abs(*it - x));\nif (it != s.begin()) best = min(best, abs(*prev(it) - x));",
    },
    {
      title: "set erase range",
      description: "Erase values in [left, right).",
      code: "auto first = s.lower_bound(left);\nauto last = s.lower_bound(right);\ns.erase(first, last);",
    },
    {
      title: "set iterate from x",
      description: "Traverse all values >= x.",
      code: "for (auto it = s.lower_bound(x); it != s.end(); ++it) {\n  use(*it);\n}",
    },
    {
      title: "set min max",
      description: "Read minimum and maximum values.",
      code: "int mn = *s.begin();\nint mx = *prev(s.end());",
    },
    {
      title: "set collect unique",
      description: "Collect unique sorted values from vector.",
      code: "set<int> unique_values(a.begin(), a.end());",
    },
    {
      title: "unordered_set reserve",
      description: "Prepare unordered_set for many insertions.",
      code: "unordered_set<int> seen;\nseen.reserve(n * 2);\nseen.max_load_factor(0.7);",
    },
    {
      title: "unordered_set visited",
      description: "Visited set for sparse ids.",
      code: "unordered_set<int> used;\nif (!used.count(v)) {\n  used.insert(v);\n}",
    },
    {
      title: "unordered_set strings",
      description: "Fast duplicate check for strings.",
      code: "unordered_set<string> seen;\nfor (const string& s : words) {\n  if (!seen.insert(s).second) duplicates++;\n}",
    },
    {
      title: "set mex init",
      description: "Maintain missing numbers for MEX queries.",
      code: "set<int> missing;\nfor (int i = 0; i <= n; ++i) {\n  missing.insert(i);\n}",
    },
    {
      title: "set mex update",
      description: "After frequency update, restore or remove value from missing set.",
      code: "if (freq[x] == 0) missing.insert(x);\nelse missing.erase(x);\nint mex = *missing.begin();",
    },
    {
      title: "set available positions",
      description: "Pick and remove the first free position >= x.",
      code: "auto it = free_pos.lower_bound(x);\nif (it != free_pos.end()) {\n  int pos = *it;\n  free_pos.erase(it);\n}",
    },
    {
      title: "set insert duplicate check",
      description: "insert returns whether insertion happened.",
      code: "auto [it, inserted] = s.insert(x);\nif (!inserted) duplicates++;",
    },
    {
      title: "multiset count value",
      description: "Count equal values in multiset.",
      code: "int cnt = ms.count(x);",
    },
    {
      title: "multiset erase all",
      description: "Erase every occurrence of x.",
      code: "ms.erase(x);",
    },
    {
      title: "multiset equal range",
      description: "Iterate all equal values.",
      code: "auto [first, last] = ms.equal_range(x);\nfor (auto it = first; it != last; ++it) {\n  use(*it);\n}",
    },
    {
      title: "multiset erase expired one",
      description: "Remove one outgoing window element.",
      code: "auto it = window.find(old_value);\nif (it != window.end()) {\n  window.erase(it);\n}",
    },
    {
      title: "multiset remove minimum",
      description: "Pop current minimum.",
      code: "int value = *ms.begin();\nms.erase(ms.begin());",
    },
    {
      title: "multiset remove maximum",
      description: "Pop current maximum.",
      code: "auto it = prev(ms.end());\nint value = *it;\nms.erase(it);",
    },
    {
      title: "two multiset median insert",
      description: "Insert into lower/upper halves for online median.",
      code: "if (low.empty() || x <= *prev(low.end())) low.insert(x);\nelse high.insert(x);",
    },
    {
      title: "two multiset rebalance",
      description: "Keep low size equal or one larger than high.",
      code: "while (low.size() > high.size() + 1) {\n  high.insert(*prev(low.end()));\n  low.erase(prev(low.end()));\n}\nwhile (low.size() < high.size()) {\n  low.insert(*high.begin());\n  high.erase(high.begin());\n}",
    },
    {
      title: "two multiset median get",
      description: "Median is largest element in low half.",
      code: "int median = *prev(low.end());",
    },
    {
      title: "sliding median remove",
      description: "Erase outgoing element from the correct half.",
      code: "auto it = low.find(x);\nif (it != low.end()) low.erase(it);\nelse high.erase(high.find(x));",
    },
    {
      title: "set union vector",
      description: "Union of two sorted sets into vector.",
      code: "vector<int> result;\nset_union(a.begin(), a.end(), b.begin(), b.end(), back_inserter(result));",
    },
    {
      title: "set intersection vector",
      description: "Intersection of two sorted sets into vector.",
      code: "vector<int> result;\nset_intersection(a.begin(), a.end(), b.begin(), b.end(), back_inserter(result));",
    },
    {
      title: "set difference vector",
      description: "Elements in a but not in b.",
      code: "vector<int> result;\nset_difference(a.begin(), a.end(), b.begin(), b.end(), back_inserter(result));",
    },
    {
      title: "set symmetric difference",
      description: "Elements that belong to exactly one set.",
      code: "vector<int> result;\nset_symmetric_difference(a.begin(), a.end(), b.begin(), b.end(), back_inserter(result));",
    },
    {
      title: "set pair lower bound",
      description: "Find first pair with first >= x using sentinel second.",
      code: "auto it = s.lower_bound({x, -INF});",
    },
    {
      title: "set pair intervals",
      description: "Store intervals sorted by left endpoint.",
      code: "set<pair<int, int>> intervals;\nintervals.insert({left, right});",
    },
    {
      title: "unordered_set custom hash",
      description: "Safer hash table for long long keys.",
      code: "unordered_set<long long, custom_hash> seen;\nseen.reserve(n * 2);",
    },
    {
      title: "set array key",
      description: "array works as lexicographic ordered key.",
      code: "set<array<int, 3>> states;\nstates.insert({x, y, mask});",
    },
    {
      title: "set erase while iterate",
      description: "Safe erase during iteration.",
      code: "for (auto it = s.begin(); it != s.end(); ) {\n  if (bad(*it)) it = s.erase(it);\n  else ++it;\n}",
    },
    {
      title: "set next prev helpers",
      description: "Use next/prev when iterator position is valid.",
      code: "auto after = next(it);\nauto before = prev(it);",
    },
    {
      title: "multiset top k sum insert",
      description: "Track sum of selected high values after insertion.",
      code: "selected.insert(x);\nsum += x;",
    },
    {
      title: "multiset top k move down",
      description: "Move smallest selected value to rest.",
      code: "auto it = selected.begin();\nrest.insert(*it);\nsum -= *it;\nselected.erase(it);",
    },
    {
      title: "multiset top k move up",
      description: "Move largest rest value into selected.",
      code: "auto it = prev(rest.end());\nselected.insert(*it);\nsum += *it;\nrest.erase(it);",
    },
    {
      title: "set lower bound end check",
      description: "Never dereference end iterator.",
      code: "auto it = s.lower_bound(x);\nif (it == s.end()) {\n  return -1;\n}\nreturn *it;",
    },
    {
      title: "set take smallest",
      description: "Take and remove the smallest available value.",
      code: "int value = *s.begin();\ns.erase(s.begin());",
    },
  ],
  "queue stack deque": [
    {
      title: "queue size front",
      description: "Read queue size and front safely.",
      code: "if (!q.empty()) {\n  int value = q.front();\n  int count = q.size();\n}",
    },
    {
      title: "queue clear swap",
      description: "Clear queue by swapping with empty queue.",
      code: "queue<int> empty;\nswap(q, empty);",
    },
    {
      title: "queue level bfs",
      description: "Process BFS level by level.",
      code: "while (!q.empty()) {\n  int level_size = q.size();\n  while (level_size--) {\n    int v = q.front();\n    q.pop();\n  }\n  ++depth;\n}",
    },
    {
      title: "queue pair state",
      description: "Queue with vertex and distance/state.",
      code: "queue<pair<int, int>> q;\nq.push({start, 0});\nauto [v, dist] = q.front();",
    },
    {
      title: "multi source bfs",
      description: "Push all starting points before BFS.",
      code: "queue<int> q;\nfor (int s : sources) {\n  dist[s] = 0;\n  q.push(s);\n}",
    },
    {
      title: "grid bfs directions",
      description: "Four-neighbor grid BFS loop.",
      code: "int dx[4] = {1, -1, 0, 0};\nint dy[4] = {0, 0, 1, -1};\nfor (int dir = 0; dir < 4; ++dir) {\n  int nx = x + dx[dir];\n  int ny = y + dy[dir];\n}",
    },
    {
      title: "queue grid push",
      description: "Push grid cell as pair.",
      code: "queue<pair<int, int>> q;\nq.push({sx, sy});",
    },
    {
      title: "queue shortest parent",
      description: "Store parent while doing BFS.",
      code: "parent[to] = v;\ndist[to] = dist[v] + 1;\nq.push(to);",
    },
    {
      title: "queue topological step",
      description: "Kahn update after removing vertex.",
      code: "for (int to : g[v]) {\n  if (--indeg[to] == 0) q.push(to);\n}",
    },
    {
      title: "queue timestamps",
      description: "Queue events with time.",
      code: "queue<pair<int, int>> q;\nq.push({node, time});",
    },
    {
      title: "stack clear swap",
      description: "Clear stack by swapping with empty stack.",
      code: "stack<int> empty;\nswap(st, empty);",
    },
    {
      title: "stack top safe",
      description: "Use top only when stack is not empty.",
      code: "if (!st.empty()) {\n  int value = st.top();\n  st.pop();\n}",
    },
    {
      title: "stack parentheses",
      description: "Validate balanced parentheses.",
      code: "for (char c : s) {\n  if (c == '(') st.push(c);\n  else if (!st.empty()) st.pop();\n  else ok = false;\n}\nok = ok && st.empty();",
    },
    {
      title: "stack next greater",
      description: "Next greater element indexes.",
      code: "for (int i = 0; i < n; ++i) {\n  while (!st.empty() && a[st.top()] < a[i]) {\n    next_greater[st.top()] = i;\n    st.pop();\n  }\n  st.push(i);\n}",
    },
    {
      title: "stack previous smaller",
      description: "Previous smaller element for each position.",
      code: "for (int i = 0; i < n; ++i) {\n  while (!st.empty() && a[st.top()] >= a[i]) st.pop();\n  prev_smaller[i] = st.empty() ? -1 : st.top();\n  st.push(i);\n}",
    },
    {
      title: "stack histogram",
      description: "Largest rectangle core with monotonic stack.",
      code: "while (!st.empty() && h[st.top()] >= h[i]) {\n  int height = h[st.top()];\n  st.pop();\n  int left = st.empty() ? -1 : st.top();\n  answer = max(answer, 1LL * height * (i - left - 1));\n}",
    },
    {
      title: "stack iterative dfs pair",
      description: "DFS stack with parent.",
      code: "stack<pair<int, int>> st;\nst.push({root, -1});\nwhile (!st.empty()) {\n  auto [v, p] = st.top();\n  st.pop();\n}",
    },
    {
      title: "stack reverse string",
      description: "Reverse using stack when needed for parser tasks.",
      code: "stack<char> st;\nfor (char c : s) st.push(c);\nwhile (!st.empty()) {\n  t.push_back(st.top());\n  st.pop();\n}",
    },
    {
      title: "stack undo operation",
      description: "Store old values for rollback.",
      code: "stack<pair<int, int>> history;\nhistory.push({index, old_value});",
    },
    {
      title: "deque sliding min",
      description: "Monotonic deque for window minimum.",
      code: "while (!dq.empty() && a[dq.back()] >= a[i]) dq.pop_back();\ndq.push_back(i);\nif (dq.front() <= i - k) dq.pop_front();",
    },
    {
      title: "deque sliding max",
      description: "Monotonic deque for window maximum.",
      code: "while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();\ndq.push_back(i);\nif (dq.front() <= i - k) dq.pop_front();",
    },
    {
      title: "deque min answer",
      description: "Read current window minimum.",
      code: "if (i + 1 >= k) {\n  answer.push_back(a[dq.front()]);\n}",
    },
    {
      title: "deque max answer",
      description: "Read current window maximum.",
      code: "if (i + 1 >= k) {\n  answer.push_back(a[dq.front()]);\n}",
    },
    {
      title: "deque as queue",
      description: "Use deque when both ends may matter later.",
      code: "deque<int> dq;\ndq.push_back(x);\nint value = dq.front();\ndq.pop_front();",
    },
    {
      title: "deque as stack",
      description: "Use back as stack top.",
      code: "dq.push_back(x);\nint value = dq.back();\ndq.pop_back();",
    },
    {
      title: "deque random access",
      description: "deque supports indexing unlike queue.",
      code: "int middle = dq[dq.size() / 2];",
    },
    {
      title: "deque rotate left one",
      description: "Move front element to back.",
      code: "dq.push_back(dq.front());\ndq.pop_front();",
    },
    {
      title: "deque rotate right one",
      description: "Move back element to front.",
      code: "dq.push_front(dq.back());\ndq.pop_back();",
    },
    {
      title: "deque pop expired",
      description: "Remove indexes outside sliding window.",
      code: "while (!dq.empty() && dq.front() <= i - k) {\n  dq.pop_front();\n}",
    },
    {
      title: "deque remove bad back",
      description: "Maintain monotonic order from back.",
      code: "while (!dq.empty() && a[dq.back()] >= a[i]) {\n  dq.pop_back();\n}",
    },
    {
      title: "queue flood fill",
      description: "Mark cell before pushing to avoid duplicates.",
      code: "used[sx][sy] = true;\nq.push({sx, sy});",
    },
    {
      title: "queue knight bfs",
      description: "Eight knight directions.",
      code: "int dx[8] = {1, 1, 2, 2, -1, -1, -2, -2};\nint dy[8] = {2, -2, 1, -1, 2, -2, 1, -1};",
    },
    {
      title: "queue component bfs",
      description: "Run BFS from every unvisited vertex.",
      code: "for (int start = 0; start < n; ++start) {\n  if (used[start]) continue;\n  used[start] = true;\n  q.push(start);\n}",
    },
    {
      title: "queue process fixed count",
      description: "Process exactly current queue size.",
      code: "for (int cnt = q.size(); cnt > 0; --cnt) {\n  int v = q.front();\n  q.pop();\n}",
    },
    {
      title: "stack remove k digits",
      description: "Monotonic stack idea for smallest number after removals.",
      code: "while (!st.empty() && k > 0 && st.back() > c) {\n  st.pop_back();\n  --k;\n}\nst.push_back(c);",
    },
    {
      title: "stack expression values",
      description: "Basic value stack for expression parsing.",
      code: "stack<long long> values;\nvalues.push(x);\nlong long b = values.top(); values.pop();\nlong long a = values.top(); values.pop();",
    },
    {
      title: "stack operators",
      description: "Operator stack for expression parsing.",
      code: "while (!ops.empty() && priority(ops.top()) >= priority(op)) {\n  apply_operator();\n}\nops.push(op);",
    },
    {
      title: "deque clear",
      description: "Clear all elements.",
      code: "dq.clear();",
    },
    {
      title: "deque size empty",
      description: "Basic state checks.",
      code: "if (!dq.empty()) {\n  int count = dq.size();\n}",
    },
    {
      title: "queue pair grid dist",
      description: "Queue cell and distance together.",
      code: "queue<tuple<int, int, int>> q;\nq.push({sx, sy, 0});",
    },
    {
      title: "stack postorder state",
      description: "Iterative DFS with enter/exit state.",
      code: "stack<pair<int, bool>> st;\nst.push({root, false});\nwhile (!st.empty()) {\n  auto [v, exit] = st.top();\n  st.pop();\n}",
    },
    {
      title: "deque 0-1 bfs start",
      description: "Initialize deque and distance for 0-1 BFS.",
      code: "deque<int> dq;\ndist[start] = 0;\ndq.push_front(start);",
    },
    {
      title: "deque 0-1 bfs pop",
      description: "Pop current vertex from front.",
      code: "int v = dq.front();\ndq.pop_front();",
    },
    {
      title: "queue simulation",
      description: "Simple process simulation with queue.",
      code: "while (!q.empty()) {\n  auto event = q.front();\n  q.pop();\n  handle(event);\n}",
    },
    {
      title: "stack path restore",
      description: "Restore path by following parents and reversing stack output.",
      code: "stack<int> path;\nfor (int v = target; v != -1; v = parent[v]) {\n  path.push(v);\n}",
    },
  ],
  "priority queue": [
    {
      title: "priority queue empty top",
      description: "Always check empty before top.",
      code: "if (!pq.empty()) {\n  int value = pq.top();\n}",
    },
    {
      title: "priority queue emplace",
      description: "Construct pair directly inside heap.",
      code: "pq.emplace(distance, vertex);",
    },
    {
      title: "priority queue clear",
      description: "Clear priority_queue by swapping with empty.",
      code: "priority_queue<int> empty;\nswap(pq, empty);",
    },
    {
      title: "priority queue struct cmp",
      description: "Custom comparator struct for complex ordering.",
      code: "struct Compare {\n  bool operator()(const Node& a, const Node& b) const {\n    return a.dist > b.dist;\n  }\n};\npriority_queue<Node, vector<Node>, Compare> pq;",
    },
    {
      title: "priority queue lambda cmp",
      description: "Lambda comparator with decltype.",
      code: "auto cmp = [](const Node& a, const Node& b) {\n  return a.dist > b.dist;\n};\npriority_queue<Node, vector<Node>, decltype(cmp)> pq(cmp);",
    },
    {
      title: "priority queue tuple min",
      description: "Min-heap over tuple states.",
      code: "priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<tuple<long long, int, int>>> pq;",
    },
    {
      title: "dijkstra skip old",
      description: "Ignore outdated heap entries.",
      code: "auto [d, v] = pq.top();\npq.pop();\nif (d != dist[v]) continue;",
    },
    {
      title: "dijkstra push relax",
      description: "Relax edge and push new state.",
      code: "if (dist[to] > dist[v] + w) {\n  dist[to] = dist[v] + w;\n  pq.push({dist[to], to});\n}",
    },
    {
      title: "prim mst heap",
      description: "Min-heap state for Prim MST.",
      code: "priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\npq.push({0, start});",
    },
    {
      title: "top k largest",
      description: "Keep k largest values using min-heap.",
      code: "priority_queue<int, vector<int>, greater<int>> pq;\nfor (int x : a) {\n  pq.push(x);\n  if ((int)pq.size() > k) pq.pop();\n}",
    },
    {
      title: "k smallest values",
      description: "Keep k smallest values using max-heap.",
      code: "priority_queue<int> pq;\nfor (int x : a) {\n  pq.push(x);\n  if ((int)pq.size() > k) pq.pop();\n}",
    },
    {
      title: "merge k sorted arrays",
      description: "Heap state: value, array id, index.",
      code: "priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<tuple<int, int, int>>> pq;\npq.push({arrays[id][0], id, 0});",
    },
    {
      title: "interval rooms heap",
      description: "Track earliest ending interval.",
      code: "priority_queue<int, vector<int>, greater<int>> ends;\nif (!ends.empty() && ends.top() <= start) ends.pop();\nends.push(finish);",
    },
    {
      title: "sweep expire heap",
      description: "Remove expired events by time.",
      code: "while (!pq.empty() && pq.top().first < current_time) {\n  pq.pop();\n}",
    },
    {
      title: "greedy ropes",
      description: "Combine two smallest elements repeatedly.",
      code: "auto a = pq.top(); pq.pop();\nauto b = pq.top(); pq.pop();\nanswer += a + b;\npq.push(a + b);",
    },
    {
      title: "huffman combine",
      description: "Same heap pattern as optimal merge/Huffman.",
      code: "while (pq.size() > 1) {\n  long long x = pq.top(); pq.pop();\n  long long y = pq.top(); pq.pop();\n  pq.push(x + y);\n}",
    },
    {
      title: "median two heaps insert",
      description: "Insert into low max-heap or high min-heap.",
      code: "if (low.empty() || x <= low.top()) low.push(x);\nelse high.push(x);",
    },
    {
      title: "median two heaps rebalance",
      description: "Keep low size equal or one larger.",
      code: "while (low.size() > high.size() + 1) {\n  high.push(low.top());\n  low.pop();\n}\nwhile (low.size() < high.size()) {\n  low.push(high.top());\n  high.pop();\n}",
    },
    {
      title: "median get",
      description: "For odd size, median is low.top().",
      code: "int median = low.top();",
    },
    {
      title: "priority queue pair max",
      description: "Default pair heap sorts by first, then second descending.",
      code: "priority_queue<pair<int, int>> pq;\npq.push({score, id});",
    },
    {
      title: "priority queue custom pair min second",
      description: "Comparator by second field.",
      code: "auto cmp = [](auto a, auto b) {\n  return a.second > b.second;\n};\npriority_queue<pair<int, int>, vector<pair<int, int>>, decltype(cmp)> pq(cmp);",
    },
    {
      title: "event time heap",
      description: "Process earliest event first.",
      code: "priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> events;\nevents.push({time, id});",
    },
    {
      title: "lazy deletion with freq",
      description: "Skip heap values marked as deleted by frequency map.",
      code: "while (!pq.empty() && removed[pq.top()] > 0) {\n  --removed[pq.top()];\n  pq.pop();\n}",
    },
    {
      title: "push negative min heap",
      description: "Old trick: max-heap can act as min-heap by negating values.",
      code: "priority_queue<int> pq;\npq.push(-x);\nint smallest = -pq.top();",
    },
    {
      title: "pop all sorted desc",
      description: "Popping default priority_queue gives descending order.",
      code: "while (!pq.empty()) {\n  result.push_back(pq.top());\n  pq.pop();\n}",
    },
    {
      title: "replace top",
      description: "Pop top and insert a new value.",
      code: "pq.pop();\npq.push(new_value);",
    },
    {
      title: "state tuple heap",
      description: "Common state shape for graph algorithms.",
      code: "pq.push({cost, vertex, mask});",
    },
    {
      title: "edge struct operator",
      description: "Define operator< reversed for min behavior in default pq.",
      code: "struct State {\n  long long dist;\n  int v;\n  bool operator<(const State& other) const {\n    return dist > other.dist;\n  }\n};",
    },
    {
      title: "min cost connect",
      description: "Repeatedly connect two cheapest components.",
      code: "long long x = pq.top(); pq.pop();\nlong long y = pq.top(); pq.pop();\ncost += x + y;\npq.push(x + y);",
    },
    {
      title: "maximize profit deadlines",
      description: "Min-heap keeps selected profits; drop smallest when too many.",
      code: "priority_queue<int, vector<int>, greater<int>> profits;\nprofits.push(profit);\nif ((int)profits.size() > deadline) profits.pop();",
    },
    {
      title: "cooldown schedule",
      description: "Heap stores next available task time.",
      code: "priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\npq.push({available_time, task_id});",
    },
    {
      title: "online kth largest",
      description: "Min-heap of size k keeps current kth largest on top.",
      code: "pq.push(x);\nif ((int)pq.size() > k) pq.pop();\nint kth = pq.top();",
    },
    {
      title: "k way merge next",
      description: "After popping one element, push next from same source.",
      code: "auto [value, id, pos] = pq.top();\npq.pop();\nif (pos + 1 < (int)a[id].size()) pq.push({a[id][pos + 1], id, pos + 1});",
    },
    {
      title: "dijkstra parent update",
      description: "Store parent together with distance relaxation.",
      code: "if (dist[to] > d + w) {\n  dist[to] = d + w;\n  parent[to] = v;\n  pq.push({dist[to], to});\n}",
    },
    {
      title: "multi source dijkstra",
      description: "Push all sources with distance zero.",
      code: "for (int s : sources) {\n  dist[s] = 0;\n  pq.push({0, s});\n}",
    },
    {
      title: "priority queue size limit",
      description: "Use heap as bounded buffer.",
      code: "pq.push(x);\nwhile ((int)pq.size() > limit) {\n  pq.pop();\n}",
    },
    {
      title: "priority queue get top pair",
      description: "Structured binding after top.",
      code: "auto [value, id] = pq.top();\npq.pop();",
    },
    {
      title: "priority queue greater long long",
      description: "Min-heap for long long values.",
      code: "priority_queue<long long, vector<long long>, greater<long long>> pq;",
    },
    {
      title: "priority queue node pointer",
      description: "Heap can store ids and compare external arrays.",
      code: "auto cmp = [&](int lhs, int rhs) {\n  return dist[lhs] > dist[rhs];\n};\npriority_queue<int, vector<int>, decltype(cmp)> pq(cmp);",
    },
    {
      title: "priority queue batch push",
      description: "Initialize heap from existing vector.",
      code: "priority_queue<int> pq(a.begin(), a.end());",
    },
    {
      title: "priority queue extract sorted",
      description: "Convert heap to sorted vector by repeated pop.",
      code: "vector<int> sorted;\nwhile (!pq.empty()) {\n  sorted.push_back(pq.top());\n  pq.pop();\n}",
    },
    {
      title: "priority queue delayed max",
      description: "Max heap with delayed deletions.",
      code: "while (!pq.empty() && erased[pq.top()]) {\n  --erased[pq.top()];\n  pq.pop();\n}",
    },
    {
      title: "priority queue pair greater",
      description: "Min-heap for pair by lexicographic order.",
      code: "priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;",
    },
    {
      title: "priority queue push edge",
      description: "Push graph edge candidate by weight.",
      code: "for (auto [to, weight] : g[v]) {\n  pq.push({weight, to});\n}",
    },
    {
      title: "priority queue skip used",
      description: "Skip vertices already taken by Prim or greedy.",
      code: "auto [weight, v] = pq.top();\npq.pop();\nif (used[v]) continue;",
    },
    {
      title: "priority queue compare array",
      description: "Order ids by values stored in another array.",
      code: "auto cmp = [&](int i, int j) {\n  return value[i] < value[j];\n};\npriority_queue<int, vector<int>, decltype(cmp)> pq(cmp);",
    },
  ],
  "bitset pair tuple": [
    {
      title: "bitset test bit",
      description: "Check one bit.",
      code: "if (bits.test(i)) {\n  answer++;\n}",
    },
    {
      title: "bitset any none all",
      description: "Check global bitset state.",
      code: "bool has_one = bits.any();\nbool has_none = bits.none();\nbool all_one = bits.all();",
    },
    {
      title: "bitset count ones",
      description: "Count set bits.",
      code: "int ones = bits.count();",
    },
    {
      title: "bitset set reset flip",
      description: "Modify individual bits.",
      code: "bits.set(i);\nbits.reset(j);\nbits.flip(k);",
    },
    {
      title: "bitset reset all",
      description: "Clear all bits.",
      code: "bits.reset();",
    },
    {
      title: "bitset set all",
      description: "Set all bits to one.",
      code: "bits.set();",
    },
    {
      title: "bitset flip all",
      description: "Invert all bits.",
      code: "bits.flip();",
    },
    {
      title: "bitset to string",
      description: "Convert bitset to string of zeros and ones.",
      code: "string s = bits.to_string();",
    },
    {
      title: "bitset from string",
      description: "Create bitset from binary string.",
      code: "bitset<MAXN> bits(s);",
    },
    {
      title: "bitset and or xor",
      description: "Fast bitwise operations on many flags.",
      code: "auto both = a & b;\nauto either = a | b;\nauto different = a ^ b;",
    },
    {
      title: "bitset subset sum",
      description: "Classic subset sum DP.",
      code: "bitset<MAX_SUM + 1> can;\ncan[0] = 1;\nfor (int x : a) can |= can << x;",
    },
    {
      title: "bitset shift left",
      description: "Shift all bits left.",
      code: "bits <<= shift;",
    },
    {
      title: "bitset shift right",
      description: "Shift all bits right.",
      code: "bits >>= shift;",
    },
    {
      title: "bitset intersection count",
      description: "Count common active positions.",
      code: "int common = (a & b).count();",
    },
    {
      title: "bitset adjacency reach",
      description: "Reachability row in dense graph.",
      code: "vector<bitset<MAXN>> reach(n);\nreach[u].set(v);",
    },
    {
      title: "bitset transitive step",
      description: "Warshall-style dense reachability optimization.",
      code: "if (reach[i][k]) {\n  reach[i] |= reach[k];\n}",
    },
    {
      title: "bitset char mask",
      description: "Track used lowercase letters.",
      code: "bitset<26> used;\nfor (char c : s) used.set(c - 'a');",
    },
    {
      title: "bitset first possible sum",
      description: "Find first reachable sum at least need.",
      code: "for (int sum = need; sum <= MAX_SUM; ++sum) {\n  if (can[sum]) return sum;\n}",
    },
    {
      title: "pair make pair",
      description: "Create pair explicitly or with braces.",
      code: "pair<int, int> p = make_pair(x, y);\npair<int, int> q = {x, y};",
    },
    {
      title: "pair compare",
      description: "Pairs compare lexicographically.",
      code: "if (a < b) {\n  use(a);\n}",
    },
    {
      title: "pair sort vector",
      description: "Sort vector of pairs by first then second.",
      code: "vector<pair<int, int>> v;\nsort(v.begin(), v.end());",
    },
    {
      title: "pair sort custom second",
      description: "Sort pairs by second field.",
      code: "sort(v.begin(), v.end(), [](auto a, auto b) {\n  return a.second < b.second;\n});",
    },
    {
      title: "pair min max",
      description: "min and max work lexicographically.",
      code: "auto best = min(a, b);\nauto worst = max(a, b);",
    },
    {
      title: "pair map key",
      description: "Use coordinate pair as ordered map key.",
      code: "map<pair<int, int>, int> dist;\ndist[{x, y}] = value;",
    },
    {
      title: "pair priority queue",
      description: "Heap of pairs.",
      code: "priority_queue<pair<int, int>> pq;\npq.push({score, id});",
    },
    {
      title: "pair structured loop",
      description: "Loop over vector of pairs.",
      code: "for (auto [x, y] : points) {\n  use(x, y);\n}",
    },
    {
      title: "tie assign pair",
      description: "Unpack pair into existing variables.",
      code: "tie(x, y) = p;",
    },
    {
      title: "tie compare",
      description: "Compare multiple fields without writing nested if.",
      code: "return tie(a.x, a.y, a.id) < tie(b.x, b.y, b.id);",
    },
    {
      title: "tuple create",
      description: "Create tuple with several fields.",
      code: "tuple<int, int, string> item = {id, score, name};",
    },
    {
      title: "tuple get",
      description: "Access tuple element by compile-time index.",
      code: "int id = get<0>(item);\nint score = get<1>(item);",
    },
    {
      title: "tuple structured binding",
      description: "Unpack tuple into local variables.",
      code: "auto [id, score, name] = item;",
    },
    {
      title: "tuple sort events",
      description: "Tuples sort lexicographically by all fields.",
      code: "vector<tuple<int, int, int>> events;\nsort(events.begin(), events.end());",
    },
    {
      title: "tuple priority queue",
      description: "Min-heap of tuple states.",
      code: "priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<tuple<int, int, int>>> pq;",
    },
    {
      title: "tuple map key",
      description: "Tuple can be an ordered map key.",
      code: "map<tuple<int, int, int>, int> dp;\ndp[{i, j, mask}] = value;",
    },
    {
      title: "tie ignore field",
      description: "Ignore unneeded tuple field.",
      code: "int x, y;\ntie(x, y, ignore) = item;",
    },
    {
      title: "return pair",
      description: "Return two values from a function.",
      code: "pair<int, int> get_bounds() {\n  return {left, right};\n}",
    },
    {
      title: "return tuple",
      description: "Return three or more values from a function.",
      code: "tuple<int, int, int> get_state() {\n  return {x, y, mask};\n}",
    },
    {
      title: "pair coordinate directions",
      description: "Store grid directions as pairs.",
      code: "vector<pair<int, int>> dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};",
    },
    {
      title: "pair emplace vector",
      description: "Append pair without temporary object.",
      code: "edges.emplace_back(u, v);",
    },
    {
      title: "tuple emplace vector",
      description: "Append tuple directly.",
      code: "events.emplace_back(x, type, id);",
    },
    {
      title: "pair swap fields",
      description: "Swap first and second manually.",
      code: "p = {p.second, p.first};",
    },
    {
      title: "pair normalize edge",
      description: "Store undirected edge in canonical order.",
      code: "if (u > v) swap(u, v);\npair<int, int> edge = {u, v};",
    },
    {
      title: "tuple unpack reference",
      description: "Modify tuple fields through references.",
      code: "auto& [x, y, value] = item;\nvalue += delta;",
    },
    {
      title: "bitset dp rows",
      description: "Row DP with bitset transitions.",
      code: "dp[next] |= dp[current] << cost;",
    },
    {
      title: "bitset mask from int",
      description: "Initialize bitset from integer mask.",
      code: "bitset<20> bits(mask);",
    },
  ],
};

Object.entries(STRUCTURE_DRILL_EXTENSIONS).forEach(([category, items]) => {
  DRILL_BANKS[category].items.push(...items);
});

createContainerCommandCategories();
createRangesAlgorithmCategory();
createSimpleDpCategory();
createCodebattleCategories();

DRILL_BANKS.favorites = {
  label: "Favorites",
  items: [],
};

const TYPING_MODE_GROUPS = [
  {
    label: "Основные наборы",
    options: [
      { value: "mixed", label: "mixed", hint: "всё вперемешку" },
      { value: "core", label: "core", hint: "ключевые слова C++" },
      { value: "syntax", label: "syntax", hint: "скобки, операторы, конструкции" },
    ],
  },
  {
    label: "Контест",
    options: [
      { value: "stl", label: "stl", hint: "STL и стандартные функции" },
      { value: "algorithms", label: "algorithms", hint: "алгоритмические токены" },
      { value: "battle", label: "battle cp", hint: "максимальный словарь для соревнований" },
    ],
  },
];

const TEMPLATE_DRILL_CATEGORY_GROUPS = [
  {
    label: "Личное",
    keys: ["favorites"],
  },
  {
    label: "Команды контейнеров",
    keys: [
      "vector",
      "string functions",
      "array commands",
      "map commands",
      "unordered map commands",
      "set commands",
      "unordered set commands",
      "multiset commands",
      "queue commands",
      "stack commands",
      "deque commands",
      "priority queue",
      "bitset commands",
      "pair commands",
      "tuple commands",
    ],
  },
  {
    label: "Алгоритмы и шаблоны",
    keys: [
      "stl algorithms",
      "ranges algorithms",
      "simple dp",
      "lambdas",
      "fast templates",
      "graphs",
      "dp and search",
      "math",
      "strings",
      "data structures",
      "advanced graphs",
      "geometry",
    ],
  },
];

const TASK_DRILL_CATEGORY_GROUPS = [
  {
    label: "Личное",
    keys: ["favorites"],
  },
  {
    label: "Codebattle",
    keys: [
      "codebattle all",
      "codebattle elementary",
      "codebattle easy",
      "codebattle medium",
      "codebattle hard",
    ],
  },
];

const DRILL_SECTION_CONFIGS = {
  templates: {
    groups: TEMPLATE_DRILL_CATEGORY_GROUPS,
    fallbackCategory: "vector",
    eyebrow: "template drill",
    title: "Шаблоны C++ без таймера",
    topicLabel: "template",
    currentLabel: "current template",
    inputLabel: "rewrite here",
    searchPlaceholder: "sort, map, ranges, dfs...",
  },
  tasks: {
    groups: TASK_DRILL_CATEGORY_GROUPS,
    fallbackCategory: "codebattle all",
    eyebrow: "task drill",
    title: "Задачи Codebattle на C++",
    topicLabel: "level",
    currentLabel: "official solution",
    inputLabel: "your solution",
    searchPlaceholder: "move zeros, snail race, odd occurrences...",
  },
};

function quizItem(title, prompt, answer, choices, explanation, code) {
  return { title, prompt, answer, choices, explanation, code };
}

const QUIZ_BANKS = {
  "stl algorithms": {
    label: "STL algorithms",
    items: [
      quizItem(
        "first not less",
        "Какая функция на отсортированном диапазоне находит первый элемент, который не меньше x?",
        "lower_bound",
        ["lower_bound", "upper_bound", "find", "partition"],
        "lower_bound возвращает iterator на первый элемент >= x. Диапазон должен быть отсортирован по тому же правилу.",
        `auto it = lower_bound(v.begin(), v.end(), x);
if (it != v.end()) cout << *it;`,
      ),
      quizItem(
        "first greater",
        "Какая функция на отсортированном диапазоне находит первый элемент строго больше x?",
        "upper_bound",
        ["upper_bound", "lower_bound", "binary_search", "equal_range"],
        "upper_bound возвращает первый элемент > x. Часто используется для подсчета элементов <= x.",
        `int leq = upper_bound(v.begin(), v.end(), x) - v.begin();`,
      ),
      quizItem(
        "exists in sorted",
        "Нужно быстро проверить, есть ли x в отсортированном vector. Что выбрать?",
        "binary_search",
        ["binary_search", "find_if", "count_if", "is_sorted"],
        "binary_search возвращает bool и работает за O(log n) на отсортированном диапазоне.",
        `if (binary_search(v.begin(), v.end(), x)) {
  cout << "yes";
}`,
      ),
      quizItem(
        "range of equal",
        "Как одной командой получить границы всех элементов, равных x, в отсортированном массиве?",
        "equal_range",
        ["equal_range", "mismatch", "partition_point", "adjacent_find"],
        "equal_range возвращает пару итераторов [lower_bound, upper_bound).",
        `auto [l, r] = equal_range(v.begin(), v.end(), x);
int count_x = r - l;`,
      ),
      quizItem(
        "count exact",
        "Какая команда считает количество элементов, равных x?",
        "count",
        ["count", "count_if", "accumulate", "find"],
        "count считает элементы, для которых value == x.",
        `int c = count(v.begin(), v.end(), x);`,
      ),
      quizItem(
        "count predicate",
        "Какая команда считает элементы по условию, например все четные?",
        "count_if",
        ["count_if", "any_of", "find_if", "copy_if"],
        "count_if принимает predicate и возвращает количество true.",
        `int even = count_if(v.begin(), v.end(), [](int x) {
  return x % 2 == 0;
});`,
      ),
      quizItem(
        "find first predicate",
        "Нужно найти первый элемент, который подходит под условие. Какая функция?",
        "find_if",
        ["find_if", "all_of", "count_if", "remove_if"],
        "find_if возвращает iterator на первый элемент, где predicate true.",
        `auto it = find_if(v.begin(), v.end(), [](int x) {
  return x < 0;
});`,
      ),
      quizItem(
        "all match",
        "Как проверить, что все элементы положительные?",
        "all_of",
        ["all_of", "any_of", "none_of", "is_sorted"],
        "all_of вернет true, только если predicate true для каждого элемента.",
        `bool ok = all_of(v.begin(), v.end(), [](int x) {
  return x > 0;
});`,
      ),
      quizItem(
        "at least one",
        "Как проверить, что хотя бы один элемент отрицательный?",
        "any_of",
        ["any_of", "all_of", "none_of", "find_end"],
        "any_of останавливается на первом подходящем элементе.",
        `bool has_negative = any_of(v.begin(), v.end(), [](int x) {
  return x < 0;
});`,
      ),
      quizItem(
        "no match",
        "Как проверить, что в массиве нет нулей?",
        "none_of",
        ["none_of", "all_of", "count", "unique"],
        "none_of вернет true, если predicate ни разу не стал true.",
        `bool no_zero = none_of(v.begin(), v.end(), [](int x) {
  return x == 0;
});`,
      ),
      quizItem(
        "sum values",
        "Чем быстро посчитать сумму элементов vector<int>?",
        "accumulate",
        ["accumulate", "reduce", "partial_sum", "inclusive_scan"],
        "accumulate идет слева направо и безопасен для обычных сумм в CP. Начальное значение задает тип результата.",
        `long long sum = accumulate(v.begin(), v.end(), 0LL);`,
      ),
      quizItem(
        "parallel-like sum",
        "Какая C++17 функция похожа на accumulate, но порядок операций формально не обязан быть строго слева направо?",
        "reduce",
        ["reduce", "accumulate", "inner_product", "partial_sum"],
        "reduce полезен для ассоциативных операций, но для неассоциативных лучше использовать accumulate.",
        `long long sum = reduce(v.begin(), v.end(), 0LL);`,
      ),
      quizItem(
        "prefix sums output",
        "Какая команда строит массив префиксных сумм той же длины?",
        "partial_sum",
        ["partial_sum", "accumulate", "adjacent_difference", "iota"],
        "partial_sum пишет running sum в выходной диапазон.",
        `vector<long long> pref(v.size());
partial_sum(v.begin(), v.end(), pref.begin());`,
      ),
      quizItem(
        "differences",
        "Какая функция превращает последовательность в разности соседних элементов?",
        "adjacent_difference",
        ["adjacent_difference", "partial_sum", "mismatch", "rotate"],
        "adjacent_difference пишет a[0], a[1]-a[0], a[2]-a[1] ...",
        `vector<int> diff(v.size());
adjacent_difference(v.begin(), v.end(), diff.begin());`,
      ),
      quizItem(
        "generate ids",
        "Чем заполнить vector числами 0, 1, 2, 3...?",
        "iota",
        ["iota", "fill", "generate", "transform"],
        "iota последовательно увеличивает стартовое значение.",
        `vector<int> id(n);
iota(id.begin(), id.end(), 0);`,
      ),
      quizItem(
        "map values",
        "Какая функция применяет преобразование к каждому элементу и пишет результат в другой диапазон?",
        "transform",
        ["transform", "for_each", "copy_if", "replace_if"],
        "transform нужен, когда из одного диапазона строится другой.",
        `transform(a.begin(), a.end(), b.begin(), [](int x) {
  return x * x;
});`,
      ),
      quizItem(
        "filter copy",
        "Какая команда скопирует только элементы, подходящие под условие?",
        "copy_if",
        ["copy_if", "remove_if", "partition", "replace_if"],
        "copy_if не удаляет из исходного контейнера, а пишет подходящие элементы в output iterator.",
        `vector<int> positive;
copy_if(v.begin(), v.end(), back_inserter(positive), [](int x) {
  return x > 0;
});`,
      ),
      quizItem(
        "erase by predicate",
        "Какой алгоритм используют вместе с erase, чтобы удалить элементы по условию из vector?",
        "remove_if",
        ["remove_if", "copy_if", "partition", "unique"],
        "remove_if переносит оставшиеся элементы вперед и возвращает новый логический конец.",
        `v.erase(remove_if(v.begin(), v.end(), [](int x) {
  return x < 0;
}), v.end());`,
      ),
      quizItem(
        "deduplicate sorted",
        "Какая команда убирает соседние дубликаты после sort?",
        "unique",
        ["unique", "erase", "set_difference", "distinct"],
        "unique удаляет только подряд идущие равные элементы, поэтому перед ним обычно делают sort.",
        `sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());`,
      ),
      quizItem(
        "middle order statistic",
        "Нужно поставить k-й элемент на правильную позицию без полной сортировки. Что выбрать?",
        "nth_element",
        ["nth_element", "partial_sort", "sort", "stable_sort"],
        "nth_element гарантирует, что слева элементы не больше k-го, справа не меньше, но порядок внутри частей произвольный.",
        `nth_element(v.begin(), v.begin() + k, v.end());
int kth = v[k];`,
      ),
      quizItem(
        "top k sorted",
        "Нужно получить первые k минимальных элементов в отсортированном виде. Что лучше полной sort?",
        "partial_sort",
        ["partial_sort", "nth_element", "stable_sort", "inplace_merge"],
        "partial_sort сортирует только нужный префикс.",
        `partial_sort(v.begin(), v.begin() + k, v.end());`,
      ),
      quizItem(
        "stable order",
        "Какая сортировка сохраняет относительный порядок равных элементов?",
        "stable_sort",
        ["stable_sort", "sort", "nth_element", "partial_sort"],
        "stable_sort полезен при сортировке по нескольким ключам или когда равные элементы нельзя перемешивать.",
        `stable_sort(a.begin(), a.end(), [](const auto& l, const auto& r) {
  return l.score > r.score;
});`,
      ),
      quizItem(
        "split by predicate",
        "Какая функция переставит элементы так, чтобы сначала шли подходящие под predicate?",
        "partition",
        ["partition", "stable_partition", "sort", "rotate"],
        "partition возвращает границу между true и false группами, порядок внутри групп не сохраняется.",
        `auto mid = partition(v.begin(), v.end(), [](int x) {
  return x % 2 == 0;
});`,
      ),
      quizItem(
        "stable split",
        "Как разбить диапазон по условию, сохранив порядок внутри обеих групп?",
        "stable_partition",
        ["stable_partition", "partition", "partition_point", "inplace_merge"],
        "stable_partition дороже, но сохраняет относительный порядок.",
        `auto mid = stable_partition(v.begin(), v.end(), pred);`,
      ),
      quizItem(
        "boundary in partitioned",
        "Диапазон уже разбит по predicate. Как найти границу true/false?",
        "partition_point",
        ["partition_point", "lower_bound", "find_if_not", "equal_range"],
        "partition_point работает как бинарный поиск по уже partitioned диапазону.",
        `auto border = partition_point(v.begin(), v.end(), pred);`,
      ),
      quizItem(
        "next permutation",
        "Какая функция строит следующую лексикографическую перестановку?",
        "next_permutation",
        ["next_permutation", "rotate", "shuffle", "sort"],
        "next_permutation возвращает false, если перестановка была последней, и превращает ее в первую.",
        `sort(s.begin(), s.end());
do {
  use(s);
} while (next_permutation(s.begin(), s.end()));`,
      ),
    ],
  },
  ranges: {
    label: "Ranges",
    items: [
      quizItem(
        "ranges sort",
        "Как в C++20 отсортировать весь контейнер без begin/end?",
        "ranges::sort",
        ["ranges::sort", "sort", "ranges::copy", "ranges::views::all"],
        "ranges::sort принимает контейнер напрямую и удобен с projection.",
        `ranges::sort(v);`,
      ),
      quizItem(
        "ranges projection",
        "Что удобнее для сортировки vector<pair<int,int>> по second без ручной lambda?",
        "projection",
        ["projection", "predicate", "allocator", "sentinel"],
        "В ranges algorithms можно передать projection третьим аргументом после comparator.",
        `ranges::sort(v, less{}, &pair<int, int>::second);`,
      ),
      quizItem(
        "views filter",
        "Какой ranges-инструмент лениво оставляет только подходящие элементы?",
        "views::filter",
        ["views::filter", "views::transform", "ranges::copy", "ranges::remove"],
        "views::filter не создает новый vector сам, а дает ленивое представление.",
        `for (int x : v | views::filter([](int x) { return x > 0; })) {
  cout << x << ' ';
}`,
      ),
      quizItem(
        "views transform",
        "Как лениво преобразовать каждый элемент диапазона?",
        "views::transform",
        ["views::transform", "ranges::transform", "views::filter", "views::take"],
        "views::transform возвращает view, а ranges::transform сразу пишет результат.",
        `auto squares = v | views::transform([](int x) { return x * x; });`,
      ),
      quizItem(
        "take first k",
        "Как взять первые k элементов range без копирования?",
        "views::take",
        ["views::take", "views::drop", "ranges::subrange", "ranges::copy_n"],
        "views::take ограничивает range первыми k элементами.",
        `for (int x : v | views::take(k)) cout << x << ' ';`,
      ),
      quizItem(
        "drop first k",
        "Как пропустить первые k элементов range?",
        "views::drop",
        ["views::drop", "views::take", "views::filter", "views::reverse"],
        "views::drop начинает проход после первых k элементов.",
        `for (int x : v | views::drop(k)) cout << x << ' ';`,
      ),
      quizItem(
        "reverse view",
        "Как пройти контейнер в обратном порядке через ranges?",
        "views::reverse",
        ["views::reverse", "ranges::reverse", "reverse_iterator", "views::drop"],
        "views::reverse дает обратный view, а ranges::reverse меняет контейнер.",
        `for (int x : v | views::reverse) cout << x << ' ';`,
      ),
      quizItem(
        "ranges contains",
        "Какая C++23 команда проверяет наличие значения в range?",
        "ranges::contains",
        ["ranges::contains", "ranges::find", "ranges::binary_search", "contains"],
        "ranges::contains возвращает bool для обычного range. Для map/set есть метод contains.",
        `bool has = ranges::contains(v, x);`,
      ),
      quizItem(
        "ranges to vector",
        "Какой C++23 адаптер часто используют, чтобы материализовать view в vector?",
        "ranges::to",
        ["ranges::to", "views::all", "ranges::copy", "back_inserter"],
        "ranges::to<vector<int>>() собирает lazy view в контейнер, если компилятор поддерживает C++23 ranges::to.",
        `auto positive = v
  | views::filter([](int x) { return x > 0; })
  | ranges::to<vector<int>>();`,
      ),
      quizItem(
        "subrange",
        "Что удобно вернуть, когда есть пара итераторов и нужен range-объект?",
        "ranges::subrange",
        ["ranges::subrange", "views::all", "span", "initializer_list"],
        "subrange оборачивает [first, last) в range.",
        `auto part = ranges::subrange(first, last);`,
      ),
      quizItem(
        "ranges minmax",
        "Как получить одновременно minimum и maximum element в контейнере через ranges?",
        "ranges::minmax_element",
        ["ranges::minmax_element", "ranges::minmax", "minmax", "ranges::equal_range"],
        "ranges::minmax_element возвращает итераторы на минимальный и максимальный элементы.",
        `auto [mn, mx] = ranges::minmax_element(v);`,
      ),
      quizItem(
        "ranges starts with",
        "Какая C++23 ranges-команда проверяет, что один диапазон начинается с другого?",
        "ranges::starts_with",
        ["ranges::starts_with", "starts_with", "ranges::includes", "ranges::equal"],
        "ranges::starts_with работает с диапазонами, а string::starts_with - метод строки.",
        `bool ok = ranges::starts_with(a, prefix);`,
      ),
    ],
  },
  "vector string": {
    label: "Vector / string",
    items: [
      quizItem(
        "vector append",
        "Как добавить элемент в конец vector?",
        "push_back",
        ["push_back", "insert", "emplace", "resize"],
        "push_back добавляет готовое значение в конец.",
        `v.push_back(x);`,
      ),
      quizItem(
        "construct in place",
        "Как создать объект прямо внутри vector без отдельного временного объекта?",
        "emplace_back",
        ["emplace_back", "push_back", "assign", "reserve"],
        "emplace_back передает аргументы конструктору элемента.",
        `vector<pair<int, int>> edges;
edges.emplace_back(u, v);`,
      ),
      quizItem(
        "capacity reserve",
        "Что вызвать перед большим количеством push_back, чтобы уменьшить реаллокации?",
        "reserve",
        ["reserve", "resize", "assign", "shrink_to_fit"],
        "reserve меняет capacity, но не size.",
        `vector<int> v;
v.reserve(n);`,
      ),
      quizItem(
        "size with values",
        "Как сразу сделать vector размера n, заполненный нулями?",
        "vector<int> v(n)",
        ["vector<int> v(n)", "v.reserve(n)", "v.capacity(n)", "v.assign()"],
        "Конструктор vector<int>(n) создает n элементов со значением 0.",
        `vector<int> v(n);`,
      ),
      quizItem(
        "erase one index",
        "Как удалить элемент vector по индексу i?",
        "erase(begin + i)",
        ["erase(begin + i)", "remove(i)", "pop_back(i)", "clear(i)"],
        "erase принимает iterator, не индекс. Удаление из середины vector O(n).",
        `v.erase(v.begin() + i);`,
      ),
      quizItem(
        "clear keep capacity",
        "Как удалить все элементы vector, обычно сохранив выделенную память?",
        "clear",
        ["clear", "shrink_to_fit", "erase", "resize"],
        "clear делает size = 0, но capacity обычно остается.",
        `v.clear();`,
      ),
      quizItem(
        "string find",
        "Каким методом string найти позицию подстроки?",
        "find",
        ["find", "contains", "search", "lower_bound"],
        "string::find возвращает позицию или string::npos.",
        `if (s.find("ab") != string::npos) {
  cout << "found";
}`,
      ),
      quizItem(
        "string slice",
        "Как получить подстроку с позиции pos длины len?",
        "substr",
        ["substr", "slice", "substring", "copy_if"],
        "substr(pos, len) возвращает новую строку.",
        `string mid = s.substr(pos, len);`,
      ),
      quizItem(
        "string prefix",
        "Как в C++20 проверить, что строка начинается с prefix?",
        "starts_with",
        ["starts_with", "find", "contains", "prefix"],
        "s.starts_with(prefix) читабельнее, чем сравнение substr.",
        `if (s.starts_with(prefix)) {
  cout << "ok";
}`,
      ),
      quizItem(
        "string suffix",
        "Как в C++20 проверить, что строка заканчивается suffix?",
        "ends_with",
        ["ends_with", "starts_with", "find_last_of", "rfind"],
        "s.ends_with(suffix) проверяет суффикс.",
        `bool ok = s.ends_with(".cpp");`,
      ),
      quizItem(
        "append char",
        "Как добавить символ в конец string?",
        "push_back",
        ["push_back", "append_char", "insert", "emplace"],
        "У string есть push_back(char), как у vector.",
        `s.push_back(c);`,
      ),
      quizItem(
        "remove spaces",
        "Как удалить из строки все пробелы через erase-remove idiom?",
        "remove",
        ["remove", "erase_if", "unique", "replace"],
        "remove переносит не-пробелы вперед, erase отрезает хвост.",
        `s.erase(remove(s.begin(), s.end(), ' '), s.end());`,
      ),
      quizItem(
        "split by chars",
        "Какая функция string ищет первый символ из набора разделителей?",
        "find_first_of",
        ["find_first_of", "find", "find_first_not_of", "search"],
        "find_first_of ищет любой символ из указанной строки.",
        `size_t pos = s.find_first_of(",; ");`,
      ),
      quizItem(
        "trim left",
        "Какой метод string поможет найти первый символ, который не входит в набор пробелов?",
        "find_first_not_of",
        ["find_first_not_of", "find_first_of", "starts_with", "lower_bound"],
        "find_first_not_of часто используют для trim.",
        `size_t l = s.find_first_not_of(" \\t\\n");`,
      ),
      quizItem(
        "char digit",
        "Какая функция проверяет, является ли char цифрой?",
        "isdigit",
        ["isdigit", "isnumber", "stoi", "to_string"],
        "isdigit находится в <cctype>. Безопасно приводить char к unsigned char для нестандартных символов.",
        `if (isdigit(static_cast<unsigned char>(c))) {
  value = c - '0';
}`,
      ),
      quizItem(
        "parse int",
        "Как быстро преобразовать string в int?",
        "stoi",
        ["stoi", "to_string", "atoi_string", "stringstream::str"],
        "stoi парсит int и бросает исключения при ошибке. В CP часто хватает stoi/stoll.",
        `int x = stoi(s);
long long y = stoll(t);`,
      ),
    ],
  },
  "maps sets": {
    label: "Map / set",
    items: [
      quizItem(
        "ordered contains",
        "Как в C++20 проверить, есть ли ключ в map или set?",
        "contains",
        ["contains", "count_if", "find_if", "binary_search"],
        "contains возвращает bool и не создает новый элемент.",
        `if (mp.contains(x)) {
  cout << mp[x];
}`,
      ),
      quizItem(
        "safe lookup",
        "Что лучше использовать, если нельзя случайно создать ключ в map?",
        "find",
        ["find", "operator[]", "insert", "lower_bound"],
        "operator[] создает значение по умолчанию, find только ищет.",
        `auto it = mp.find(key);
if (it != mp.end()) cout << it->second;`,
      ),
      quizItem(
        "frequency",
        "Какой контейнер обычно выбрать для частот значений без сортировки по ключу?",
        "unordered_map",
        ["unordered_map", "map", "set", "multiset"],
        "unordered_map дает среднее O(1) на insert/find, если порядок ключей не нужен.",
        `unordered_map<int, int> freq;
for (int x : a) ++freq[x];`,
      ),
      quizItem(
        "ordered keys",
        "Какой контейнер хранит уникальные ключи в отсортированном порядке?",
        "set",
        ["set", "unordered_set", "vector", "priority_queue"],
        "set хранит уникальные элементы и поддерживает lower_bound.",
        `set<int> s;
s.insert(x);`,
      ),
      quizItem(
        "duplicates sorted",
        "Какой контейнер хранит несколько одинаковых значений и держит их отсортированными?",
        "multiset",
        ["multiset", "set", "unordered_set", "map"],
        "multiset разрешает дубликаты.",
        `multiset<int> ms;
ms.insert(x);`,
      ),
      quizItem(
        "erase one duplicate",
        "Как удалить только один экземпляр x из multiset?",
        "erase(find(x))",
        ["erase(find(x))", "erase(x)", "clear(x)", "remove(x)"],
        "ms.erase(x) удалит все x. Чтобы удалить один, найди iterator.",
        `auto it = ms.find(x);
if (it != ms.end()) ms.erase(it);`,
      ),
      quizItem(
        "first key >= x",
        "Как найти первый ключ set, который >= x?",
        "lower_bound",
        ["lower_bound", "upper_bound", "find", "equal_range"],
        "У ordered set/map есть методы lower_bound за O(log n).",
        `auto it = s.lower_bound(x);`,
      ),
      quizItem(
        "first key > x",
        "Как найти первый ключ set, который строго > x?",
        "upper_bound",
        ["upper_bound", "lower_bound", "next", "find_if"],
        "upper_bound полезен для следующего большего элемента.",
        `auto it = s.upper_bound(x);`,
      ),
      quizItem(
        "insert if absent",
        "Какая map-команда вставляет значение, только если ключа еще нет?",
        "try_emplace",
        ["try_emplace", "operator[]", "insert_or_assign", "emplace_back"],
        "try_emplace не перезаписывает существующее значение и строит value только при вставке.",
        `mp.try_emplace(key, initial_value);`,
      ),
      quizItem(
        "insert or rewrite",
        "Какая map-команда вставляет пару или заменяет значение существующего ключа?",
        "insert_or_assign",
        ["insert_or_assign", "try_emplace", "emplace", "merge"],
        "insert_or_assign удобен, когда нужно гарантированно записать новое значение.",
        `mp.insert_or_assign(key, value);`,
      ),
      quizItem(
        "extract node",
        "Что позволяет поменять ключ map/set элемента без пересоздания value?",
        "extract",
        ["extract", "merge", "erase", "splice"],
        "extract достает node handle, у которого можно изменить key и вставить обратно.",
        `auto node = mp.extract(old_key);
node.key() = new_key;
mp.insert(move(node));`,
      ),
      quizItem(
        "merge maps",
        "Какая команда переносит отсутствующие ключи из одного map/set в другой?",
        "merge",
        ["merge", "insert_range", "copy", "set_union"],
        "merge переносит nodes, которые не конфликтуют по ключу.",
        `a.merge(b);`,
      ),
      quizItem(
        "erase by condition",
        "Как в C++20 удалить из map элементы по условию?",
        "erase_if",
        ["erase_if", "remove_if", "copy_if", "partition"],
        "erase_if работает с ассоциативными контейнерами и сам корректно удаляет элементы.",
        `erase_if(mp, [](const auto& item) {
  return item.second == 0;
});`,
      ),
      quizItem(
        "ordered frequency max",
        "Нужно часто брать минимальный и максимальный текущий элемент с дубликатами. Что выбрать?",
        "multiset",
        ["multiset", "unordered_map", "queue", "vector"],
        "multiset дает begin() для минимума и prev(end()) для максимума.",
        `int mn = *ms.begin();
int mx = *prev(ms.end());`,
      ),
    ],
  },
  "queues heaps bitset": {
    label: "Queue / heap / bitset",
    items: [
      quizItem(
        "fifo",
        "Какая структура нужна для обычного BFS по слоям?",
        "queue",
        ["queue", "stack", "priority_queue", "set"],
        "queue работает по FIFO: кто раньше вошел, тот раньше вышел.",
        `queue<int> q;
q.push(start);
int v = q.front();
q.pop();`,
      ),
      quizItem(
        "lifo",
        "Какая структура работает как LIFO и подходит для ручного DFS?",
        "stack",
        ["stack", "queue", "deque", "multiset"],
        "stack берет последним добавленный элемент через top().",
        `stack<int> st;
st.push(start);
int v = st.top();
st.pop();`,
      ),
      quizItem(
        "two ends",
        "Какая структура умеет быстро push/pop с обеих сторон?",
        "deque",
        ["deque", "vector", "queue", "priority_queue"],
        "deque полезен для 0-1 BFS и sliding window.",
        `deque<int> dq;
dq.push_front(x);
dq.push_back(y);`,
      ),
      quizItem(
        "max heap",
        "Какая структура по умолчанию достает максимальный элемент?",
        "priority_queue",
        ["priority_queue", "queue", "set", "deque"],
        "priority_queue<int> по умолчанию max-heap.",
        `priority_queue<int> pq;
pq.push(x);
int best = pq.top();`,
      ),
      quizItem(
        "min heap",
        "Как сделать min-heap на int через priority_queue?",
        "greater<int>",
        ["greater<int>", "less<int>", "reverse", "stable_sort"],
        "Третий параметр priority_queue задает comparator.",
        `priority_queue<int, vector<int>, greater<int>> pq;`,
      ),
      quizItem(
        "heap algorithms",
        "Какая команда превращает vector в heap на месте?",
        "make_heap",
        ["make_heap", "push_heap", "pop_heap", "sort_heap"],
        "make_heap строит heap из существующего диапазона.",
        `make_heap(v.begin(), v.end());`,
      ),
      quizItem(
        "push heap vector",
        "После v.push_back(x) какой алгоритм восстановит heap-свойство?",
        "push_heap",
        ["push_heap", "make_heap", "pop_heap", "sort_heap"],
        "push_heap предполагает, что новый элемент уже добавлен в конец.",
        `v.push_back(x);
push_heap(v.begin(), v.end());`,
      ),
      quizItem(
        "pop heap vector",
        "Какой heap-алгоритм переносит максимум в конец диапазона?",
        "pop_heap",
        ["pop_heap", "push_heap", "make_heap", "nth_element"],
        "После pop_heap нужно сделать pop_back, чтобы реально удалить элемент.",
        `pop_heap(v.begin(), v.end());
v.pop_back();`,
      ),
      quizItem(
        "bitset count",
        "Как посчитать количество единичных битов в bitset?",
        "count",
        ["count", "size", "popcount", "any"],
        "bitset::count возвращает число установленных битов.",
        `bitset<1000> mask;
int ones = mask.count();`,
      ),
      quizItem(
        "bitset any",
        "Как проверить, что в bitset есть хотя бы один установленный бит?",
        "any",
        ["any", "all", "none", "count_if"],
        "any быстрее и читабельнее, чем count() > 0.",
        `if (mask.any()) {
  cout << "non-empty";
}`,
      ),
      quizItem(
        "bitset none",
        "Как проверить, что в bitset нет единиц?",
        "none",
        ["none", "any", "all", "empty"],
        "none возвращает true, если все биты нулевые.",
        `bool empty_mask = mask.none();`,
      ),
      quizItem(
        "bit operations dp",
        "Какая операция добавляет бит i в маску?",
        "mask | (1 << i)",
        ["mask | (1 << i)", "mask & (1 << i)", "mask ^ (1 << i)", "mask << i"],
        "OR устанавливает бит, не трогая остальные.",
        `mask |= (1 << i);`,
      ),
      quizItem(
        "toggle bit",
        "Какая операция переключает бит i?",
        "mask ^ (1 << i)",
        ["mask ^ (1 << i)", "mask | (1 << i)", "mask & ~(1 << i)", "mask >> i"],
        "XOR меняет 0 на 1 и 1 на 0.",
        `mask ^= (1 << i);`,
      ),
      quizItem(
        "remove bit",
        "Какая операция снимает бит i?",
        "mask & ~(1 << i)",
        ["mask & ~(1 << i)", "mask | (1 << i)", "mask ^ (1 << i)", "~mask << i"],
        "AND с инвертированной одиночной маской зануляет нужный бит.",
        `mask &= ~(1 << i);`,
      ),
    ],
  },
  "cp patterns": {
    label: "Battle CP patterns",
    items: [
      quizItem(
        "coordinate compression",
        "Какая связка чаще всего нужна для сжатия координат?",
        "sort + unique + lower_bound",
        ["sort + unique + lower_bound", "set + count", "map + upper_bound", "partition + find"],
        "Сначала получаем отсортированные уникальные значения, потом ищем индекс через lower_bound.",
        `vector<int> xs = a;
sort(xs.begin(), xs.end());
xs.erase(unique(xs.begin(), xs.end()), xs.end());
int id = lower_bound(xs.begin(), xs.end(), x) - xs.begin();`,
      ),
      quizItem(
        "two pointers sorted",
        "Для поиска пары с суммой target в отсортированном массиве какой паттерн обычно выбрать?",
        "two pointers",
        ["two pointers", "binary lifting", "dfs", "heap"],
        "Два указателя двигаются навстречу и дают O(n).",
        `int l = 0, r = n - 1;
while (l < r) {
  int sum = a[l] + a[r];
  if (sum < target) ++l;
  else if (sum > target) --r;
  else break;
}`,
      ),
      quizItem(
        "sliding window sum",
        "Для максимальной суммы подотрезка фиксированной длины k что использовать?",
        "sliding window",
        ["sliding window", "dijkstra", "toposort", "set_union"],
        "Окно двигается за O(n): добавляем новый элемент, убираем старый.",
        `long long cur = 0;
for (int i = 0; i < n; ++i) {
  cur += a[i];
  if (i >= k) cur -= a[i - k];
  if (i + 1 >= k) best = max(best, cur);
}`,
      ),
      quizItem(
        "prefix query",
        "Что нужно для быстрых запросов суммы на отрезке [l, r)?",
        "prefix sums",
        ["prefix sums", "binary_search", "queue", "stable_sort"],
        "pref[r] - pref[l] дает сумму полуинтервала.",
        `vector<long long> pref(n + 1);
for (int i = 0; i < n; ++i) pref[i + 1] = pref[i] + a[i];
long long sum = pref[r] - pref[l];`,
      ),
      quizItem(
        "difference array",
        "Много прибавлений на отрезке и потом один финальный массив. Что выбрать?",
        "difference array",
        ["difference array", "priority_queue", "lower_bound", "dfs"],
        "Разностный массив позволяет делать range add за O(1), потом один prefix pass.",
        `diff[l] += x;
diff[r] -= x;
partial_sum(diff.begin(), diff.end(), diff.begin());`,
      ),
      quizItem(
        "bfs shortest",
        "Для кратчайших расстояний в невзвешенном графе что выбрать?",
        "BFS",
        ["BFS", "DFS", "Dijkstra", "Floyd"],
        "BFS по queue дает кратчайшее число ребер в невзвешенном графе.",
        `queue<int> q;
dist[s] = 0;
q.push(s);`,
      ),
      quizItem(
        "weighted shortest",
        "Для кратчайших путей с неотрицательными весами что выбрать?",
        "Dijkstra",
        ["Dijkstra", "BFS", "Kruskal", "toposort"],
        "Dijkstra использует min-heap и работает только с неотрицательными ребрами.",
        `priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;`,
      ),
      quizItem(
        "zero one bfs",
        "Для ребер веса 0 или 1 какая структура особенно полезна?",
        "deque",
        ["deque", "priority_queue", "stack", "multiset"],
        "0-1 BFS кладет переход с весом 0 в начало deque, с весом 1 в конец.",
        `if (w == 0) dq.push_front(to);
else dq.push_back(to);`,
      ),
      quizItem(
        "dsu find",
        "Что обязательно делают в DSU find для ускорения?",
        "path compression",
        ["path compression", "stable_sort", "lower_bound", "memoization table"],
        "Сжатие пути почти убирает глубину дерева.",
        `int find(int v) {
  return parent[v] == v ? v : parent[v] = find(parent[v]);
}`,
      ),
      quizItem(
        "topological order",
        "Для порядка задач с зависимостями в DAG что нужно?",
        "topological sort",
        ["topological sort", "binary search", "prefix sums", "heap sort"],
        "Топологическая сортировка работает только на DAG.",
        `queue<int> q;
for (int v = 0; v < n; ++v)
  if (indeg[v] == 0) q.push(v);`,
      ),
      quizItem(
        "dp memo",
        "Как называется прием, когда рекурсивная функция сохраняет уже посчитанные состояния?",
        "memoization",
        ["memoization", "partition", "coordinate compression", "heapify"],
        "Memoization превращает повторяющиеся рекурсивные вычисления в DP.",
        `int solve(int i) {
  int& res = memo[i];
  if (res != -1) return res;
  return res = solve_next(i);
}`,
      ),
      quizItem(
        "binary answer",
        "Если ответ монотонен: false false false true true. Какой паттерн?",
        "binary search on answer",
        ["binary search on answer", "two pointers", "dfs", "partial_sort"],
        "Нужна функция can(mid), которая монотонно меняет результат.",
        `while (lo < hi) {
  int mid = lo + (hi - lo) / 2;
  if (can(mid)) hi = mid;
  else lo = mid + 1;
}`,
      ),
      quizItem(
        "gcd fraction",
        "Чтобы вернуть несократимую дробь, что нужно сделать с числителем и знаменателем?",
        "divide by gcd",
        ["divide by gcd", "sort both", "take lcm", "use modulo only"],
        "Делим обе части на gcd(abs(num), abs(den)) и отдельно нормализуем знак.",
        `long long g = gcd(abs(num), abs(den));
num /= g;
den /= g;`,
      ),
      quizItem(
        "frequency order",
        "Нужно вывести элементы в порядке первого появления, но по частоте. Что поможет сохранить порядок?",
        "vector order + unordered_map freq",
        ["vector order + unordered_map freq", "set only", "priority_queue only", "sort only"],
        "Частоты считаются в map, а порядок первого появления хранится отдельно.",
        `unordered_map<int, int> freq;
vector<int> order;
for (int x : a) {
  if (!freq[x]++) order.push_back(x);
}`,
      ),
      quizItem(
        "palindrome check",
        "Самый простой STL-прием проверить палиндром строки?",
        "equal with rbegin",
        ["equal with rbegin", "sort", "unique", "lower_bound"],
        "equal сравнивает левую половину с обратным началом.",
        `bool ok = equal(s.begin(), s.begin() + s.size() / 2, s.rbegin());`,
      ),
      quizItem(
        "custom comparator",
        "Что должна возвращать lambda-компаратор для sort(a, cmp)?",
        "true if lhs goes before rhs",
        ["true if lhs goes before rhs", "true if values are equal", "integer distance", "index of lhs"],
        "Comparator задает строгий порядок: true означает, что lhs должен идти раньше rhs.",
        `sort(v.begin(), v.end(), [](const auto& lhs, const auto& rhs) {
  return lhs.score > rhs.score;
});`,
      ),
    ],
  },
};

QUIZ_BANKS["all commands"] = {
  label: "All mini tests",
  items: Object.values(QUIZ_BANKS).flatMap((bank) => bank.items),
};

const QUIZ_CATEGORY_GROUPS = [
  {
    label: "Общее",
    keys: ["all commands"],
  },
  {
    label: "STL",
    keys: ["stl algorithms", "ranges", "vector string", "maps sets", "queues heaps bitset"],
  },
  {
    label: "Battle",
    keys: ["cp patterns"],
  },
];

TOKEN_BANKS.algorithms = [...TOKEN_BANKS.algorithms, ...CP_ALGORITHM_TOKENS, ...EXTRA_CP_ALGORITHM_TOKENS];
TOKEN_BANKS.battle = [...BATTLE_TOKENS, ...EXTRA_CP_ALGORITHM_TOKENS];

const TARGET_TOKEN_COUNT = 260;
const FREE_TOKEN_INITIAL_COUNT = 360;
const FREE_TOKEN_CHUNK_COUNT = 160;
const FREE_TOKEN_BUFFER_SIZE = 80;
const HISTORY_LIMIT = 8;
const STORAGE_KEY = "cpp-type-lab-history";
const FAVORITES_STORAGE_KEY = "cpp-type-lab-favorites";
const SAMPLE_INTERVAL_MS = 1000;
const EDITOR_INDENT = "    ";
const BRACKET_PAIRS = {
  "(": ")",
  "[": "]",
  "{": "}",
  "<": ">",
};
const CLOSING_BRACKETS = new Set(Object.values(BRACKET_PAIRS));
const STANDALONE_BRACKET_TOKENS = {
  "(": "()",
  ")": "()",
  "[": "[]",
  "]": "[]",
  "{": "{}",
  "}": "{}",
};

Object.keys(TOKEN_BANKS).forEach((key) => {
  TOKEN_BANKS[key] = TOKEN_BANKS[key].map((token) => STANDALONE_BRACKET_TOKENS[token] ?? token);
});

const state = {
  workspace: "typing",
  duration: 60,
  durationPreset: "60",
  mode: "mixed",
  practiceKind: "timed",
  templateTitle: "",
  templateTokens: [],
  tokens: [],
  typed: [],
  cursorPositions: [],
  currentIndex: 0,
  startedAt: null,
  endedAt: null,
  timerId: null,
  sampleTimerId: null,
  samples: [],
  backspaces: 0,
  correctedErrors: 0,
  streak: 0,
  bestStreak: 0,
  lastMetrics: null,
};

const elements = {
  workspaceSwitch: document.querySelector("#workspaceSwitch"),
  workspacePanels: document.querySelectorAll("[data-workspace-panel]"),
  customCursor: document.querySelector("#customCursor"),
  customCursorLabel: document.querySelector("#customCursorLabel"),
  durationControls: document.querySelector("#durationControls"),
  modeSelect: document.querySelector("#modeSelect"),
  restartButton: document.querySelector("#restartButton"),
  closeResultButton: document.querySelector("#closeResultButton"),
  againButton: document.querySelector("#againButton"),
  typingPanel: document.querySelector("#typingPanel"),
  textViewport: document.querySelector("#textViewport"),
  wordRail: document.querySelector("#wordRail"),
  stateBadge: document.querySelector("#stateBadge"),
  progressValue: document.querySelector("#progressValue"),
  progressFill: document.querySelector("#progressFill"),
  resultDialog: document.querySelector("#resultDialog"),
  resultChart: document.querySelector("#resultChart"),
  problemList: document.querySelector("#problemList"),
  historyList: document.querySelector("#historyList"),
  drillCategorySelect: document.querySelector("#drillCategorySelect"),
  drillPrevButton: document.querySelector("#drillPrevButton"),
  drillNextButton: document.querySelector("#drillNextButton"),
  drillShuffleButton: document.querySelector("#drillShuffleButton"),
  drillTypeButton: document.querySelector("#drillTypeButton"),
  drillPanel: document.querySelector(".drill-panel"),
  drillEyebrow: document.querySelector("#drillEyebrow"),
  drillPanelTitle: document.querySelector("#drillPanelTitle"),
  drillTopicLabel: document.querySelector("#drillTopicLabel"),
  drillCurrentLabel: document.querySelector("#drillCurrentLabel"),
  drillInputLabel: document.querySelector("#drillInputLabel"),
  drillSearchInput: document.querySelector("#drillSearchInput"),
  drillSearchResults: document.querySelector("#drillSearchResults"),
  drillCatalog: document.querySelector("#drillCatalog"),
  drillCatalogLabel: document.querySelector("#drillCatalogLabel"),
  drillCatalogTitle: document.querySelector("#drillCatalogTitle"),
  drillCatalogCount: document.querySelector("#drillCatalogCount"),
  drillCatalogList: document.querySelector("#drillCatalogList"),
  taskConditionPanel: document.querySelector("#taskConditionPanel"),
  taskConditionTitle: document.querySelector("#taskConditionTitle"),
  taskConditionText: document.querySelector("#taskConditionText"),
  drillFavoriteButton: document.querySelector("#drillFavoriteButton"),
  drillHintButton: document.querySelector("#drillHintButton"),
  drillClearButton: document.querySelector("#drillClearButton"),
  drillTitle: document.querySelector("#drillTitle"),
  drillTask: document.querySelector(".drill-task"),
  drillCounter: document.querySelector("#drillCounter"),
  drillDescription: document.querySelector("#drillDescription"),
  drillTargetCode: document.querySelector("#drillTargetCode"),
  drillInputHighlight: document.querySelector("#drillInputHighlight"),
  drillInput: document.querySelector("#drillInput"),
  codeSuggestPanel: document.querySelector("#codeSuggestPanel"),
  drillStatus: document.querySelector("#drillStatus"),
  drillAccuracy: document.querySelector("#drillAccuracy"),
  drillChars: document.querySelector("#drillChars"),
  drillErrors: document.querySelector("#drillErrors"),
  quizPanel: document.querySelector("#quizPanel"),
  quizCategorySelect: document.querySelector("#quizCategorySelect"),
  quizPrevButton: document.querySelector("#quizPrevButton"),
  quizNextButton: document.querySelector("#quizNextButton"),
  quizShuffleButton: document.querySelector("#quizShuffleButton"),
  quizResetButton: document.querySelector("#quizResetButton"),
  quizCatalogTitle: document.querySelector("#quizCatalogTitle"),
  quizCatalogCount: document.querySelector("#quizCatalogCount"),
  quizCatalogList: document.querySelector("#quizCatalogList"),
  quizTitle: document.querySelector("#quizTitle"),
  quizCounter: document.querySelector("#quizCounter"),
  quizPrompt: document.querySelector("#quizPrompt"),
  quizChoices: document.querySelector("#quizChoices"),
  quizFeedback: document.querySelector("#quizFeedback"),
  quizFeedbackTitle: document.querySelector("#quizFeedbackTitle"),
  quizExplanation: document.querySelector("#quizExplanation"),
  quizCode: document.querySelector("#quizCode"),
  quizCorrect: document.querySelector("#quizCorrect"),
  quizTotal: document.querySelector("#quizTotal"),
  quizAccuracy: document.querySelector("#quizAccuracy"),
  quizNextQuestionButton: document.querySelector("#quizNextQuestionButton"),
  metrics: {
    wpm: document.querySelector("#wpmValue"),
    raw: document.querySelector("#rawValue"),
    charCount: document.querySelector("#charCountValue"),
    accuracy: document.querySelector("#accuracyValue"),
    time: document.querySelector("#timeValue"),
    errors: document.querySelector("#errorValue"),
    consistency: document.querySelector("#consistencyValue"),
    correctChars: document.querySelector("#correctChars"),
    incorrectChars: document.querySelector("#incorrectChars"),
    extraChars: document.querySelector("#extraChars"),
    missedChars: document.querySelector("#missedChars"),
    cpm: document.querySelector("#cpmValue"),
    typedChars: document.querySelector("#typedChars"),
    backspace: document.querySelector("#backspaceValue"),
    streak: document.querySelector("#streakValue"),
  },
  result: {
    wpm: document.querySelector("#resultWpm"),
    raw: document.querySelector("#resultRaw"),
    chars: document.querySelector("#resultChars"),
    accuracy: document.querySelector("#resultAccuracy"),
    errors: document.querySelector("#resultErrors"),
  },
};

const drillState = {
  section: "templates",
  category: "vector",
  indexByCategory: Object.fromEntries(Object.keys(DRILL_BANKS).map((category) => [category, 0])),
  favorites: loadFavoriteKeys(),
  hintHidden: false,
  searchResults: [],
};

const quizState = {
  category: "all commands",
  indexByCategory: Object.fromEntries(Object.keys(QUIZ_BANKS).map((category) => [category, 0])),
  answers: {},
};

const codeAutocompleteState = {
  open: false,
  items: [],
  selectedIndex: 0,
  prefix: "",
  start: 0,
  end: 0,
  rafId: 0,
};

const drillInputHighlightState = {
  rafId: 0,
  pendingCode: "",
  renderedCode: "",
};

const drillTargetNormalizeCache = {
  code: "",
  normalized: "",
};

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const CPP_KEYWORDS = new Set([
  "alignas",
  "auto",
  "break",
  "case",
  "catch",
  "class",
  "concept",
  "const",
  "constexpr",
  "continue",
  "decltype",
  "default",
  "delete",
  "do",
  "else",
  "enum",
  "explicit",
  "extern",
  "for",
  "friend",
  "if",
  "inline",
  "mutable",
  "namespace",
  "new",
  "noexcept",
  "operator",
  "private",
  "protected",
  "public",
  "requires",
  "return",
  "sizeof",
  "static",
  "struct",
  "switch",
  "template",
  "this",
  "throw",
  "try",
  "typedef",
  "typename",
  "using",
  "virtual",
  "while",
]);

const CPP_TYPES = new Set([
  "bool",
  "char",
  "double",
  "float",
  "int",
  "long",
  "short",
  "signed",
  "unsigned",
  "void",
  "size_t",
  "ll",
  "ull",
]);

const CPP_STL_NAMES = new Set([
  "accumulate",
  "adjacent_difference",
  "adjacent_find",
  "all_of",
  "any_of",
  "array",
  "back_inserter",
  "binary_search",
  "bitset",
  "cin",
  "contains",
  "cout",
  "copy",
  "copy_if",
  "copy_n",
  "count",
  "count_if",
  "deque",
  "emplace",
  "emplace_back",
  "erase",
  "equal",
  "equal_range",
  "ends_with",
  "exclusive_scan",
  "fill",
  "fill_n",
  "find",
  "find_if",
  "find_if_not",
  "for_each",
  "generate",
  "generate_n",
  "greater",
  "inclusive_scan",
  "inner_product",
  "inplace_merge",
  "iota",
  "is_heap",
  "is_partitioned",
  "is_sorted",
  "is_sorted_until",
  "less",
  "lexicographical_compare",
  "lower_bound",
  "make_heap",
  "map",
  "max",
  "max_element",
  "merge",
  "min",
  "min_element",
  "minmax_element",
  "mismatch",
  "move",
  "multiset",
  "next_permutation",
  "nth_element",
  "pair",
  "partition",
  "partition_copy",
  "partition_point",
  "partial_sort",
  "partial_sum",
  "pop_heap",
  "priority_queue",
  "push_heap",
  "queue",
  "ranges",
  "reduce",
  "remove",
  "remove_if",
  "replace",
  "replace_if",
  "reverse",
  "reverse_copy",
  "rotate",
  "rotate_copy",
  "search",
  "set",
  "set_difference",
  "set_intersection",
  "set_symmetric_difference",
  "set_union",
  "shuffle",
  "sort",
  "sort_heap",
  "stable_partition",
  "stable_sort",
  "stack",
  "starts_with",
  "string",
  "swap",
  "swap_ranges",
  "transform",
  "transform_exclusive_scan",
  "transform_inclusive_scan",
  "transform_reduce",
  "tuple",
  "unordered_map",
  "unordered_set",
  "upper_bound",
  "vector",
  "views",
]);

const CPP_TOKEN_PATTERN =
  /\/\/.*|\/\*[\s\S]*?\*\/|#\s*[A-Za-z_]\w*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?(?:[uUlLfF]*)\b|\b[A-Za-z_]\w*\b|[{}\[\]();,.<>:+\-*/%=&|!^~?]+|\s+|./g;

function createCodebattleCategories() {
  const source = window.CODEBATTLE_TASKS;

  if (!source) {
    return;
  }

  const levels = [
    ["all", "Codebattle all"],
    ["elementary", "Codebattle elementary"],
    ["easy", "Codebattle easy"],
    ["medium", "Codebattle medium"],
    ["hard", "Codebattle hard"],
  ];

  levels.forEach(([key, label]) => {
    const items = source[key];

    if (!Array.isArray(items)) {
      return;
    }

    DRILL_BANKS[`codebattle ${key}`] = {
      label,
      items,
    };
  });
}

function createRangesAlgorithmCategory() {
  const item = (title, code, description) => ({ title, description, code });

  DRILL_BANKS["ranges algorithms"] = {
    label: "Ranges / algorithms",
    items: [
      item("ranges sort ascending", `ranges::sort(a);`, "Sort a whole range ascending."),
      item("ranges sort descending", `ranges::sort(a, greater{});`, "Sort a whole range descending."),
      item("ranges sort projection", `ranges::sort(nodes, {}, &Node::value);`, "Sort structs by one field with projection."),
      item("ranges stable sort", `ranges::stable_sort(a);`, "Stable sort while preserving equal element order."),
      item("ranges partial sort top k", `ranges::partial_sort(a, a.begin() + k);`, "Put k smallest values in sorted order."),
      item("ranges nth element kth", `ranges::nth_element(a, a.begin() + k);`, "Place kth element as if fully sorted."),
      item("ranges is sorted", `bool ok = ranges::is_sorted(a);`, "Check if range is sorted."),
      item("ranges sorted until", `auto it = ranges::is_sorted_until(a);`, "Find first position where sorted order breaks."),
      item("ranges reverse", `ranges::reverse(a);`, "Reverse a range in place."),
      item("ranges rotate left", `ranges::rotate(a, a.begin() + shift);`, "Rotate range so middle becomes first."),
      item("ranges shuffle", `ranges::shuffle(a, rng);`, "Shuffle with random generator."),
      item("ranges next permutation", `bool ok = ranges::next_permutation(a).found;`, "Move to next lexicographic permutation."),
      item("ranges prev permutation", `bool ok = ranges::prev_permutation(a).found;`, "Move to previous lexicographic permutation."),
      item("ranges min element", `auto it = ranges::min_element(a);`, "Iterator to minimum element."),
      item("ranges max element", `auto it = ranges::max_element(a);`, "Iterator to maximum element."),
      item("ranges minmax element", `auto [mn, mx] = ranges::minmax_element(a);`, "Both min and max iterators in one call."),
      item("ranges find value", `auto it = ranges::find(a, x);`, "Find first equal value."),
      item("ranges find if", `auto it = ranges::find_if(a, [](int x) { return x > 0; });`, "Find first value matching predicate."),
      item("ranges find if not", `auto it = ranges::find_if_not(a, [](int x) { return x == 0; });`, "Find first value not matching predicate."),
      item("ranges count value", `int cnt = ranges::count(a, x);`, "Count equal values."),
      item("ranges count if", `int cnt = ranges::count_if(a, [](int x) { return x % 2 == 0; });`, "Count values matching predicate."),
      item("ranges binary search", `bool exists = ranges::binary_search(a, x);`, "Check value in sorted range."),
      item("ranges lower bound", `auto it = ranges::lower_bound(a, x);`, "First position with value >= x."),
      item("ranges upper bound", `auto it = ranges::upper_bound(a, x);`, "First position with value > x."),
      item("ranges equal range", `auto [first, last] = ranges::equal_range(a, x);`, "Range of all values equal to x."),
      item("ranges contains", `bool exists = ranges::contains(a, x);`, "C++23 direct contains check."),
      item("ranges starts with", `bool ok = ranges::starts_with(a, prefix);`, "C++23 prefix check for ranges."),
      item("ranges ends with", `bool ok = ranges::ends_with(a, suffix);`, "C++23 suffix check for ranges."),
      item("ranges all of", `bool ok = ranges::all_of(a, [](int x) { return x >= 0; });`, "All elements satisfy predicate."),
      item("ranges any of", `bool ok = ranges::any_of(a, [](int x) { return x == target; });`, "At least one element satisfies predicate."),
      item("ranges none of", `bool ok = ranges::none_of(a, [](int x) { return x < 0; });`, "No element satisfies predicate."),
      item("ranges mismatch", `auto [it1, it2] = ranges::mismatch(a, b);`, "First different pair of positions."),
      item("ranges equal", `bool same = ranges::equal(a, b);`, "Check if two ranges are equal."),
      item("ranges lexicographical compare", `bool less = ranges::lexicographical_compare(a, b);`, "Lexicographic range comparison."),
      item("ranges search subrange", `auto found = ranges::search(text, pattern);`, "Find a subrange inside another range."),
      item("ranges adjacent find", `auto it = ranges::adjacent_find(a);`, "Find first equal neighboring pair."),
      item("ranges for each", `ranges::for_each(a, [](int& x) { x *= 2; });`, "Apply action to every element."),
      item("ranges copy", `ranges::copy(a, back_inserter(b));`, "Copy all values to output iterator."),
      item("ranges copy if", `ranges::copy_if(a, back_inserter(b), [](int x) { return x > 0; });`, "Copy only matching values."),
      item("ranges copy n", `ranges::copy_n(a.begin(), k, back_inserter(b));`, "Copy exactly k values."),
      item("ranges move", `ranges::move(src, back_inserter(dst));`, "Move values from one range to another."),
      item("ranges fill", `ranges::fill(a, -1);`, "Fill whole range with one value."),
      item("ranges fill n", `ranges::fill_n(a.begin(), k, 0);`, "Fill first k positions."),
      item("ranges generate", `ranges::generate(a, [&] { return next_value(); });`, "Generate every element from function."),
      item("ranges generate n", `ranges::generate_n(back_inserter(a), n, [&] { return read(); });`, "Generate n new values."),
      item("ranges transform unary", `ranges::transform(a, b.begin(), [](int x) { return x * x; });`, "Map one range into output range."),
      item("ranges transform binary", `ranges::transform(a, b, c.begin(), plus{});`, "Combine two ranges element by element."),
      item("ranges replace", `ranges::replace(a, old_value, new_value);`, "Replace all equal values."),
      item("ranges replace if", `ranges::replace_if(a, [](int x) { return x < 0; }, 0);`, "Replace all values matching predicate."),
      item("ranges remove", `auto removed = ranges::remove(a, x);`, "Move unwanted values to the end."),
      item("ranges remove if", `auto removed = ranges::remove_if(a, [](int x) { return x < 0; });`, "Remove by predicate before erase."),
      item("erase ranges remove", `auto [first, last] = ranges::remove(a, x);\na.erase(first, last);`, "Real erase after ranges::remove."),
      item("erase ranges unique", `auto [first, last] = ranges::unique(a);\na.erase(first, last);`, "Remove consecutive duplicates after sorting."),
      item("ranges reverse copy", `ranges::reverse_copy(a, back_inserter(b));`, "Copy reversed range."),
      item("ranges rotate copy", `ranges::rotate_copy(a, a.begin() + shift, back_inserter(b));`, "Copy rotated range."),
      item("ranges partition copy", `ranges::partition_copy(a, back_inserter(good), back_inserter(bad), pred);`, "Split values into two outputs."),
      item("ranges swap ranges", `ranges::swap_ranges(a, b);`, "Swap values pairwise between ranges."),
      item("ranges partition", `auto it = ranges::partition(a, pred).begin();`, "Partition range by predicate."),
      item("ranges stable partition", `auto it = ranges::stable_partition(a, pred).begin();`, "Partition while preserving order."),
      item("ranges partition point", `auto it = ranges::partition_point(a, pred);`, "Boundary in already partitioned range."),
      item("ranges is partitioned", `bool ok = ranges::is_partitioned(a, pred);`, "Check partition property."),
      item("ranges merge sorted", `ranges::merge(a, b, back_inserter(result));`, "Merge two sorted ranges."),
      item("ranges inplace merge", `ranges::inplace_merge(a, a.begin() + mid);`, "Merge two adjacent sorted halves."),
      item("ranges set union", `ranges::set_union(a, b, back_inserter(result));`, "Union of sorted ranges."),
      item("ranges set intersection", `ranges::set_intersection(a, b, back_inserter(result));`, "Intersection of sorted ranges."),
      item("ranges set difference", `ranges::set_difference(a, b, back_inserter(result));`, "Values in a but not b."),
      item("ranges symmetric difference", `ranges::set_symmetric_difference(a, b, back_inserter(result));`, "Values in exactly one sorted range."),
      item("ranges make heap", `ranges::make_heap(a);`, "Turn vector into heap."),
      item("ranges push heap", `a.push_back(x);\nranges::push_heap(a);`, "Push value into heap vector."),
      item("ranges pop heap", `ranges::pop_heap(a);\na.pop_back();`, "Pop max from heap vector."),
      item("ranges sort heap", `ranges::sort_heap(a);`, "Sort values stored as heap."),
      item("ranges is heap", `bool ok = ranges::is_heap(a);`, "Check heap property."),
      item("accumulate sum", `long long sum = accumulate(a.begin(), a.end(), 0LL);`, "Classic left fold sum."),
      item("reduce sum", `long long sum = reduce(a.begin(), a.end(), 0LL);`, "Parallel-friendly reduction style."),
      item("reduce maximum", `int best = reduce(a.begin(), a.end(), -INF, [](int x, int y) { return max(x, y); });`, "Reduce with custom operation."),
      item("transform reduce dot", `long long dot = transform_reduce(a.begin(), a.end(), b.begin(), 0LL);`, "Dot product of two arrays."),
      item("transform reduce squares", `long long sum_sq = transform_reduce(a.begin(), a.end(), 0LL, plus{}, [](int x) { return 1LL * x * x; });`, "Sum transformed values."),
      item("partial sum", `partial_sum(a.begin(), a.end(), pref.begin());`, "Prefix sums into output array."),
      item("inclusive scan", `inclusive_scan(a.begin(), a.end(), pref.begin());`, "Inclusive prefix scan."),
      item("exclusive scan", `exclusive_scan(a.begin(), a.end(), pref.begin(), 0LL);`, "Exclusive prefix scan."),
      item("transform inclusive scan", `transform_inclusive_scan(a.begin(), a.end(), pref.begin(), plus{}, [](int x) { return 1LL * x * x; });`, "Transform then inclusive scan."),
      item("transform exclusive scan", `transform_exclusive_scan(a.begin(), a.end(), pref.begin(), 0LL, plus{}, [](int x) { return 1LL * x * x; });`, "Transform then exclusive scan."),
      item("adjacent difference", `adjacent_difference(a.begin(), a.end(), diff.begin());`, "Convert values to neighbor differences."),
      item("inner product", `long long value = inner_product(a.begin(), a.end(), b.begin(), 0LL);`, "Classic dot product."),
      item("iota fill", `iota(id.begin(), id.end(), 0);`, "Fill with increasing values."),
      item("reduce gcd", `int g = reduce(a.begin(), a.end(), 0, [](int x, int y) { return gcd(x, y); });`, "Reduce all values by gcd."),
      item("views filter", `auto positives = a | views::filter([](int x) { return x > 0; });`, "Lazy filter view."),
      item("views transform", `auto squares = a | views::transform([](int x) { return x * x; });`, "Lazy transform view."),
      item("views filter transform", `auto values = a | views::filter(pred) | views::transform(calc);`, "Pipeline filter then transform."),
      item("views take", `auto first_k = a | views::take(k);`, "View first k elements."),
      item("views drop", `auto without_prefix = a | views::drop(k);`, "Skip first k elements."),
      item("views reverse", `for (int x : a | views::reverse) {\n  use(x);\n}`, "Iterate in reverse without modifying range."),
      item("views iota range", `for (int i : views::iota(0, n)) {\n  use(i);\n}`, "Lazy integer range [0, n)."),
      item("views iota take", `auto ids = views::iota(0) | views::take(n);`, "First n non-negative ids."),
      item("views keys", `for (auto key : mp | views::keys) {\n  use(key);\n}`, "Iterate map keys."),
      item("views values", `for (auto value : mp | views::values) {\n  use(value);\n}`, "Iterate map values."),
      item("views split", `for (auto part : s | views::split(',')) {\n  use(part);\n}`, "Lazy split by delimiter."),
      item("views join", `auto flat = matrix | views::join;`, "Flatten a range of ranges."),
      item("views common", `auto common = filtered | views::common;`, "Make view usable where common range is required."),
      item("ranges subrange", `auto middle = ranges::subrange(a.begin() + l, a.begin() + r);`, "Half-open subrange [l, r)."),
      item("ranges to vector", `vector<int> b = a | views::filter(pred) | ranges::to<vector>();`, "C++23 materialize a view into vector."),
    ],
  };
}

function createSimpleDpCategory() {
  const item = (title, code, description) => ({ title, description, code });

  DRILL_BANKS["simple dp"] = {
    label: "Simple DP",
    items: [
      item(
        "memo fibonacci",
        `vector<long long> memo(n + 1, -1);
function<long long(int)> fib = [&](int x) -> long long {
  if (x <= 1) return x;
  if (memo[x] != -1) return memo[x];
  return memo[x] = fib(x - 1) + fib(x - 2);
};`,
        "Мемоизация: запоминаем ответ состояния и не считаем его второй раз.",
      ),
      item(
        "iterative fibonacci",
        `vector<long long> dp(n + 1);
dp[0] = 0;
dp[1] = 1;
for (int i = 2; i <= n; ++i) {
  dp[i] = dp[i - 1] + dp[i - 2];
}`,
        "Самая базовая табуляция: состояние зависит от двух предыдущих.",
      ),
      item(
        "climb stairs",
        `vector<long long> dp(n + 1);
dp[0] = 1;
for (int i = 1; i <= n; ++i) {
  dp[i] += dp[i - 1];
  if (i >= 2) dp[i] += dp[i - 2];
}`,
        "Сколько способов дойти до ступеньки, если можно прыгать на 1 или 2.",
      ),
      item(
        "climb stairs modulo",
        `vector<long long> dp(n + 1);
dp[0] = 1;
for (int i = 1; i <= n; ++i) {
  dp[i] = dp[i - 1];
  if (i >= 2) dp[i] = (dp[i] + dp[i - 2]) % MOD;
}`,
        "То же самое, но ответы храним по модулю.",
      ),
      item(
        "min cost climbing stairs",
        `vector<int> dp(n + 1, INF);
dp[0] = dp[1] = 0;
for (int i = 2; i <= n; ++i) {
  dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]);
}`,
        "Минимальная стоимость дойти до вершины лестницы.",
      ),
      item(
        "frog jump one two",
        `vector<int> dp(n, INF);
dp[0] = 0;
for (int i = 1; i < n; ++i) {
  dp[i] = min(dp[i], dp[i - 1] + abs(h[i] - h[i - 1]));
  if (i >= 2) dp[i] = min(dp[i], dp[i - 2] + abs(h[i] - h[i - 2]));
}`,
        "Классика AtCoder Frog 1: минимальная цена прыжков на 1 или 2.",
      ),
      item(
        "frog jump k",
        `vector<int> dp(n, INF);
dp[0] = 0;
for (int i = 1; i < n; ++i) {
  for (int j = 1; j <= k && i - j >= 0; ++j) {
    dp[i] = min(dp[i], dp[i - j] + abs(h[i] - h[i - j]));
  }
}`,
        "Frog 2: из каждой позиции смотрим до k предыдущих прыжков.",
      ),
      item(
        "house robber",
        `vector<long long> dp(n + 1, 0);
for (int i = 0; i < n; ++i) {
  dp[i + 1] = max(dp[i + 1], dp[i]);
  dp[i + 1] = max(dp[i + 1], (i >= 1 ? dp[i - 1] : 0) + a[i]);
}`,
        "Максимальная сумма без соседних элементов.",
      ),
      item(
        "max non adjacent rolling",
        `long long skip = 0, take = 0;
for (long long x : a) {
  long long next_take = skip + x;
  long long next_skip = max(skip, take);
  take = next_take;
  skip = next_skip;
}
long long answer = max(skip, take);`,
        "Та же задача без массива DP: держим взять/пропустить.",
      ),
      item(
        "kadane max subarray",
        `long long best = a[0];
long long current = a[0];
for (int i = 1; i < n; ++i) {
  current = max<long long>(a[i], current + a[i]);
  best = max(best, current);
}`,
        "Максимальная сумма подотрезка: dp[i] = лучший подотрезок, заканчивающийся в i.",
      ),
      item(
        "max product subarray",
        `long long best = a[0], mn = a[0], mx = a[0];
for (int i = 1; i < n; ++i) {
  if (a[i] < 0) swap(mn, mx);
  mx = max<long long>(a[i], mx * a[i]);
  mn = min<long long>(a[i], mn * a[i]);
  best = max(best, mx);
}`,
        "Произведение подотрезка: из-за минуса держим и минимум, и максимум.",
      ),
      item(
        "grid paths count",
        `vector<vector<long long>> dp(n, vector<long long>(m, 0));
dp[0][0] = 1;
for (int i = 0; i < n; ++i) {
  for (int j = 0; j < m; ++j) {
    if (i + 1 < n) dp[i + 1][j] = (dp[i + 1][j] + dp[i][j]) % MOD;
    if (j + 1 < m) dp[i][j + 1] = (dp[i][j + 1] + dp[i][j]) % MOD;
  }
}`,
        "Количество путей по таблице только вниз и вправо.",
      ),
      item(
        "grid paths obstacles",
        `vector<vector<long long>> dp(n, vector<long long>(m, 0));
dp[0][0] = grid[0][0] == '.' ? 1 : 0;
for (int i = 0; i < n; ++i) {
  for (int j = 0; j < m; ++j) {
    if (grid[i][j] == '#') continue;
    if (i + 1 < n && grid[i + 1][j] == '.') dp[i + 1][j] = (dp[i + 1][j] + dp[i][j]) % MOD;
    if (j + 1 < m && grid[i][j + 1] == '.') dp[i][j + 1] = (dp[i][j + 1] + dp[i][j]) % MOD;
  }
}`,
        "Пути по решётке с заблокированными клетками.",
      ),
      item(
        "grid paths rolling row",
        `vector<long long> dp(m, 0);
dp[0] = 1;
for (int i = 0; i < n; ++i) {
  for (int j = 0; j < m; ++j) {
    if (blocked[i][j]) dp[j] = 0;
    else if (j > 0) dp[j] = (dp[j] + dp[j - 1]) % MOD;
  }
}`,
        "Оптимизация памяти для grid paths до одной строки.",
      ),
      item(
        "min path sum grid",
        `vector<vector<long long>> dp(n, vector<long long>(m, INF));
dp[0][0] = a[0][0];
for (int i = 0; i < n; ++i) {
  for (int j = 0; j < m; ++j) {
    if (i + 1 < n) dp[i + 1][j] = min(dp[i + 1][j], dp[i][j] + a[i + 1][j]);
    if (j + 1 < m) dp[i][j + 1] = min(dp[i][j + 1], dp[i][j] + a[i][j + 1]);
  }
}`,
        "Минимальная сумма пути в таблице.",
      ),
      item(
        "max coins grid",
        `vector<vector<long long>> dp(n, vector<long long>(m, -INF));
dp[0][0] = a[0][0];
for (int i = 0; i < n; ++i) {
  for (int j = 0; j < m; ++j) {
    if (i + 1 < n) dp[i + 1][j] = max(dp[i + 1][j], dp[i][j] + a[i + 1][j]);
    if (j + 1 < m) dp[i][j + 1] = max(dp[i][j + 1], dp[i][j] + a[i][j + 1]);
  }
}`,
        "Максимальная сумма пути в таблице.",
      ),
      item(
        "triangle min path",
        `vector<vector<int>> dp = triangle;
for (int i = n - 2; i >= 0; --i) {
  for (int j = 0; j <= i; ++j) {
    dp[i][j] += min(dp[i + 1][j], dp[i + 1][j + 1]);
  }
}
int answer = dp[0][0];`,
        "Минимальный путь в треугольнике снизу вверх.",
      ),
      item(
        "coin change min coins",
        `vector<int> dp(amount + 1, INF);
dp[0] = 0;
for (int coin : coins) {
  for (int sum = coin; sum <= amount; ++sum) {
    dp[sum] = min(dp[sum], dp[sum - coin] + 1);
  }
}`,
        "Минимальное количество монет для суммы, монеты можно брать много раз.",
      ),
      item(
        "coin change ways unordered",
        `vector<long long> dp(amount + 1, 0);
dp[0] = 1;
for (int coin : coins) {
  for (int sum = coin; sum <= amount; ++sum) {
    dp[sum] = (dp[sum] + dp[sum - coin]) % MOD;
  }
}`,
        "Количество способов набрать сумму без учёта порядка монет.",
      ),
      item(
        "coin change ways ordered",
        `vector<long long> dp(amount + 1, 0);
dp[0] = 1;
for (int sum = 1; sum <= amount; ++sum) {
  for (int coin : coins) {
    if (sum >= coin) dp[sum] = (dp[sum] + dp[sum - coin]) % MOD;
  }
}`,
        "Количество последовательностей монет, где порядок важен.",
      ),
      item(
        "zero one knapsack",
        `vector<long long> dp(W + 1, 0);
for (auto [weight, value] : items) {
  for (int w = W; w >= weight; --w) {
    dp[w] = max(dp[w], dp[w - weight] + value);
  }
}`,
        "Рюкзак 0/1: каждый предмет можно взять не больше одного раза.",
      ),
      item(
        "unbounded knapsack",
        `vector<long long> dp(W + 1, 0);
for (auto [weight, value] : items) {
  for (int w = weight; w <= W; ++w) {
    dp[w] = max(dp[w], dp[w - weight] + value);
  }
}`,
        "Полный рюкзак: предмет можно брать сколько угодно раз.",
      ),
      item(
        "knapsack exact weight",
        `vector<long long> dp(W + 1, -INF);
dp[0] = 0;
for (auto [weight, value] : items) {
  for (int w = W; w >= weight; --w) {
    dp[w] = max(dp[w], dp[w - weight] + value);
  }
}`,
        "Рюкзак, где нужно набрать вес ровно: недостижимые состояния равны -INF.",
      ),
      item(
        "subset sum bool",
        `vector<char> can(S + 1, false);
can[0] = true;
for (int x : a) {
  for (int sum = S; sum >= x; --sum) {
    can[sum] |= can[sum - x];
  }
}`,
        "Можно ли выбрать подмножество с суммой S.",
      ),
      item(
        "subset sum bitset",
        `bitset<MAX_SUM + 1> can;
can[0] = 1;
for (int x : a) {
  can |= can << x;
}`,
        "Быстрый subset sum через bitset.",
      ),
      item(
        "partition equal subset",
        `int total = accumulate(a.begin(), a.end(), 0);
if (total % 2 != 0) return false;
int target = total / 2;
vector<char> can(target + 1, false);
can[0] = true;
for (int x : a) {
  for (int sum = target; sum >= x; --sum) can[sum] |= can[sum - x];
}
return can[target];`,
        "Можно ли разбить массив на две части с равной суммой.",
      ),
      item(
        "count subset sum",
        `vector<long long> dp(S + 1, 0);
dp[0] = 1;
for (int x : a) {
  for (int sum = S; sum >= x; --sum) {
    dp[sum] = (dp[sum] + dp[sum - x]) % MOD;
  }
}`,
        "Количество подмножеств с нужной суммой.",
      ),
      item(
        "target sum offset",
        `int offset = total;
vector<long long> dp(2 * total + 1, 0);
dp[offset] = 1;
for (int x : a) {
  vector<long long> next(2 * total + 1, 0);
  for (int sum = -total; sum <= total; ++sum) {
    if (dp[sum + offset] == 0) continue;
    next[sum + x + offset] += dp[sum + offset];
    next[sum - x + offset] += dp[sum + offset];
  }
  dp = next;
}`,
        "Target Sum: для каждого числа выбираем плюс или минус.",
      ),
      item(
        "lis n squared",
        `vector<int> dp(n, 1);
for (int i = 0; i < n; ++i) {
  for (int j = 0; j < i; ++j) {
    if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);
  }
}
int answer = *max_element(dp.begin(), dp.end());`,
        "LIS за O(n^2): проще всего понять и восстановить.",
      ),
      item(
        "lis n log n",
        `vector<int> tail;
for (int x : a) {
  auto it = lower_bound(tail.begin(), tail.end(), x);
  if (it == tail.end()) tail.push_back(x);
  else *it = x;
}
int answer = tail.size();`,
        "Длина LIS за O(n log n) через минимальные хвосты.",
      ),
      item(
        "lis restore parent",
        `vector<int> dp(n, 1), parent(n, -1);
int best = 0;
for (int i = 0; i < n; ++i) {
  for (int j = 0; j < i; ++j) {
    if (a[j] < a[i] && dp[j] + 1 > dp[i]) {
      dp[i] = dp[j] + 1;
      parent[i] = j;
    }
  }
  if (dp[i] > dp[best]) best = i;
}`,
        "Восстановление LIS через parent в O(n^2).",
      ),
      item(
        "lcs length",
        `vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
for (int i = 1; i <= n; ++i) {
  for (int j = 1; j <= m; ++j) {
    if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
    else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
  }
}`,
        "Длина наибольшей общей подпоследовательности двух строк.",
      ),
      item(
        "lcs restore",
        `string answer;
int i = n, j = m;
while (i > 0 && j > 0) {
  if (a[i - 1] == b[j - 1]) {
    answer.push_back(a[i - 1]);
    --i; --j;
  } else if (dp[i - 1][j] >= dp[i][j - 1]) --i;
  else --j;
}
reverse(answer.begin(), answer.end());`,
        "Восстановление самой LCS по готовой таблице dp.",
      ),
      item(
        "longest common substring",
        `vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
int best = 0;
for (int i = 1; i <= n; ++i) {
  for (int j = 1; j <= m; ++j) {
    if (a[i - 1] == b[j - 1]) {
      dp[i][j] = dp[i - 1][j - 1] + 1;
      best = max(best, dp[i][j]);
    }
  }
}`,
        "Наибольшая общая подстрока: при несовпадении значение сбрасывается.",
      ),
      item(
        "edit distance",
        `vector<vector<int>> dp(n + 1, vector<int>(m + 1));
for (int i = 0; i <= n; ++i) dp[i][0] = i;
for (int j = 0; j <= m; ++j) dp[0][j] = j;
for (int i = 1; i <= n; ++i) {
  for (int j = 1; j <= m; ++j) {
    dp[i][j] = min({dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] != b[j - 1])});
  }
}`,
        "Расстояние Левенштейна: удалить, вставить или заменить символ.",
      ),
      item(
        "word break",
        `vector<char> dp(n + 1, false);
dp[0] = true;
for (int i = 0; i < n; ++i) {
  if (!dp[i]) continue;
  for (const string& word : dict) {
    if (s.compare(i, word.size(), word) == 0) {
      dp[i + word.size()] = true;
    }
  }
}`,
        "Можно ли разбить строку на слова из словаря.",
      ),
      item(
        "decode ways",
        `vector<long long> dp(n + 1, 0);
dp[0] = 1;
for (int i = 1; i <= n; ++i) {
  if (s[i - 1] != '0') dp[i] += dp[i - 1];
  if (i >= 2) {
    int value = (s[i - 2] - '0') * 10 + (s[i - 1] - '0');
    if (10 <= value && value <= 26) dp[i] += dp[i - 2];
  }
}`,
        "Количество расшифровок строки цифр в буквы.",
      ),
      item(
        "longest palindromic subsequence",
        `vector<vector<int>> dp(n, vector<int>(n, 0));
for (int len = 1; len <= n; ++len) {
  for (int l = 0; l + len <= n; ++l) {
    int r = l + len - 1;
    if (l == r) dp[l][r] = 1;
    else if (s[l] == s[r]) dp[l][r] = dp[l + 1][r - 1] + 2;
    else dp[l][r] = max(dp[l + 1][r], dp[l][r - 1]);
  }
}`,
        "Самая длинная палиндромная подпоследовательность.",
      ),
      item(
        "palindromic substring table",
        `vector<vector<char>> is_pal(n, vector<char>(n, false));
for (int len = 1; len <= n; ++len) {
  for (int l = 0; l + len <= n; ++l) {
    int r = l + len - 1;
    is_pal[l][r] = s[l] == s[r] && (len <= 2 || is_pal[l + 1][r - 1]);
  }
}`,
        "Таблица, является ли каждая подстрока палиндромом.",
      ),
      item(
        "min palindrome cuts",
        `vector<int> dp(n + 1, INF);
dp[0] = 0;
for (int r = 0; r < n; ++r) {
  for (int l = 0; l <= r; ++l) {
    if (is_pal[l][r]) dp[r + 1] = min(dp[r + 1], dp[l] + 1);
  }
}`,
        "Минимальное число палиндромных частей после готовой таблицы is_pal.",
      ),
      item(
        "rod cutting",
        `vector<int> dp(n + 1, 0);
for (int len = 1; len <= n; ++len) {
  for (int cut = 1; cut <= len; ++cut) {
    dp[len] = max(dp[len], price[cut] + dp[len - cut]);
  }
}`,
        "Разрезание стержня: полный рюкзак по длине.",
      ),
      item(
        "integer break",
        `vector<int> dp(n + 1, 0);
dp[1] = 1;
for (int sum = 2; sum <= n; ++sum) {
  for (int first = 1; first < sum; ++first) {
    dp[sum] = max(dp[sum], max(first, dp[first]) * max(sum - first, dp[sum - first]));
  }
}`,
        "Разбить число на слагаемые с максимальным произведением.",
      ),
      item(
        "tiling two by n",
        `vector<long long> dp(n + 1, 0);
dp[0] = 1;
dp[1] = 1;
for (int i = 2; i <= n; ++i) {
  dp[i] = (dp[i - 1] + dp[i - 2]) % MOD;
}`,
        "Замостить 2 x n доминошками: тот же Fibonacci.",
      ),
      item(
        "dice sum ways",
        `vector<long long> dp(S + 1, 0);
dp[0] = 1;
for (int roll = 0; roll < n; ++roll) {
  vector<long long> next(S + 1, 0);
  for (int sum = 0; sum <= S; ++sum) {
    for (int face = 1; face <= 6 && sum + face <= S; ++face) {
      next[sum + face] = (next[sum + face] + dp[sum]) % MOD;
    }
  }
  dp = next;
}`,
        "Количество способов получить сумму S на n кубиках.",
      ),
      item(
        "paint house three colors",
        `vector<array<long long, 3>> dp(n);
dp[0] = cost[0];
for (int i = 1; i < n; ++i) {
  dp[i][0] = cost[i][0] + min(dp[i - 1][1], dp[i - 1][2]);
  dp[i][1] = cost[i][1] + min(dp[i - 1][0], dp[i - 1][2]);
  dp[i][2] = cost[i][2] + min(dp[i - 1][0], dp[i - 1][1]);
}`,
        "Покраска домов в 3 цвета без равных соседних.",
      ),
      item(
        "delete and earn",
        `map<int, long long> points;
for (int x : a) points[x] += x;
long long take = 0, skip = 0;
int prev = -1;
for (auto [x, value] : points) {
  long long best_skip = max(skip, take);
  long long best_take = (x == prev + 1 ? skip : max(skip, take)) + value;
  skip = best_skip;
  take = best_take;
  prev = x;
}`,
        "Delete and Earn сводится к House Robber по значениям.",
      ),
      item(
        "stock one transaction",
        `int best_buy = a[0];
int answer = 0;
for (int price : a) {
  best_buy = min(best_buy, price);
  answer = max(answer, price - best_buy);
}`,
        "Максимальная прибыль от одной покупки и одной продажи.",
      ),
      item(
        "stock unlimited transactions",
        `long long hold = -a[0], cash = 0;
for (int i = 1; i < n; ++i) {
  long long next_cash = max(cash, hold + a[i]);
  long long next_hold = max(hold, cash - a[i]);
  cash = next_cash;
  hold = next_hold;
}`,
        "Акции с любым числом сделок: состояния держим/не держим.",
      ),
      item(
        "stock with fee",
        `long long hold = -prices[0], cash = 0;
for (int i = 1; i < n; ++i) {
  long long next_cash = max(cash, hold + prices[i] - fee);
  long long next_hold = max(hold, cash - prices[i]);
  cash = next_cash;
  hold = next_hold;
}`,
        "Покупка-продажа с комиссией за сделку.",
      ),
      item(
        "stock cooldown",
        `long long hold = -prices[0], sold = 0, rest = 0;
for (int i = 1; i < n; ++i) {
  long long next_hold = max(hold, rest - prices[i]);
  long long next_sold = hold + prices[i];
  long long next_rest = max(rest, sold);
  hold = next_hold;
  sold = next_sold;
  rest = next_rest;
}`,
        "Акции с cooldown: после продажи один день отдыхаем.",
      ),
      item(
        "dp restore one dimensional",
        `vector<int> parent(n, -1);
vector<long long> dp(n, INF);
dp[start] = 0;
for (auto [from, to, cost] : edges) {
  if (dp[from] + cost < dp[to]) {
    dp[to] = dp[from] + cost;
    parent[to] = from;
  }
}`,
        "Шаблон восстановления ответа через parent для простого DP.",
      ),
      item(
        "restore path from parent",
        `vector<int> path;
for (int v = finish; v != -1; v = parent[v]) {
  path.push_back(v);
}
reverse(path.begin(), path.end());`,
        "Восстановление цепочки состояний после DP.",
      ),
      item(
        "knapsack restore items",
        `int w = W;
vector<int> chosen;
for (int i = n; i > 0; --i) {
  if (take[i][w]) {
    chosen.push_back(i - 1);
    w -= weight[i - 1];
  }
}
reverse(chosen.begin(), chosen.end());`,
        "Как восстановить выбранные предметы в рюкзаке.",
      ),
      item(
        "rolling two rows",
        `vector<long long> prev(m + 1), cur(m + 1);
for (int i = 1; i <= n; ++i) {
  fill(cur.begin(), cur.end(), 0);
  for (int j = 1; j <= m; ++j) {
    cur[j] = calc(prev[j], cur[j - 1], prev[j - 1]);
  }
  swap(prev, cur);
}`,
        "Оптимизация 2D DP, когда нужна только предыдущая строка.",
      ),
      item(
        "dp initialize infinity",
        `const long long INF = 4e18;
vector<long long> dp(n, INF);
dp[start] = 0;
for (int state = 0; state < n; ++state) {
  if (dp[state] == INF) continue;
  relax(state);
}`,
        "Базовая заготовка для минимизационного DP.",
      ),
      item(
        "memo recursion skeleton",
        `vector<int> memo(n, -1);
function<int(int)> solve = [&](int state) -> int {
  if (is_base(state)) return base_value(state);
  int& result = memo[state];
  if (result != -1) return result;
  result = 0;
  for (int next : transitions(state)) {
    result = max(result, solve(next));
  }
  return result;
};`,
        "Универсальный скелет рекурсивного DP с мемоизацией.",
      ),
      item(
        "interval dp min cost",
        `vector<vector<long long>> dp(n, vector<long long>(n, 0));
for (int len = 2; len <= n; ++len) {
  for (int l = 0; l + len <= n; ++l) {
    int r = l + len - 1;
    dp[l][r] = INF;
    for (int mid = l; mid < r; ++mid) {
      dp[l][r] = min(dp[l][r], dp[l][mid] + dp[mid + 1][r] + cost(l, r));
    }
  }
}`,
        "Базовый interval DP: разбиваем отрезок точкой mid.",
      ),
      item(
        "matrix chain multiplication",
        `vector<vector<long long>> dp(n, vector<long long>(n, 0));
for (int len = 2; len <= n; ++len) {
  for (int l = 0; l + len <= n; ++l) {
    int r = l + len - 1;
    dp[l][r] = INF;
    for (int k = l; k < r; ++k) {
      dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + 1LL * p[l] * p[k + 1] * p[r + 1]);
    }
  }
}`,
        "Популярный пример interval DP: порядок умножения матриц.",
      ),
      item(
        "optimal game interval",
        `vector<vector<long long>> dp(n, vector<long long>(n, 0));
for (int i = 0; i < n; ++i) dp[i][i] = a[i];
for (int len = 2; len <= n; ++len) {
  for (int l = 0; l + len <= n; ++l) {
    int r = l + len - 1;
    dp[l][r] = max(a[l] - dp[l + 1][r], a[r] - dp[l][r - 1]);
  }
}`,
        "Игра, где игроки берут слева или справа: dp хранит разницу очков.",
      ),
      item(
        "tree dp independent set",
        `function<void(int, int)> dfs = [&](int v, int p) {
  dp[v][0] = 0;
  dp[v][1] = 1;
  for (int to : g[v]) {
    if (to == p) continue;
    dfs(to, v);
    dp[v][0] += max(dp[to][0], dp[to][1]);
    dp[v][1] += dp[to][0];
  }
};`,
        "Простое DP на дереве: максимальное независимое множество.",
      ),
      item(
        "tree dp subtree sizes",
        `function<void(int, int)> dfs = [&](int v, int p) {
  subtree[v] = 1;
  dp[v] = value[v];
  for (int to : g[v]) {
    if (to == p) continue;
    dfs(to, v);
    subtree[v] += subtree[to];
    dp[v] += dp[to];
  }
};`,
        "База DP на дереве: собираем ответы детей в вершину.",
      ),
    ],
  };
}

function createContainerCommandCategories() {
  const cloneItems = (items) => items.map((item) => ({ ...item }));
  const byTitle = (items, pattern) => items.filter((item) => pattern.test(item.title));
  const exceptTitle = (items, pattern) => items.filter((item) => !pattern.test(item.title));
  const queueStackDequeItems = DRILL_BANKS["queue stack deque"].items;
  const setItems = DRILL_BANKS["set multiset"].items;
  const mapItems = DRILL_BANKS["map unordered_map"].items;
  const bitsetPairTupleItems = DRILL_BANKS["bitset pair tuple"].items;

  DRILL_BANKS["array commands"] = {
    label: "Array",
    items: [
      {
        title: "array init zeros",
        description: "std::array фиксированного размера; {} заполняет нулями.",
        code: "array<int, 5> a{};",
      },
      {
        title: "array fill value",
        description: "fill быстро задает одно значение всем элементам.",
        code: "array<int, 5> a;\na.fill(-1);",
      },
      {
        title: "array sort",
        description: "std::array работает с begin/end как обычный контейнер.",
        code: "sort(a.begin(), a.end());",
      },
      {
        title: "array reverse",
        description: "Разворот фиксированного массива стандартным алгоритмом.",
        code: "reverse(a.begin(), a.end());",
      },
      {
        title: "array front back",
        description: "front/back читают первый и последний элементы.",
        code: "int first = a.front();\nint last = a.back();",
      },
      {
        title: "array size",
        description: "size известен и не меняется во время работы.",
        code: "for (int i = 0; i < (int)a.size(); ++i) {\n  use(a[i]);\n}",
      },
      {
        title: "array structured binding",
        description: "Удобно распаковать маленький array фиксированного размера.",
        code: "auto [x, y, z] = point;",
      },
      {
        title: "array data pointer",
        description: "data возвращает указатель на непрерывный буфер.",
        code: "int* ptr = a.data();",
      },
      {
        title: "array 2d grid",
        description: "Фиксированная таблица без динамического выделения памяти.",
        code: "array<array<int, M>, N> grid{};",
      },
      {
        title: "to array literal",
        description: "C++20: создать std::array из списка значений.",
        code: "auto dirs = to_array<int>({-1, 0, 1, 0});",
      },
    ],
  };

  const genericMapItems = mapItems.filter((item) =>
    /find contains|iterate pairs|erase while iterate|merge counts|min value scan|char frequency|pair key/i.test(item.title),
  );

  DRILL_BANKS["map commands"] = {
    label: "Map",
    items: cloneItems(
      exceptTitle(mapItems, /unordered_map|unordered map|custom hash|two sum|prefix sum count|reserve/i),
    ),
  };

  DRILL_BANKS["unordered map commands"] = {
    label: "Unordered map",
    items: cloneItems([
      ...byTitle(mapItems, /unordered_map|unordered map|custom hash|two sum|prefix sum count|reserve|long long/i),
      ...genericMapItems,
    ]),
  };

  DRILL_BANKS["set commands"] = {
    label: "Set",
    items: cloneItems(exceptTitle(setItems, /unordered_set|multiset|median|selected|rest|top k/i)),
  };

  DRILL_BANKS["unordered set commands"] = {
    label: "Unordered set",
    items: cloneItems(byTitle(setItems, /unordered_set|visited|duplicate check for strings|custom hash/i)),
  };

  DRILL_BANKS["multiset commands"] = {
    label: "Multiset",
    items: cloneItems(byTitle(setItems, /multiset|median|selected|rest|top k|sliding median/i)),
  };

  DRILL_BANKS["queue commands"] = {
    label: "Queue",
    items: cloneItems(byTitle(queueStackDequeItems, /queue|bfs|topological|flood fill/i)),
  };

  DRILL_BANKS["stack commands"] = {
    label: "Stack",
    items: cloneItems(byTitle(queueStackDequeItems, /stack|parentheses|histogram|next greater|previous smaller|undo|path restore/i)),
  };

  DRILL_BANKS["deque commands"] = {
    label: "Deque",
    items: cloneItems(byTitle(queueStackDequeItems, /deque|monotonic|sliding min|sliding max|0-1 bfs/i)),
  };

  DRILL_BANKS["bitset commands"] = {
    label: "Bitset",
    items: cloneItems(byTitle(bitsetPairTupleItems, /bitset/i)),
  };

  DRILL_BANKS["pair commands"] = {
    label: "Pair",
    items: cloneItems(byTitle(bitsetPairTupleItems, /pair|tie assign pair|return pair|coordinate directions/i)),
  };

  DRILL_BANKS["tuple commands"] = {
    label: "Tuple",
    items: cloneItems(byTitle(bitsetPairTupleItems, /tuple|tie ignore|tie compare|state shape/i)),
  };
}

function getTokenBank(mode) {
  if (mode === "mixed") {
    return Object.values(TOKEN_BANKS).flat();
  }

  return TOKEN_BANKS[mode] ?? TOKEN_BANKS.core;
}

function createTokenStream(mode, count) {
  const bank = getTokenBank(mode);
  const tokens = [];

  for (let index = 0; index < count; index += 1) {
    const randomIndex = Math.floor(Math.random() * bank.length);
    tokens.push(bank[randomIndex]);
  }

  return tokens;
}

function isFreePractice() {
  return state.practiceKind === "free";
}

function isUntimedPractice() {
  return state.practiceKind === "free" || state.practiceKind === "template";
}

function appendFreeTokenChunk(count = FREE_TOKEN_CHUNK_COUNT) {
  const nextTokens = createTokenStream(state.mode, count);
  const fragment = document.createDocumentFragment();
  const startIndex = state.tokens.length;

  nextTokens.forEach((token, offset) => {
    const index = startIndex + offset;
    state.tokens.push(token);
    state.typed.push("");
    state.cursorPositions.push(0);
    fragment.append(createWordNode(token, "", index));
  });

  elements.wordRail.append(fragment);
}

function ensureFreeTokenBuffer() {
  if (!isFreePractice()) {
    return;
  }

  if (state.tokens.length - state.currentIndex <= FREE_TOKEN_BUFFER_SIZE) {
    appendFreeTokenChunk();
  }
}

function prepareSession(tokens, options = {}) {
  const { practiceKind = "timed", templateTitle = "" } = options;
  const sessionTokens = tokens.length > 0 ? [...tokens] : ["template"];

  stopTimers();
  state.practiceKind = practiceKind;
  state.templateTitle = templateTitle;
  state.templateTokens = practiceKind === "template" ? [...sessionTokens] : [];
  state.tokens = sessionTokens;
  state.typed = Array.from({ length: state.tokens.length }, () => "");
  state.cursorPositions = Array.from({ length: state.tokens.length }, () => 0);
  state.currentIndex = 0;
  state.startedAt = null;
  state.endedAt = null;
  state.samples = [];
  state.backspaces = 0;
  state.correctedErrors = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.lastMetrics = null;

  elements.resultDialog.close();
  renderWords();
  updateMetrics();
  updateStateBadge(practiceKind === "timed" ? "ready" : practiceKind);
  requestAnimationFrame(syncRailPosition);
  elements.typingPanel.focus();
}

function resetTimedSession() {
  prepareSession(createTokenStream(state.mode, TARGET_TOKEN_COUNT), { practiceKind: "timed" });
}

function resetFreeSession() {
  prepareSession(createTokenStream(state.mode, FREE_TOKEN_INITIAL_COUNT), { practiceKind: "free" });
}

function resetSelectedTypingSession() {
  if (state.durationPreset === "free") {
    resetFreeSession();
    return;
  }

  resetTimedSession();
}

function resetSession() {
  if (state.practiceKind === "template" && state.templateTokens.length > 0) {
    prepareSession(state.templateTokens, {
      practiceKind: "template",
      templateTitle: state.templateTitle,
    });
    return;
  }

  if (isFreePractice()) {
    resetFreeSession();
    return;
  }

  resetSelectedTypingSession();
}

function startSession() {
  if (state.startedAt) {
    return;
  }

  state.startedAt = performance.now();
  state.timerId = window.setInterval(tick, 100);
  state.sampleTimerId = window.setInterval(captureSample, SAMPLE_INTERVAL_MS);
  updateStateBadge(state.practiceKind === "timed" ? "running" : state.practiceKind);
}

function stopTimers() {
  window.clearInterval(state.timerId);
  window.clearInterval(state.sampleTimerId);
  state.timerId = null;
  state.sampleTimerId = null;
}

function tick() {
  updateMetrics();

  if (!isUntimedPractice() && getRemainingSeconds() <= 0) {
    finishSession();
  }
}

function finishSession() {
  if (state.endedAt) {
    return;
  }

  state.endedAt = performance.now();
  stopTimers();
  updateStateBadge("done");
  const metrics = updateMetrics(true);
  saveHistory(metrics);
  renderHistory();
  renderResult(metrics);
}

function getElapsedSeconds() {
  if (!state.startedAt) {
    return 0;
  }

  const end = state.endedAt ?? performance.now();
  return Math.max((end - state.startedAt) / 1000, 0);
}

function getRemainingSeconds() {
  return Math.max(state.duration - getElapsedSeconds(), 0);
}

function isSubmitted(index) {
  return index < state.currentIndex;
}

function isWordCorrect(index) {
  return state.typed[index] === state.tokens[index];
}

function classifyChar(expected, typed, charIndex, submitted) {
  const hasTyped = charIndex < typed.length;

  if (hasTyped && charIndex >= expected.length) {
    return "extra";
  }

  if (hasTyped) {
    return typed[charIndex] === expected[charIndex] ? "correct" : "incorrect";
  }

  if (submitted) {
    return "missed";
  }

  return "pending";
}

function renderWords() {
  const fragment = document.createDocumentFragment();

  state.tokens.forEach((token, index) => {
    fragment.append(createWordNode(token, state.typed[index], index));
  });

  elements.wordRail.replaceChildren(fragment);
}

function updateWord(index) {
  const oldNode = elements.wordRail.children[index];
  if (!oldNode) {
    return;
  }

  oldNode.replaceWith(createWordNode(state.tokens[index], state.typed[index], index));
}

function createWordNode(expected, typed, index) {
  const word = document.createElement("span");
  word.className = "word";
  const isActive = index === state.currentIndex;
  const cursorPosition = isActive ? getCurrentCursor() : -1;

  if (isActive) {
    word.classList.add("active");
  }

  if (isSubmitted(index)) {
    word.classList.add("submitted");

    if (!isWordCorrect(index)) {
      word.classList.add("incorrect-word");
    }
  }

  const maxLength = Math.max(expected.length, typed.length);

  for (let charIndex = 0; charIndex < maxLength; charIndex += 1) {
    if (isActive && charIndex === cursorPosition) {
      word.append(createCaret());
    }

    const char = document.createElement("span");
    const charClass = classifyChar(expected, typed, charIndex, isSubmitted(index));
    char.className = `char ${charClass}`;
    char.textContent = charIndex < typed.length ? typed[charIndex] : expected[charIndex];
    word.append(char);
  }

  if (isActive && cursorPosition >= maxLength) {
    word.append(createCaret());
  }

  return word;
}

function createCaret() {
  const caret = document.createElement("span");
  caret.className = "caret";
  caret.setAttribute("aria-hidden", "true");
  return caret;
}

function getCurrentCursor() {
  const index = state.currentIndex;
  const current = state.typed[index] ?? "";
  return clamp(state.cursorPositions[index] ?? current.length, 0, current.length);
}

function setCurrentCursor(position) {
  const index = state.currentIndex;
  const current = state.typed[index] ?? "";
  state.cursorPositions[index] = clamp(position, 0, current.length);
}

function shouldAutoPairBracket(character, expected, cursorPosition) {
  const closing = BRACKET_PAIRS[character];

  if (!closing) {
    return false;
  }

  if (character === "{" || character === "[") {
    return true;
  }

  if (expected[cursorPosition] !== character) {
    return false;
  }

  const closingIndex = expected.indexOf(closing, cursorPosition + 1);

  if (closingIndex === -1) {
    return false;
  }

  if (character !== "<") {
    return true;
  }

  const blockedByOperator = expected[cursorPosition + 1] === "=" || expected[cursorPosition + 1] === " ";
  return !blockedByOperator;
}

function insertTextAtCurrentCursor(text, cursorShift = text.length) {
  const index = state.currentIndex;
  const current = state.typed[index] ?? "";
  const cursor = getCurrentCursor();

  state.typed[index] = `${current.slice(0, cursor)}${text}${current.slice(cursor)}`;
  state.cursorPositions[index] = cursor + cursorShift;
  updateWord(index);
  updateMetrics();
  requestAnimationFrame(syncRailPosition);
}

function moveCurrentCursor(delta) {
  const index = state.currentIndex;
  setCurrentCursor(getCurrentCursor() + delta);
  updateWord(index);
  requestAnimationFrame(syncRailPosition);
}

function syncRailPosition() {
  const activeWord = elements.wordRail.children[state.currentIndex];

  if (!activeWord) {
    return;
  }

  const viewportWidth = elements.textViewport.clientWidth;
  const targetLeft = viewportWidth * 0.16;
  const nextOffset = Math.max(activeWord.offsetLeft - targetLeft, 0);
  elements.wordRail.style.transform = `translateX(${-nextOffset}px)`;
}

function handleKeydown(event) {
  if (state.endedAt) {
    if (event.key === "Enter" || event.key === "Tab") {
      event.preventDefault();
      resetSession();
    }

    return;
  }

  if (event.ctrlKey || event.altKey || event.metaKey) {
    return;
  }

  if (event.key === "Tab") {
    event.preventDefault();
    resetSession();
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    resetSession();
    return;
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveCurrentCursor(-1);
    return;
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    moveCurrentCursor(1);
    return;
  }

  if (event.key === "Home") {
    event.preventDefault();
    setCurrentCursor(0);
    updateWord(state.currentIndex);
    return;
  }

  if (event.key === "End") {
    event.preventDefault();
    setCurrentCursor((state.typed[state.currentIndex] ?? "").length);
    updateWord(state.currentIndex);
    return;
  }

  if (event.key === "Backspace") {
    event.preventDefault();
    startSession();
    removeCharacter();
    return;
  }

  if (event.key === " ") {
    event.preventDefault();
    startSession();
    submitWord();
    return;
  }

  if (event.key.length === 1) {
    event.preventDefault();
    startSession();
    appendCharacter(event.key);
  }
}

function appendCharacter(character) {
  insertTextAtCurrentCursor(character);
}

function removeCharacter() {
  const index = state.currentIndex;
  const current = state.typed[index];
  const cursor = getCurrentCursor();

  if (cursor > 0) {
    const removedIndex = cursor - 1;
    const removedChar = current[removedIndex];
    const expectedChar = state.tokens[index][removedIndex];

    if (removedIndex >= state.tokens[index].length || removedChar !== expectedChar) {
      state.correctedErrors += 1;
    }

    state.typed[index] = `${current.slice(0, cursor - 1)}${current.slice(cursor)}`;
    state.cursorPositions[index] = cursor - 1;
    state.backspaces += 1;
    updateWord(index);
    updateMetrics();
    requestAnimationFrame(syncRailPosition);
    return;
  }

  if (index > 0) {
    const previousIndex = index - 1;
    state.currentIndex = previousIndex;
    state.cursorPositions[previousIndex] = state.typed[previousIndex].length;
    state.streak = recomputeCurrentStreak(previousIndex);
    state.backspaces += 1;
    updateWord(previousIndex);
    updateWord(index);
    updateMetrics();
    requestAnimationFrame(syncRailPosition);
  }
}

function submitWord() {
  const index = state.currentIndex;

  if (!state.tokens[index]) {
    if (isFreePractice()) {
      appendFreeTokenChunk();
      updateMetrics();
      requestAnimationFrame(syncRailPosition);
      return;
    }

    finishSession();
    return;
  }

  if (state.typed[index].length === 0) {
    return;
  }

  if (isWordCorrect(index)) {
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
  } else {
    state.streak = 0;
  }

  state.currentIndex = index + 1;
  updateWord(index);
  ensureFreeTokenBuffer();

  if (state.currentIndex >= state.tokens.length) {
    finishSession();
    return;
  }

  state.cursorPositions[state.currentIndex] = 0;
  updateWord(state.currentIndex);
  updateMetrics();
  requestAnimationFrame(syncRailPosition);
}

function recomputeCurrentStreak(upToIndex) {
  let streak = 0;

  for (let index = 0; index <= upToIndex; index += 1) {
    if (state.typed[index] === state.tokens[index]) {
      streak += 1;
    } else {
      streak = 0;
    }
  }

  return streak;
}

function calculateMetrics(includeCurrentMisses = false) {
  const elapsedSeconds = Math.max(getElapsedSeconds(), 0.001);
  const submittedCount = Math.min(state.currentIndex, state.tokens.length);
  const lastVisibleIndex = Math.min(state.currentIndex, state.tokens.length - 1);
  const counts = {
    correct: 0,
    incorrect: 0,
    extra: 0,
    missed: 0,
    typed: submittedCount,
    wpmUnits: 0,
  };
  const problemTokens = new Map();

  for (let index = 0; index <= lastVisibleIndex; index += 1) {
    const expected = state.tokens[index];
    const typed = state.typed[index] ?? "";
    const submitted = isSubmitted(index);
    const shouldCountMissed = submitted || (includeCurrentMisses && index === state.currentIndex);
    let hasError = false;

    counts.typed += typed.length;

    for (let charIndex = 0; charIndex < typed.length; charIndex += 1) {
      if (charIndex >= expected.length) {
        counts.extra += 1;
        hasError = true;
      } else if (typed[charIndex] === expected[charIndex]) {
        counts.correct += 1;
      } else {
        counts.incorrect += 1;
        hasError = true;
      }
    }

    if (shouldCountMissed && typed.length < expected.length) {
      counts.missed += expected.length - typed.length;
      hasError = true;
    }

    if (typed === expected) {
      counts.wpmUnits += expected.length;

      if (submitted) {
        counts.wpmUnits += 1;
      }
    }

    if ((submitted || includeCurrentMisses) && hasError) {
      problemTokens.set(expected, (problemTokens.get(expected) ?? 0) + 1);
    }
  }

  const totalEvaluated = counts.correct + counts.incorrect + counts.extra + counts.missed;
  const mistakes = counts.incorrect + counts.extra + counts.missed;
  const minutes = elapsedSeconds / 60;
  const rawWpm = counts.typed / 5 / minutes;
  const wpm = counts.wpmUnits / 5 / minutes;
  const cpm = counts.typed / minutes;
  const accuracy = totalEvaluated === 0 ? 100 : (counts.correct / totalEvaluated) * 100;
  const progress = isFreePractice()
    ? state.currentIndex % 100
    : Math.min((state.currentIndex / state.tokens.length) * 100, 100);
  const targetChars = getTargetCharacterCount();

  return {
    accuracy,
    cpm,
    counts,
    correctedErrors: state.correctedErrors,
    duration: isUntimedPractice() ? Math.round(elapsedSeconds) : state.duration,
    elapsedSeconds,
    mistakes,
    mode: state.practiceKind === "template" ? "template" : isFreePractice() ? `free ${state.mode}` : state.mode,
    problemTokens: [...problemTokens.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 12),
    progress,
    rawWpm,
    remainingSeconds: getRemainingSeconds(),
    streak: state.streak,
    bestStreak: state.bestStreak,
    submittedCount,
    targetChars,
    consistency: calculateConsistency(),
    wpm,
  };
}

function getTargetCharacterCount() {
  if (state.tokens.length === 0) {
    return 0;
  }

  const tokenChars = state.tokens.reduce((sum, token) => sum + token.length, 0);
  const spacesBetweenTokens = state.tokens.length - 1;
  return tokenChars + spacesBetweenTokens;
}

function calculateConsistency() {
  if (state.samples.length < 3) {
    return 100;
  }

  const values = state.samples.map((sample) => sample.rawWpm).filter((value) => value > 0);

  if (values.length < 3) {
    return 100;
  }

  const average = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance =
    values.reduce((sum, value) => sum + (value - average) ** 2, 0) / values.length;
  const deviation = Math.sqrt(variance);
  return clamp(100 - (deviation / average) * 100, 0, 100);
}

function captureSample() {
  const metrics = calculateMetrics();
  state.samples.push({
    second: Math.round(metrics.elapsedSeconds),
    rawWpm: metrics.rawWpm,
    wpm: metrics.wpm,
  });
}

function updateMetrics(final = false) {
  const metrics = calculateMetrics(final);
  state.lastMetrics = metrics;

  elements.metrics.wpm.textContent = formatNumber(metrics.wpm);
  elements.metrics.raw.textContent = formatNumber(metrics.rawWpm);
  elements.metrics.charCount.textContent = isFreePractice()
    ? `${metrics.counts.typed}/∞`
    : `${metrics.counts.typed}/${metrics.targetChars}`;
  elements.metrics.accuracy.textContent = `${formatNumber(metrics.accuracy)}%`;
  elements.metrics.time.textContent =
    isUntimedPractice()
      ? `${Math.floor(metrics.elapsedSeconds)}`
      : `${Math.ceil(metrics.remainingSeconds)}`;
  elements.metrics.errors.textContent = `${metrics.mistakes}`;
  elements.metrics.consistency.textContent = `${formatNumber(metrics.consistency)}%`;
  elements.metrics.correctChars.textContent = `${metrics.counts.correct}`;
  elements.metrics.incorrectChars.textContent = `${metrics.counts.incorrect}`;
  elements.metrics.extraChars.textContent = `${metrics.counts.extra}`;
  elements.metrics.missedChars.textContent = `${metrics.counts.missed}`;
  elements.metrics.cpm.textContent = formatNumber(metrics.cpm);
  elements.metrics.typedChars.textContent = `${metrics.counts.typed}`;
  elements.metrics.backspace.textContent = `${state.backspaces}`;
  elements.metrics.streak.textContent = `${metrics.bestStreak}`;
  elements.progressValue.textContent = isFreePractice()
    ? `${metrics.submittedCount} words`
    : `${formatNumber(metrics.progress)}%`;
  elements.progressFill.style.width = `${metrics.progress}%`;

  return metrics;
}

function updateStateBadge(status) {
  elements.stateBadge.className = `state-badge ${status}`;
  elements.stateBadge.textContent = status;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return "0";
  }

  return `${Math.round(value)}`;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function saveHistory(metrics) {
  const history = loadHistory();
  const entry = {
    accuracy: Math.round(metrics.accuracy),
    date: new Date().toISOString(),
    duration: metrics.duration,
    mode: metrics.mode,
    rawWpm: Math.round(metrics.rawWpm),
    wpm: Math.round(metrics.wpm),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...history].slice(0, HISTORY_LIMIT)));
}

function renderHistory() {
  const history = loadHistory();

  if (history.length === 0) {
    elements.historyList.innerHTML = '<p class="muted-text">Нет результатов</p>';
    return;
  }

  const fragment = document.createDocumentFragment();

  history.forEach((item) => {
    const row = document.createElement("div");
    row.className = "history-item";
    const date = new Intl.DateTimeFormat("ru-RU", {
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      month: "2-digit",
    }).format(new Date(item.date));

    row.innerHTML = `
      <strong>${item.wpm} wpm</strong>
      <span>${item.accuracy}%</span>
      <span>${item.mode} · ${item.duration}s · ${date}</span>
    `;
    fragment.append(row);
  });

  elements.historyList.replaceChildren(fragment);
}

function renderResult(metrics) {
  elements.result.wpm.textContent = formatNumber(metrics.wpm);
  elements.result.raw.textContent = formatNumber(metrics.rawWpm);
  elements.result.chars.textContent = `${metrics.counts.typed}/${metrics.targetChars}`;
  elements.result.accuracy.textContent = `${formatNumber(metrics.accuracy)}%`;
  elements.result.errors.textContent = `${metrics.mistakes}`;
  renderProblemTokens(metrics.problemTokens);
  drawChart();
  elements.resultDialog.showModal();
}

function renderProblemTokens(problemTokens) {
  if (problemTokens.length === 0) {
    elements.problemList.innerHTML = '<span class="problem-token">clean run</span>';
    return;
  }

  const fragment = document.createDocumentFragment();

  problemTokens.forEach(([token, count]) => {
    const item = document.createElement("span");
    item.className = "problem-token";
    item.textContent = count > 1 ? `${token} ×${count}` : token;
    fragment.append(item);
  });

  elements.problemList.replaceChildren(fragment);
}

function loadFavoriteKeys() {
  try {
    const parsed = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavoriteKeys() {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(drillState.favorites));
}

function getDrillSectionConfig(section = drillState.section) {
  return DRILL_SECTION_CONFIGS[section] ?? DRILL_SECTION_CONFIGS.templates;
}

function getDrillCategoryGroups(section = drillState.section) {
  return getDrillSectionConfig(section).groups;
}

function isCodebattleCategory(category) {
  return category.startsWith("codebattle ");
}

function getVisibleDrillCategoryKeys({ includeFavorites = false, section = drillState.section } = {}) {
  return getDrillCategoryGroups(section)
    .flatMap((group) => group.keys)
    .filter((key) => includeFavorites || key !== "favorites")
    .filter((key) => DRILL_BANKS[key]);
}

function getAllDrillCategoryKeys({ includeFavorites = false } = {}) {
  return [...new Set(Object.keys(DRILL_SECTION_CONFIGS).flatMap((section) => getVisibleDrillCategoryKeys({ includeFavorites, section })))];
}

function getDrillTemplateKey(category, item) {
  return `${category}::${item.title}::${item.code}`;
}

function getAllDrillEntries({ includeFavorites = false, section = drillState.section } = {}) {
  const categories = section === "all" ? getAllDrillCategoryKeys({ includeFavorites }) : getVisibleDrillCategoryKeys({ includeFavorites, section });

  return categories
    .filter((category) => includeFavorites || category !== "favorites")
    .flatMap((category) => {
      const bank = DRILL_BANKS[category];
      return bank.items.map((item, index) => ({
        category,
        categoryLabel: bank.label,
        favoriteKey: getDrillTemplateKey(category, item),
        index,
        item,
      }));
    });
}

function syncFavoritesBank() {
  const favoriteSet = new Set(drillState.favorites);
  DRILL_BANKS.favorites.items = getAllDrillEntries({ section: "all" })
    .filter((entry) => favoriteSet.has(entry.favoriteKey))
    .filter((entry) => (drillState.section === "tasks" ? isCodebattleCategory(entry.category) : !isCodebattleCategory(entry.category)))
    .map((entry) => ({
      ...entry.item,
      favoriteKey: entry.favoriteKey,
      sourceCategory: entry.category,
      sourceIndex: entry.index,
      sourceLabel: entry.categoryLabel,
    }));
}

function getCurrentFavoriteKey() {
  const item = getCurrentDrillItem();

  if (!item.code) {
    return "";
  }

  if (item.favoriteKey) {
    return item.favoriteKey;
  }

  return getDrillTemplateKey(drillState.category, item);
}

function isCurrentFavorite() {
  const key = getCurrentFavoriteKey();
  return key.length > 0 && drillState.favorites.includes(key);
}

function toggleCurrentFavorite() {
  const key = getCurrentFavoriteKey();

  if (!key) {
    return;
  }

  if (drillState.favorites.includes(key)) {
    drillState.favorites = drillState.favorites.filter((favoriteKey) => favoriteKey !== key);
  } else {
    drillState.favorites = [key, ...drillState.favorites];
  }

  saveFavoriteKeys();
  syncFavoritesBank();

  if (drillState.category === "favorites") {
    drillState.indexByCategory.favorites = clamp(
      drillState.indexByCategory.favorites ?? 0,
      0,
      Math.max(DRILL_BANKS.favorites.items.length - 1, 0),
    );
  }

  renderDrillCategoryOptions();
  setupCustomSelect(elements.drillCategorySelect, { wide: true });
  renderDrillTask();
  updateDrillSearchResults();
}

function updateFavoriteButton() {
  const active = isCurrentFavorite();
  const disabled = !getCurrentFavoriteKey();

  elements.drillFavoriteButton.disabled = disabled;
  elements.drillFavoriteButton.classList.toggle("active", active);
  elements.drillFavoriteButton.querySelector("span").textContent = active ? "★" : "☆";
  elements.drillFavoriteButton.title = active ? "Убрать из избранного" : "Добавить в избранное";
}

function toggleHintHidden() {
  drillState.hintHidden = !drillState.hintHidden;
  renderDrillTask();
}

function updateHintButton() {
  const disabled = !getCurrentDrillItem().code;

  elements.drillHintButton.disabled = disabled;
  elements.drillHintButton.classList.toggle("active", drillState.hintHidden);
  elements.drillHintButton.querySelector("span").textContent = drillState.hintHidden ? "show hint" : "hide hint";
  elements.drillHintButton.title = drillState.hintHidden ? "Показать подсказку" : "Скрыть подсказку";
}

function normalizeSearchText(value) {
  return value
    .toLowerCase()
    .replace(/std::/g, "std ")
    .replace(/[_:;,.<>{}()[\]=+\-*/&|!^~?#"'`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getSearchHaystack(entry) {
  return normalizeSearchText(
    [
      entry.categoryLabel,
      entry.item.title,
      entry.item.description,
      getDrillDescription(entry.item),
      entry.item.code,
    ]
      .filter(Boolean)
      .join(" "),
  );
}

function getCodePreview(code) {
  return code
    .replace(/^\/\*[\s\S]*?\*\/\s*/, "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 130);
}

function truncateText(value, limit = 150) {
  const normalized = `${value ?? ""}`.replace(/\s+/g, " ").trim();
  return normalized.length > limit ? `${normalized.slice(0, limit - 1).trim()}...` : normalized;
}

function getCatalogSummary(item) {
  if (drillState.section === "tasks") {
    return truncateText(getTaskConditionText(item), 170);
  }

  return truncateText(getDrillDescription(item), 145);
}

function getCatalogPreviewCode(item) {
  if (drillState.section === "tasks") {
    return truncateText(getTaskSolutionFunctionCode(item), 96);
  }

  return truncateText(item.code, 96);
}

function createDrillCatalogItem(item, index, activeIndex) {
  const button = document.createElement("button");
  button.className = `drill-catalog-item${index === activeIndex ? " active" : ""}`;
  button.type = "button";
  button.dataset.index = `${index}`;
  button.dataset.cursorMode = "button";

  const head = document.createElement("span");
  head.className = "drill-catalog-item-head";

  const number = document.createElement("span");
  number.className = "drill-catalog-index";
  number.textContent = `${index + 1}`.padStart(3, "0");

  const name = document.createElement("span");
  name.className = "drill-catalog-name";
  name.textContent = item.title;
  head.append(number, name);

  const summary = document.createElement("span");
  summary.className = "drill-catalog-summary";
  summary.textContent = getCatalogSummary(item);

  const code = document.createElement("code");
  code.className = "drill-catalog-code";
  code.textContent = getCatalogPreviewCode(item);

  button.append(head, summary, code);
  button.addEventListener("click", () => {
    drillState.indexByCategory[drillState.category] = index;
    renderDrillTask();
    elements.drillInput.focus({ preventScroll: true });
  });

  return button;
}

function renderDrillCatalog() {
  const items = getCurrentDrillItems();
  const activeIndex = getCurrentDrillIndex();
  const bank = DRILL_BANKS[drillState.category];
  const sectionLabel = drillState.section === "tasks" ? "task list" : "template list";
  const countLabel = drillState.section === "tasks" ? "задач" : "шаблонов";

  elements.drillCatalogLabel.textContent = sectionLabel;
  elements.drillCatalogTitle.textContent = bank?.label ?? "Все элементы";
  elements.drillCatalogCount.textContent = `${items.length} ${countLabel}`;

  const fragment = document.createDocumentFragment();
  items.forEach((item, index) => {
    fragment.append(createDrillCatalogItem(item, index, activeIndex));
  });
  elements.drillCatalogList.replaceChildren(fragment);

  const activeItem = elements.drillCatalogList.querySelector(".drill-catalog-item.active");
  activeItem?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function updateDrillCatalogActiveItem() {
  const activeIndex = getCurrentDrillIndex();

  elements.drillCatalogList.querySelectorAll(".drill-catalog-item").forEach((item) => {
    const active = Number(item.dataset.index) === activeIndex;
    item.classList.toggle("active", active);
  });

  elements.drillCatalogList
    .querySelector(".drill-catalog-item.active")
    ?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function selectDrillEntry(category, index) {
  drillState.category = category;
  drillState.indexByCategory[category] = index;
  elements.drillCategorySelect.value = category;
  elements.drillCategorySelect.dispatchEvent(new Event("change", { bubbles: true }));
  closeAllCustomSelects();
}

function renderSearchResult(entry) {
  const button = document.createElement("button");
  button.className = "drill-search-result";
  button.type = "button";

  const head = document.createElement("span");
  head.className = "drill-search-result-head";

  const title = document.createElement("strong");
  title.textContent = entry.item.title;

  const meta = document.createElement("span");
  meta.textContent = entry.categoryLabel;

  const favorite = document.createElement("span");
  favorite.className = "drill-search-favorite";
  favorite.textContent = drillState.favorites.includes(entry.favoriteKey) ? "\u2605" : "\u2606";
  favorite.setAttribute("aria-hidden", "true");

  head.append(title, meta, favorite);

  const description = document.createElement("span");
  description.className = "drill-search-description";
  description.textContent = entry.item.description || getDrillDescription(entry.item);

  const preview = document.createElement("code");
  preview.textContent = getCodePreview(entry.item.code);

  button.append(head, description, preview);
  button.addEventListener("click", () => {
    selectDrillEntry(entry.category, entry.index);
    elements.drillSearchInput.value = "";
    updateDrillSearchResults();
    elements.drillInput.focus();
  });

  return button;
}

function updateDrillSearchResults() {
  const normalizedQuery = normalizeSearchText(elements.drillSearchInput.value);
  const tokens = normalizedQuery.split(" ").filter(Boolean);

  if (tokens.length === 0) {
    drillState.searchResults = [];
    elements.drillSearchResults.hidden = true;
    elements.drillSearchResults.replaceChildren();
    return;
  }

  drillState.searchResults = getAllDrillEntries()
    .filter((entry) => {
      const haystack = getSearchHaystack(entry);
      return tokens.every((token) => haystack.includes(token));
    })
    .slice(0, 50);

  const fragment = document.createDocumentFragment();

  if (drillState.searchResults.length === 0) {
    const empty = document.createElement("div");
    empty.className = "drill-search-empty";
    empty.textContent = drillState.section === "tasks" ? "No tasks found" : "No templates found";
    fragment.append(empty);
  } else {
    drillState.searchResults.forEach((entry) => {
      fragment.append(renderSearchResult(entry));
    });
  }

  elements.drillSearchResults.replaceChildren(fragment);
  elements.drillSearchResults.hidden = false;
}

function getCurrentQuizItems() {
  return QUIZ_BANKS[quizState.category]?.items ?? [];
}

function getCurrentQuizIndex() {
  const items = getCurrentQuizItems();
  const savedIndex = quizState.indexByCategory[quizState.category] ?? 0;
  return clamp(savedIndex, 0, Math.max(items.length - 1, 0));
}

function getCurrentQuizItem() {
  const items = getCurrentQuizItems();
  return items[getCurrentQuizIndex()] ?? null;
}

function getQuizAnswerKey(category = quizState.category, index = getCurrentQuizIndex()) {
  return `${category}::${index}`;
}

function getQuizAnswer(category = quizState.category, index = getCurrentQuizIndex()) {
  return quizState.answers[getQuizAnswerKey(category, index)] ?? "";
}

function getQuizAnswerStats() {
  const entries = Object.entries(quizState.answers).filter(([key]) => {
    const [category, indexText] = key.split("::");
    const item = QUIZ_BANKS[category]?.items[Number(indexText)];
    return Boolean(item);
  });
  const total = entries.length;
  const correct = entries.filter(([key, answer]) => {
    const [category, indexText] = key.split("::");
    const item = QUIZ_BANKS[category]?.items[Number(indexText)];
    return item?.answer === answer;
  }).length;

  return {
    total,
    correct,
    accuracy: total === 0 ? 100 : Math.round((correct / total) * 100),
  };
}

function renderQuizCategoryOptions() {
  const fragment = document.createDocumentFragment();

  QUIZ_CATEGORY_GROUPS.forEach((group) => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group.label;

    group.keys.forEach((key) => {
      const bank = QUIZ_BANKS[key];

      if (!bank) {
        return;
      }

      const option = document.createElement("option");
      option.value = key;
      option.textContent = bank.label;
      option.dataset.hint = `${bank.items.length} вопросов`;
      optgroup.append(option);
    });

    if (optgroup.children.length > 0) {
      fragment.append(optgroup);
    }
  });

  elements.quizCategorySelect.replaceChildren(fragment);
  elements.quizCategorySelect.value = quizState.category;
}

function createQuizCatalogItem(item, index, activeIndex) {
  const selectedAnswer = getQuizAnswer(quizState.category, index);
  const isAnswered = selectedAnswer.length > 0;
  const isCorrect = selectedAnswer === item.answer;
  const button = document.createElement("button");
  button.className = [
    "quiz-catalog-item",
    index === activeIndex ? "active" : "",
    isAnswered ? (isCorrect ? "correct" : "wrong") : "",
  ]
    .filter(Boolean)
    .join(" ");
  button.type = "button";
  button.dataset.index = `${index}`;
  button.dataset.cursorMode = "button";

  const number = document.createElement("span");
  number.className = "quiz-catalog-index";
  number.textContent = `${index + 1}`.padStart(3, "0");

  const text = document.createElement("span");
  text.className = "quiz-catalog-text";

  const title = document.createElement("span");
  title.className = "quiz-catalog-title";
  title.textContent = item.title;

  const prompt = document.createElement("span");
  prompt.className = "quiz-catalog-prompt";
  prompt.textContent = truncateText(item.prompt, 110);

  const status = document.createElement("span");
  status.className = "quiz-catalog-status";
  status.setAttribute("aria-hidden", "true");

  text.append(title, prompt);
  button.append(number, text, status);
  button.addEventListener("click", () => {
    quizState.indexByCategory[quizState.category] = index;
    renderQuiz();
    elements.quizPanel.focus({ preventScroll: true });
  });

  return button;
}

function renderQuizCatalog() {
  const items = getCurrentQuizItems();
  const activeIndex = getCurrentQuizIndex();
  const bank = QUIZ_BANKS[quizState.category];
  const fragment = document.createDocumentFragment();

  elements.quizCatalogTitle.textContent = bank?.label ?? "-";
  elements.quizCatalogCount.textContent = `${items.length} вопросов`;

  items.forEach((item, index) => {
    fragment.append(createQuizCatalogItem(item, index, activeIndex));
  });

  elements.quizCatalogList.replaceChildren(fragment);
  elements.quizCatalogList
    .querySelector(".quiz-catalog-item.active")
    ?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function renderQuizChoices(item) {
  const selectedAnswer = getQuizAnswer();
  const hasAnswer = selectedAnswer.length > 0;
  const fragment = document.createDocumentFragment();

  item.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    const isCorrectChoice = choice === item.answer;
    const isSelected = choice === selectedAnswer;
    button.className = [
      "quiz-choice",
      hasAnswer && isCorrectChoice && isSelected ? "correct" : "",
      hasAnswer && isSelected && !isCorrectChoice ? "wrong" : "",
      hasAnswer && isCorrectChoice && !isSelected ? "missed" : "",
    ]
      .filter(Boolean)
      .join(" ");
    button.type = "button";
    button.dataset.cursorMode = "button";

    const key = document.createElement("span");
    key.className = "quiz-choice-key";
    key.textContent = `${index + 1}`;

    const label = document.createElement("span");
    label.textContent = choice;

    button.append(key, label);
    button.addEventListener("click", () => selectQuizAnswer(choice));
    fragment.append(button);
  });

  elements.quizChoices.replaceChildren(fragment);
}

function renderQuizFeedback(item) {
  const selectedAnswer = getQuizAnswer();
  const hasAnswer = selectedAnswer.length > 0;
  const isCorrect = selectedAnswer === item.answer;

  elements.quizFeedback.hidden = !hasAnswer;
  elements.quizFeedback.classList.toggle("correct", hasAnswer && isCorrect);
  elements.quizFeedback.classList.toggle("wrong", hasAnswer && !isCorrect);

  if (!hasAnswer) {
    elements.quizFeedbackTitle.textContent = "-";
    elements.quizExplanation.textContent = "";
    return;
  }

  elements.quizFeedbackTitle.textContent = isCorrect ? "Верно" : `Неверно. Правильный ответ: ${item.answer}`;
  elements.quizExplanation.textContent = item.explanation;
}

function renderQuizStats() {
  const stats = getQuizAnswerStats();
  elements.quizCorrect.textContent = `${stats.correct}`;
  elements.quizTotal.textContent = `${stats.total}`;
  elements.quizAccuracy.textContent = `${stats.accuracy}%`;
}

function renderQuiz() {
  const items = getCurrentQuizItems();
  const index = getCurrentQuizIndex();
  quizState.indexByCategory[quizState.category] = index;
  const item = getCurrentQuizItem();

  renderQuizCatalog();
  renderQuizStats();

  if (!item) {
    elements.quizTitle.textContent = "-";
    elements.quizCounter.textContent = "0/0";
    elements.quizPrompt.textContent = "В этой категории пока нет вопросов.";
    elements.quizChoices.replaceChildren();
    elements.quizFeedback.hidden = true;
    elements.quizCode.textContent = "";
    return;
  }

  elements.quizTitle.textContent = item.title;
  elements.quizCounter.textContent = `${index + 1}/${items.length}`;
  elements.quizPrompt.textContent = item.prompt;
  renderQuizChoices(item);
  renderQuizFeedback(item);
  renderHighlightedCode(item.code, elements.quizCode);
}

function selectQuizAnswer(answer) {
  const item = getCurrentQuizItem();

  if (!item) {
    return;
  }

  quizState.answers[getQuizAnswerKey()] = answer;
  renderQuiz();
  elements.quizPanel.focus({ preventScroll: true });
}

function moveQuiz(delta) {
  const items = getCurrentQuizItems();

  if (items.length === 0) {
    return;
  }

  const index = getCurrentQuizIndex();
  quizState.indexByCategory[quizState.category] = (index + delta + items.length) % items.length;
  renderQuiz();
  elements.quizPanel.focus({ preventScroll: true });
}

function randomizeQuiz() {
  const items = getCurrentQuizItems();

  if (items.length === 0) {
    return;
  }

  const currentIndex = getCurrentQuizIndex();
  let nextIndex = Math.floor(Math.random() * items.length);

  if (items.length > 1 && nextIndex === currentIndex) {
    nextIndex = (nextIndex + 1) % items.length;
  }

  quizState.indexByCategory[quizState.category] = nextIndex;
  renderQuiz();
  elements.quizPanel.focus({ preventScroll: true });
}

function resetQuizAnswers() {
  quizState.answers = {};
  renderQuiz();
  elements.quizPanel.focus({ preventScroll: true });
}

function handleQuizKeydown(event) {
  if (state.workspace !== "tests" || event.target.closest(".custom-select")) {
    return;
  }

  const item = getCurrentQuizItem();

  if (!item) {
    return;
  }

  if (/^[1-4]$/.test(event.key)) {
    const index = Number(event.key) - 1;

    if (item.choices[index]) {
      event.preventDefault();
      selectQuizAnswer(item.choices[index]);
    }

    return;
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    moveQuiz(1);
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveQuiz(-1);
  }
}

function setupQuiz() {
  renderQuizCategoryOptions();
  renderQuiz();
}

function setupModeSelect() {
  const fragment = document.createDocumentFragment();

  TYPING_MODE_GROUPS.forEach((group) => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group.label;

    group.options.forEach((optionData) => {
      const option = document.createElement("option");
      option.value = optionData.value;
      option.textContent = optionData.label;
      option.dataset.hint = optionData.hint;
      optgroup.append(option);
    });

    fragment.append(optgroup);
  });

  elements.modeSelect.replaceChildren(fragment);
  elements.modeSelect.value = state.mode;
}

function setupDrill() {
  updateDrillPanelCopy();
  renderDrillCategoryOptions();
  renderDrillCatalog();
  renderDrillTask();
}

function renderDrillCategoryOptions() {
  syncFavoritesBank();
  const fragment = document.createDocumentFragment();
  const groups = getDrillCategoryGroups();
  const visibleKeys = getVisibleDrillCategoryKeys({ includeFavorites: true });

  groups.forEach((group) => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group.label;

    group.keys.forEach((key) => {
      const bank = DRILL_BANKS[key];

      if (!bank) {
        return;
      }

      const option = document.createElement("option");
      option.value = key;
      option.textContent = bank.label;
      option.dataset.hint = `${bank.items.length} ${drillState.section === "tasks" ? "задач" : "шаблонов"}`;
      optgroup.append(option);
    });

    if (optgroup.children.length > 0) {
      fragment.append(optgroup);
    }
  });

  if (!visibleKeys.includes(drillState.category)) {
    const fallback = getDrillSectionConfig().fallbackCategory;
    drillState.category = visibleKeys.includes(fallback) ? fallback : (visibleKeys[0] ?? "vector");
  }

  elements.drillCategorySelect.replaceChildren(fragment);
  elements.drillCategorySelect.value = drillState.category;
}

function updateDrillPanelCopy() {
  const config = getDrillSectionConfig();

  elements.drillEyebrow.textContent = config.eyebrow;
  elements.drillPanelTitle.textContent = config.title;
  elements.drillTopicLabel.textContent = config.topicLabel;
  elements.drillCurrentLabel.textContent = config.currentLabel;
  elements.drillInputLabel.textContent = config.inputLabel;
  elements.drillSearchInput.placeholder = config.searchPlaceholder;
}

function setDrillSection(section) {
  if (!DRILL_SECTION_CONFIGS[section]) {
    return;
  }

  drillState.section = section;
  elements.drillPanel.dataset.drillSection = section;
  elements.drillSearchInput.value = "";
  elements.drillSearchResults.hidden = true;
  updateDrillPanelCopy();
  renderDrillCategoryOptions();
  setupCustomSelect(elements.drillCategorySelect, { wide: true });
  renderDrillCatalog();
  renderDrillTask();
}

function setWorkspace(workspace) {
  if (!["typing", "templates", "tasks", "tests"].includes(workspace)) {
    return;
  }

  state.workspace = workspace;
  elements.workspaceSwitch.querySelectorAll("[data-workspace]").forEach((button) => {
    const active = button.dataset.workspace === workspace;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", `${active}`);
  });

  elements.workspacePanels.forEach((panel) => {
    const panelKind = panel.dataset.workspacePanel;
    const visible =
      workspace === "typing"
        ? panelKind === "typing"
        : workspace === "tests"
          ? panelKind === "tests"
          : panelKind === "drill";
    panel.hidden = !visible;
  });

  if (workspace === "tests") {
    renderQuiz();
    window.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(() => elements.quizPanel.focus({ preventScroll: true }));
    return;
  }

  if (workspace === "templates" || workspace === "tasks") {
    setDrillSection(workspace);
    window.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(() => elements.drillInput.focus({ preventScroll: true }));
    return;
  }

  window.scrollTo({ top: 0, behavior: "auto" });
  requestAnimationFrame(() => elements.typingPanel.focus({ preventScroll: true }));
}

function setupCustomSelects() {
  setupCustomSelect(elements.modeSelect, { compact: true });
  setupCustomSelect(elements.drillCategorySelect, { wide: true });
  setupCustomSelect(elements.quizCategorySelect, { wide: true });
}

function setupCustomSelect(select, options = {}) {
  const label = select.closest(".select-label");
  const oldCustomSelect = label.querySelector(".custom-select");

  if (oldCustomSelect) {
    oldCustomSelect.remove();
  }

  select.classList.add("native-select");

  const root = document.createElement("div");
  root.className = `custom-select${options.wide ? " wide" : ""}${options.compact ? " compact" : ""}`;

  const trigger = document.createElement("button");
  trigger.className = "custom-select-trigger";
  trigger.type = "button";
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");

  const selected = document.createElement("span");
  selected.className = "custom-select-current";
  const hint = document.createElement("span");
  hint.className = "custom-select-hint";
  const chevron = document.createElement("span");
  chevron.className = "custom-select-chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.textContent = "⌄";
  trigger.append(selected, hint, chevron);

  const menu = document.createElement("div");
  menu.className = "custom-select-menu";
  menu.setAttribute("role", "listbox");

  Array.from(select.children).forEach((child) => {
    if (child.tagName === "OPTGROUP") {
      const group = document.createElement("div");
      group.className = "custom-select-group";
      const title = document.createElement("div");
      title.className = "custom-select-group-title";
      title.textContent = child.label;
      group.append(title);

      Array.from(child.children).forEach((option) => {
        group.append(createCustomSelectOption(select, option));
      });

      menu.append(group);
      return;
    }

    if (child.tagName === "OPTION") {
      menu.append(createCustomSelectOption(select, child));
    }
  });

  trigger.addEventListener("click", () => {
    const isOpen = root.classList.contains("open");
    closeAllCustomSelects();
    root.classList.toggle("open", !isOpen);
    trigger.setAttribute("aria-expanded", `${!isOpen}`);
  });

  root.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllCustomSelects();
      trigger.focus();
    }
  });

  if (select.customSelectSyncHandler) {
    select.removeEventListener("change", select.customSelectSyncHandler);
  }

  select.customSelectSyncHandler = () => syncCustomSelect(select, root);
  select.addEventListener("change", select.customSelectSyncHandler);
  root.append(trigger, menu);
  label.append(root);
  syncCustomSelect(select, root);
}

function createCustomSelectOption(select, option) {
  const item = document.createElement("button");
  item.className = "custom-select-option";
  item.type = "button";
  item.dataset.value = option.value;
  item.setAttribute("role", "option");

  const title = document.createElement("span");
  title.className = "custom-select-option-title";
  title.textContent = option.textContent;
  const hint = document.createElement("span");
  hint.className = "custom-select-option-hint";
  hint.textContent = option.dataset.hint ?? "";
  item.append(title, hint);

  item.addEventListener("click", () => {
    select.value = option.value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    closeAllCustomSelects();
  });

  return item;
}

function syncCustomSelect(select, root) {
  const selectedOption = select.selectedOptions[0];
  const trigger = root.querySelector(".custom-select-trigger");
  const current = root.querySelector(".custom-select-current");
  const hint = root.querySelector(".custom-select-hint");

  if (!selectedOption) {
    return;
  }

  current.textContent = selectedOption.textContent;
  hint.textContent = selectedOption.dataset.hint ?? "";
  trigger.setAttribute("aria-label", `Выбрано: ${selectedOption.textContent}`);
  root.querySelectorAll(".custom-select-option").forEach((option) => {
    const active = option.dataset.value === selectedOption.value;
    option.classList.toggle("active", active);
    option.setAttribute("aria-selected", `${active}`);
  });
}

function closeAllCustomSelects() {
  document.querySelectorAll(".custom-select.open").forEach((select) => {
    select.classList.remove("open");
    select.querySelector(".custom-select-trigger")?.setAttribute("aria-expanded", "false");
  });
}

function getCurrentDrillItems() {
  if (drillState.category === "favorites") {
    syncFavoritesBank();
  }

  return DRILL_BANKS[drillState.category]?.items ?? [];
}

function getCurrentDrillIndex() {
  const items = getCurrentDrillItems();
  const savedIndex = drillState.indexByCategory[drillState.category] ?? 0;
  return clamp(savedIndex, 0, Math.max(items.length - 1, 0));
}

function getCurrentDrillItem() {
  const items = getCurrentDrillItems();
  return (
    items[getCurrentDrillIndex()] ?? {
      title: drillState.category === "favorites" ? "no favorites yet" : "-",
      description:
        drillState.category === "favorites"
          ? "Press the star on any useful template, then it will appear here."
          : "",
      code: "",
    }
  );
}

function getCurrentDrillTargetCode() {
  return getDisplayDrillCode(getCurrentDrillItem());
}

function getDisplayDrillCode(item) {
  const code = item.code ?? "";

  if (drillState.section !== "tasks") {
    return code;
  }

  return getTaskSolutionFunctionCode(item);
}

function stripTaskComment(code) {
  return code.replace(/^\/\*[\s\S]*?\*\/\s*/, "").trim();
}

function stripCppTaskPreamble(code) {
  return code
    .replace(/^\s*#include[^\n]*(?:\n|$)/gm, "")
    .replace(/^\s*using\s+namespace\s+std\s*;\s*(?:\n|$)/gm, "")
    .trim();
}

function findMatchingBrace(source, openIndex) {
  let depth = 0;
  let inString = "";
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let index = openIndex; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1] ?? "";

    if (inLineComment) {
      if (char === "\n") {
        inLineComment = false;
      }
      continue;
    }

    if (inBlockComment) {
      if (char === "*" && next === "/") {
        inBlockComment = false;
        index += 1;
      }
      continue;
    }

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === inString) {
        inString = "";
      }
      continue;
    }

    if (char === "/" && next === "/") {
      inLineComment = true;
      index += 1;
      continue;
    }

    if (char === "/" && next === "*") {
      inBlockComment = true;
      index += 1;
      continue;
    }

    if (char === "\"" || char === "'") {
      inString = char;
      continue;
    }

    if (char === "{") {
      depth += 1;
    } else if (char === "}") {
      depth -= 1;

      if (depth === 0) {
        return index;
      }
    }
  }

  return -1;
}

function getTaskSolutionFunctionCode(item) {
  const code = stripCppTaskPreamble(stripTaskComment(item.code ?? ""));
  const solutionMatch = /\bsolution\s*\(/.exec(code);

  if (!solutionMatch) {
    return code;
  }

  const solutionIndex = solutionMatch.index;
  const signatureStart = code.lastIndexOf("\n", solutionIndex) + 1;
  const openBrace = code.indexOf("{", solutionIndex);

  if (openBrace < 0) {
    return code.slice(signatureStart).trim();
  }

  const closeBrace = findMatchingBrace(code, openBrace);
  const functionEnd = closeBrace >= 0 ? closeBrace + 1 : code.length;
  return code.slice(signatureStart, functionEnd).trim();
}

function createTaskSolutionTemplate(item) {
  const functionCode = getTaskSolutionFunctionCode(item);
  const openBrace = functionCode.indexOf("{");

  if (openBrace < 0) {
    return "";
  }

  const signature = functionCode.slice(0, openBrace).trim().replace(/\s+/g, " ");
  return `${signature} {\n    \n}`;
}

function getTemplateCursorPosition(template) {
  const bodyLine = template.indexOf("\n    ");
  return bodyLine >= 0 ? bodyLine + 5 : template.length;
}

function getCodebattleComment(item) {
  return item.code?.match(/^\/\*([\s\S]*?)\*\//)?.[1] ?? "";
}

function readCodebattleCommentSection(comment, heading, nextHeadings) {
  const headingMarker = `${heading}:\n`;
  const start = comment.indexOf(headingMarker);

  if (start < 0) {
    return "";
  }

  const bodyStart = start + headingMarker.length;
  const rest = comment.slice(bodyStart);
  const nextIndexes = nextHeadings
    .map((nextHeading) => rest.indexOf(`\n\n${nextHeading}:`))
    .filter((index) => index >= 0);
  const end = nextIndexes.length > 0 ? Math.min(...nextIndexes) : rest.length;
  return rest.slice(0, end).trim();
}

function decodeConditionHtmlEntities(text) {
  const namedEntities = {
    amp: "&",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: "\"",
  };

  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    const normalized = entity.toLowerCase();

    if (normalized.startsWith("#x")) {
      return String.fromCodePoint(Number.parseInt(normalized.slice(2), 16));
    }

    if (normalized.startsWith("#")) {
      return String.fromCodePoint(Number.parseInt(normalized.slice(1), 10));
    }

    return namedEntities[normalized] ?? match;
  });
}

function cleanConditionText(text) {
  return decodeConditionHtmlEntities(text)
    .replace(/<[^>]*>/g, "")
    .replace(/\\text\{([^{}]*)\}/g, "$1")
    .replace(/\\sqrt\{([^{}]*)\}/g, "sqrt($1)")
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)")
    .replace(/\\leq|\\le/g, "<=")
    .replace(/\\geq|\\ge/g, ">=")
    .replace(/\\neq|\\ne/g, "!=")
    .replace(/\\dots|\\ldots/g, "...")
    .replace(/\\times|\\cdot/g, "*")
    .replace(/\\rightarrow|\\to/g, "->")
    .replace(/\\forall/g, "для всех")
    .replace(/\\in/g, "in")
    .replace(/\\left|\\right/g, "")
    .replace(/\\_/g, "_")
    .replace(/\$/g, "")
    .replace(/\\([{}\[\](),;:])/g, "$1")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function getTaskConditionText(item) {
  const comment = getCodebattleComment(item);
  const task = cleanConditionText(readCodebattleCommentSection(comment, "Task RU", ["Limits", "Examples"]));
  const limits = cleanConditionText(readCodebattleCommentSection(comment, "Limits", ["Examples"]));
  const examples = cleanConditionText(readCodebattleCommentSection(comment, "Examples", []));
  const sections = [];

  if (task) {
    sections.push(task);
  }

  if (limits) {
    sections.push(`Limits:\n${limits}`);
  }

  if (examples) {
    sections.push(`Examples:\n${examples}`);
  }

  return sections.join("\n\n") || getDrillDescription(item);
}

function renderHighlightedCode(code, container) {
  if (!container) {
    return;
  }

  const fragment = document.createDocumentFragment();
  const matcher = new RegExp(CPP_TOKEN_PATTERN.source, "g");
  let match = matcher.exec(code);

  while (match) {
    const token = match[0];
    const syntaxClass = getCppSyntaxClass(token, code, matcher.lastIndex);

    if (!syntaxClass) {
      fragment.append(document.createTextNode(token));
    } else {
      const span = document.createElement("span");
      span.className = syntaxClass;
      span.textContent = token;
      fragment.append(span);
    }

    match = matcher.exec(code);
  }

  container.replaceChildren(fragment);
}

function getCppSyntaxClass(token, source, nextIndex) {
  if (/^\s+$/.test(token)) {
    return "";
  }

  if (token.startsWith("//") || token.startsWith("/*")) {
    return "syntax-comment";
  }

  if (token.startsWith("#")) {
    return "syntax-preprocessor";
  }

  if (token.startsWith("\"") || token.startsWith("'")) {
    return "syntax-string";
  }

  if (/^\d/.test(token)) {
    return "syntax-number";
  }

  if (/^[A-Za-z_]\w*$/.test(token)) {
    if (CPP_TYPES.has(token)) {
      return "syntax-type";
    }

    if (CPP_STL_NAMES.has(token)) {
      return "syntax-stl";
    }

    if (CPP_KEYWORDS.has(token) || token === "true" || token === "false" || token === "nullptr") {
      return "syntax-keyword";
    }

    if (/^\s*\(/.test(source.slice(nextIndex))) {
      return "syntax-function";
    }

    return "";
  }

  if (/^[{}\[\]()]+$/.test(token)) {
    return "syntax-bracket";
  }

  if (/^[;,.<>:+\-*/%=&|!^~?]+$/.test(token)) {
    return "syntax-operator";
  }

  return "";
}

function renderDrillInputHighlight(code) {
  drillInputHighlightState.renderedCode = code;
  renderHighlightedCode(code, elements.drillInputHighlight);
  syncDrillHighlightScroll();
}

function flushDrillInputHighlight() {
  drillInputHighlightState.rafId = 0;

  if (drillInputHighlightState.pendingCode === drillInputHighlightState.renderedCode) {
    syncDrillHighlightScroll();
    return;
  }

  renderDrillInputHighlight(drillInputHighlightState.pendingCode);
}

function scheduleDrillInputHighlight(code) {
  drillInputHighlightState.pendingCode = code;

  if (!drillInputHighlightState.rafId) {
    drillInputHighlightState.rafId = window.requestAnimationFrame(flushDrillInputHighlight);
  }
}

function syncDrillHighlightScroll() {
  if (!elements.drillInputHighlight || !elements.drillInput) {
    return;
  }

  elements.drillInputHighlight.scrollTop = elements.drillInput.scrollTop;
  elements.drillInputHighlight.scrollLeft = elements.drillInput.scrollLeft;
}

function renderDrillTask() {
  const items = getCurrentDrillItems();
  const index = getCurrentDrillIndex();
  drillState.indexByCategory[drillState.category] = index;
  const item = getCurrentDrillItem();
  const targetCode = getCurrentDrillTargetCode();
  const hasCode = targetCode.length > 0;
  const codeBlock = elements.drillTargetCode.closest(".drill-code");
  const hideHint = drillState.hintHidden && hasCode;
  const isTaskSection = drillState.section === "tasks";

  closeCodeAutocomplete();
  updateDrillCatalogActiveItem();
  elements.drillTitle.textContent = item.title;
  elements.drillCounter.textContent = `${items.length === 0 ? 0 : index + 1}/${items.length}`;
  elements.drillTask.classList.toggle("hint-hidden", hideHint);
  elements.taskConditionPanel.hidden = !isTaskSection;
  codeBlock?.classList.toggle("hint-hidden", hideHint);

  if (isTaskSection) {
    elements.taskConditionTitle.textContent = item.title;
    elements.taskConditionText.textContent = getTaskConditionText(item);
  } else {
    elements.taskConditionTitle.textContent = "-";
    elements.taskConditionText.textContent = "";
  }

  if (hideHint) {
    elements.drillDescription.textContent = isTaskSection
      ? "Hint is hidden. Write the solution from memory."
      : "Hint is hidden. Type the template from memory.";
    elements.drillTargetCode.textContent = isTaskSection ? "solution hidden" : "template hidden";
  } else {
    elements.drillDescription.textContent = isTaskSection
      ? "Official C++ solution. Write your version on the right."
      : getDrillDescription(item);
    renderHighlightedCode(targetCode, elements.drillTargetCode);
  }

  resetDrillInput(item);
  updateDrillStats();
  updateFavoriteButton();
  updateHintButton();
}

function getDrillDescription(item) {
  if (item.description) {
    return item.description;
  }

  const descriptions = {
    "sort ascending": "Базовая сортировка по возрастанию за O(n log n); почти всегда первый шаг перед binary search, unique или two pointers.",
    "sort descending": "Сортировка по убыванию через reverse-итераторы, без отдельного компаратора.",
    "custom sort by second": "Компаратор-лямбда для сортировки пар/структур по второму полю или любому своему критерию.",
    "stable sort": "Стабильная сортировка сохраняет порядок равных элементов; полезно при нескольких ключах.",
    nth_element: "Ставит k-й элемент на правильную позицию в среднем за O(n), быстрее полной сортировки.",
    partition: "Разбивает диапазон по предикату и возвращает границу между подходящими и неподходящими элементами.",
    stable_partition: "То же разбиение, но с сохранением относительного порядка элементов внутри групп.",
    "lower_bound index": "Первая позиция, где можно вставить x без нарушения сортировки; база для сжатия координат и бинарного поиска.",
    "upper_bound count <= x": "Первая позиция строго больше x; сразу дает количество элементов <= x в отсортированном массиве.",
    "unique erase": "Классический способ удалить дубликаты после сортировки: unique только сдвигает, erase реально обрезает vector.",
    "erase remove": "Удаление всех элементов x из vector; remove переставляет, erase уменьшает размер.",
    "accumulate long long": "Сумма элементов с начальным 0LL, чтобы не словить int overflow.",
    "fast io": "Обязательная заготовка для быстрых cin/cout на контестах.",
    "main template": "Минимальный стартовый шаблон C++ для задач: include, using, fast I/O и main.",
    "prefix sums": "Префиксные суммы позволяют отвечать на сумму отрезка за O(1).",
    "coordinate compression": "Сжимает большие значения в индексы 0..k-1, сохраняя порядок.",
    "bfs distances": "BFS считает кратчайшие расстояния в невзвешенном графе.",
    "dfs recursive": "Рекурсивный обход графа/дерева; база для компонент, tin/low и DP по дереву.",
    dijkstra: "Кратчайшие пути в графе с неотрицательными весами через priority_queue.",
    "toposort kahn": "Топологическая сортировка DAG через входящие степени.",
    dsu: "Система непересекающихся множеств для компонент связности, MST и online union/find.",
    "binary search answer": "Поиск минимального ответа, для которого predicate can(mid) становится true.",
    "two pointers": "Скользящее окно на отсортированных данных или положительных суммах.",
    "knapsack 0/1": "Классический рюкзак, где каждый предмет можно взять максимум один раз.",
    "lis length": "Длина LIS за O(n log n) через массив минимальных хвостов.",
    "bitmask dp loop": "Перебор состояний mask и переходов по еще не выбранным объектам.",
    "iterate submasks": "Стандартный перебор всех подмасок mask за O(3^n) суммарно по всем mask.",
    "mod pow": "Быстрое возведение в степень по модулю за O(log power).",
    "mod inverse prime": "Обратный элемент по простому модулю через малую теорему Ферма.",
    sieve: "Решето Эратосфена для простых чисел до n.",
    "factorials mod": "Предподсчет factorial и inverse factorial для быстрых C(n,k).",
    "nCr mod": "Биномиальный коэффициент по модулю за O(1) после предподсчета.",
  };

  if (descriptions[item.title]) {
    return descriptions[item.title];
  }

  return "Перепиши шаблон полностью: так тренируется не только скорость, но и мышечная память для синтаксиса C++.";
}

function moveDrill(delta) {
  const items = getCurrentDrillItems();

  if (items.length === 0) {
    return;
  }

  const currentIndex = getCurrentDrillIndex();
  const nextIndex = (currentIndex + delta + items.length) % items.length;
  drillState.indexByCategory[drillState.category] = nextIndex;
  renderDrillTask();
  elements.drillInput.focus();
}

function randomizeDrill() {
  const items = getCurrentDrillItems();

  if (items.length <= 1) {
    return;
  }

  let nextIndex = Math.floor(Math.random() * items.length);
  const currentIndex = getCurrentDrillIndex();

  if (nextIndex === currentIndex) {
    nextIndex = (nextIndex + 1) % items.length;
  }

  drillState.indexByCategory[drillState.category] = nextIndex;
  renderDrillTask();
  elements.drillInput.focus();
}

function clearDrillInput() {
  resetDrillInput();
  closeCodeAutocomplete();
  updateDrillStats();
  elements.drillInput.focus();
}

function resetDrillInput(item = getCurrentDrillItem()) {
  const template = drillState.section === "tasks" ? createTaskSolutionTemplate(item) : "";
  elements.drillInput.value = template;

  if (template) {
    const cursor = getTemplateCursorPosition(template);
    elements.drillInput.setSelectionRange(cursor, cursor);
  }
}

function createTemplateTokenStream(code) {
  const oneLineCode = code.trim().replace(/\s+/g, " ");
  return oneLineCode.length > 0 ? oneLineCode.split(" ") : ["template"];
}

function startCurrentTemplatePractice() {
  const item = getCurrentDrillItem();
  const targetCode = getCurrentDrillTargetCode();

  if (!targetCode) {
    return;
  }

  const tokens = createTemplateTokenStream(targetCode);

  prepareSession(tokens, {
    practiceKind: "template",
    templateTitle: item.title,
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  requestAnimationFrame(() => elements.typingPanel.focus());
}

function updateDrillStats() {
  const target = getCurrentDrillTargetCode();
  const typed = elements.drillInput.value;
  const normalizedTarget = getNormalizedDrillTarget(target);
  const normalizedTyped = normalizeDrillCode(typed);
  let correct = 0;
  let errors = 0;

  scheduleDrillInputHighlight(typed);

  for (let index = 0; index < normalizedTyped.length; index += 1) {
    if (normalizedTyped[index] === normalizedTarget[index]) {
      correct += 1;
    } else {
      errors += 1;
    }
  }

  const missing = Math.max(normalizedTarget.length - normalizedTyped.length, 0);
  const accuracyBase = Math.max(normalizedTyped.length, 1);
  const accuracy = normalizedTyped.length === 0 ? 100 : (correct / accuracyBase) * 100;
  const complete = normalizedTyped === normalizedTarget;

  elements.drillAccuracy.textContent = `${formatNumber(accuracy)}%`;
  elements.drillChars.textContent = `${normalizedTyped.length}/${normalizedTarget.length}`;
  elements.drillErrors.textContent = `${errors}`;
  elements.drillStatus.textContent = complete
    ? "complete"
    : missing === 0 && errors > 0
      ? "fix errors"
      : "practice";
  elements.drillStatus.style.color = complete ? "var(--ok)" : "";

  return { accuracy, complete, errors, missing };
}

function normalizeDrillCode(code) {
  return code.replace(/\s+/g, "");
}

function getNormalizedDrillTarget(target = getCurrentDrillTargetCode()) {
  if (drillTargetNormalizeCache.code !== target) {
    drillTargetNormalizeCache.code = target;
    drillTargetNormalizeCache.normalized = normalizeDrillCode(target);
  }

  return drillTargetNormalizeCache.normalized;
}

function closeCodeAutocomplete() {
  if (codeAutocompleteState.rafId) {
    window.cancelAnimationFrame(codeAutocompleteState.rafId);
    codeAutocompleteState.rafId = 0;
  }

  codeAutocompleteState.open = false;
  codeAutocompleteState.items = [];
  codeAutocompleteState.selectedIndex = 0;

  if (elements.codeSuggestPanel) {
    elements.codeSuggestPanel.hidden = true;
    elements.codeSuggestPanel.replaceChildren();
  }
}

function getAutocompletePrefixInfo(input) {
  const cursor = input.selectionStart ?? 0;

  if (cursor !== input.selectionEnd) {
    return null;
  }

  const leftText = input.value.slice(0, cursor);
  const match = leftText.match(/[A-Za-z_][A-Za-z0-9_]*$/);

  if (!match || match[0].length < 2) {
    return null;
  }

  return {
    prefix: match[0],
    start: cursor - match[0].length,
    end: cursor,
  };
}

function getCodeAutocompleteWords(text, prefixInfo) {
  const normalizedPrefix = prefixInfo.prefix.toLowerCase();
  const stats = new Map();
  const matcher = /\b[A-Za-z_][A-Za-z0-9_]{1,63}\b/g;
  let match = matcher.exec(text);

  while (match) {
    const word = match[0];
    const normalizedWord = word.toLowerCase();
    const startsAtCursor = match.index === prefixInfo.start && match.index + word.length === prefixInfo.end;

    if (
      !startsAtCursor &&
      normalizedWord !== normalizedPrefix &&
      normalizedWord.startsWith(normalizedPrefix)
    ) {
      const current = stats.get(word) ?? { word, count: 0, lastIndex: 0 };
      current.count += 1;
      current.lastIndex = match.index;
      stats.set(word, current);
    }

    match = matcher.exec(text);
  }

  return [...stats.values()]
    .sort((left, right) => {
      if (right.count !== left.count) {
        return right.count - left.count;
      }

      if (right.lastIndex !== left.lastIndex) {
        return right.lastIndex - left.lastIndex;
      }

      return left.word.length - right.word.length || left.word.localeCompare(right.word);
    })
    .slice(0, 8)
    .map((item) => item.word);
}

function createCodeSuggestItem(word, index) {
  const button = document.createElement("button");
  button.className = `code-suggest-item${index === codeAutocompleteState.selectedIndex ? " active" : ""}`;
  button.type = "button";
  button.dataset.index = `${index}`;

  const wordNode = document.createElement("span");
  wordNode.className = "code-suggest-word";
  const prefixNode = document.createElement("span");
  prefixNode.className = "code-suggest-prefix";
  prefixNode.textContent = word.slice(0, codeAutocompleteState.prefix.length);
  wordNode.append(prefixNode, document.createTextNode(word.slice(codeAutocompleteState.prefix.length)));

  const hint = document.createElement("span");
  hint.className = "code-suggest-hint";
  hint.textContent = index === codeAutocompleteState.selectedIndex ? "tab" : "↑↓";

  button.append(wordNode, hint);
  button.addEventListener("mouseenter", () => setCodeAutocompleteIndex(index));
  button.addEventListener("mousedown", (event) => {
    event.preventDefault();
    acceptCodeAutocomplete();
  });

  return button;
}

function getTextareaCaretCoordinates(textarea, position) {
  const style = window.getComputedStyle(textarea);
  const mirror = document.createElement("div");
  const copiedProperties = [
    "borderBottomWidth",
    "borderLeftWidth",
    "borderRightWidth",
    "borderTopWidth",
    "boxSizing",
    "fontFamily",
    "fontSize",
    "fontStyle",
    "fontWeight",
    "letterSpacing",
    "lineHeight",
    "paddingBottom",
    "paddingLeft",
    "paddingRight",
    "paddingTop",
    "tabSize",
    "textTransform",
    "wordSpacing",
  ];

  copiedProperties.forEach((property) => {
    mirror.style[property] = style[property];
  });

  mirror.style.position = "absolute";
  mirror.style.visibility = "hidden";
  mirror.style.whiteSpace = "pre-wrap";
  mirror.style.overflowWrap = "break-word";
  mirror.style.width = `${textarea.clientWidth}px`;
  mirror.style.left = "-9999px";
  mirror.style.top = "0";
  mirror.textContent = textarea.value.slice(0, position);

  const marker = document.createElement("span");
  marker.textContent = textarea.value.slice(position, position + 1) || "\u200b";
  mirror.append(marker);
  document.body.append(mirror);

  const markerRect = marker.getBoundingClientRect();
  const mirrorRect = mirror.getBoundingClientRect();
  const lineHeight = Number.parseFloat(style.lineHeight) || Number.parseFloat(style.fontSize) * 1.55 || 20;
  const result = {
    left: markerRect.left - mirrorRect.left - textarea.scrollLeft,
    top: markerRect.top - mirrorRect.top - textarea.scrollTop,
    height: lineHeight,
  };

  mirror.remove();
  return result;
}

function positionCodeAutocomplete() {
  if (!codeAutocompleteState.open || !elements.codeSuggestPanel) {
    return;
  }

  const input = elements.drillInput;
  const editor = input.closest(".drill-editor");

  if (!editor) {
    return;
  }

  const caret = getTextareaCaretCoordinates(input, input.selectionStart ?? 0);
  const editorRect = editor.getBoundingClientRect();
  const inputRect = input.getBoundingClientRect();
  const panelRect = elements.codeSuggestPanel.getBoundingClientRect();
  const maxLeft = Math.max(editor.clientWidth - panelRect.width - 10, 10);
  const maxTop = Math.max(editor.clientHeight - panelRect.height - 10, 10);
  const left = clamp(inputRect.left - editorRect.left + caret.left, 10, maxLeft);
  const top = clamp(inputRect.top - editorRect.top + caret.top + caret.height + 8, 10, maxTop);

  elements.codeSuggestPanel.style.left = `${left}px`;
  elements.codeSuggestPanel.style.top = `${top}px`;
}

function renderCodeAutocomplete() {
  if (!elements.codeSuggestPanel || codeAutocompleteState.items.length === 0) {
    closeCodeAutocomplete();
    return;
  }

  const fragment = document.createDocumentFragment();
  codeAutocompleteState.items.forEach((word, index) => {
    fragment.append(createCodeSuggestItem(word, index));
  });

  elements.codeSuggestPanel.replaceChildren(fragment);
  elements.codeSuggestPanel.hidden = false;
  codeAutocompleteState.open = true;
  positionCodeAutocomplete();
}

function updateCodeAutocomplete() {
  if (document.activeElement !== elements.drillInput) {
    closeCodeAutocomplete();
    return;
  }

  const prefixInfo = getAutocompletePrefixInfo(elements.drillInput);

  if (!prefixInfo) {
    closeCodeAutocomplete();
    return;
  }

  const items = getCodeAutocompleteWords(elements.drillInput.value, prefixInfo);

  if (items.length === 0) {
    closeCodeAutocomplete();
    return;
  }

  codeAutocompleteState.items = items;
  codeAutocompleteState.selectedIndex = clamp(codeAutocompleteState.selectedIndex, 0, items.length - 1);
  codeAutocompleteState.prefix = prefixInfo.prefix;
  codeAutocompleteState.start = prefixInfo.start;
  codeAutocompleteState.end = prefixInfo.end;
  renderCodeAutocomplete();
}

function flushCodeAutocomplete() {
  codeAutocompleteState.rafId = 0;
  updateCodeAutocomplete();
}

function scheduleCodeAutocomplete() {
  if (codeAutocompleteState.rafId) {
    return;
  }

  codeAutocompleteState.rafId = window.requestAnimationFrame(flushCodeAutocomplete);
}

function setCodeAutocompleteIndex(index) {
  if (!codeAutocompleteState.open) {
    return;
  }

  codeAutocompleteState.selectedIndex = clamp(index, 0, codeAutocompleteState.items.length - 1);
  elements.codeSuggestPanel.querySelectorAll(".code-suggest-item").forEach((item) => {
    const active = Number(item.dataset.index) === codeAutocompleteState.selectedIndex;
    item.classList.toggle("active", active);
    item.querySelector(".code-suggest-hint").textContent = active ? "tab" : "↑↓";
  });
}

function moveCodeAutocompleteSelection(delta) {
  if (!codeAutocompleteState.open || codeAutocompleteState.items.length === 0) {
    return;
  }

  const nextIndex =
    (codeAutocompleteState.selectedIndex + delta + codeAutocompleteState.items.length) %
    codeAutocompleteState.items.length;
  setCodeAutocompleteIndex(nextIndex);
}

function acceptCodeAutocomplete() {
  if (!codeAutocompleteState.open) {
    return false;
  }

  const word = codeAutocompleteState.items[codeAutocompleteState.selectedIndex];

  if (!word) {
    closeCodeAutocomplete();
    return false;
  }

  const input = elements.drillInput;
  const nextCursor = codeAutocompleteState.start + word.length;
  input.value = `${input.value.slice(0, codeAutocompleteState.start)}${word}${input.value.slice(codeAutocompleteState.end)}`;
  input.setSelectionRange(nextCursor, nextCursor);
  closeCodeAutocomplete();
  updateDrillStats();
  input.focus();
  return true;
}

function getMeaningfulCursorIndex(value, cursor) {
  return normalizeDrillCode(value.slice(0, cursor)).length;
}

function shouldAutoPairDrillBracket(character, target, typed, cursor) {
  const normalizedTarget = normalizeDrillCode(target);
  const meaningfulCursor = getMeaningfulCursorIndex(typed, cursor);
  return shouldAutoPairBracket(character, normalizedTarget, meaningfulCursor);
}

function getCurrentLineInfo(value, cursor) {
  const lineStart = value.lastIndexOf("\n", Math.max(cursor - 1, 0)) + 1;
  const nextLineBreak = value.indexOf("\n", cursor);
  const lineEnd = nextLineBreak === -1 ? value.length : nextLineBreak;
  const beforeCursor = value.slice(lineStart, cursor);
  const lineText = value.slice(lineStart, lineEnd);

  return {
    lineStart,
    lineEnd,
    lineText,
    beforeCursor,
    indent: lineText.match(/^[ \t]*/)?.[0] ?? "",
  };
}

function removeOneIndentLevel(indent) {
  if (indent.endsWith(EDITOR_INDENT)) {
    return indent.slice(0, -EDITOR_INDENT.length);
  }

  if (indent.endsWith("\t")) {
    return indent.slice(0, -1);
  }

  return indent.slice(0, Math.max(indent.length - EDITOR_INDENT.length, 0));
}

function replaceDrillSelection(text, cursorShift = text.length) {
  const input = elements.drillInput;
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;

  input.value = `${input.value.slice(0, start)}${text}${input.value.slice(end)}`;
  const nextCursor = start + cursorShift;
  input.setSelectionRange(nextCursor, nextCursor);
  closeCodeAutocomplete();
  updateDrillStats();
}

function handleDrillEnter(event) {
  const input = elements.drillInput;
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;
  const value = input.value;
  const lineInfo = getCurrentLineInfo(value, start);
  const trimmedBefore = lineInfo.beforeCursor.trimEnd();
  const previousCharacter = value[start - 1] ?? "";
  const nextCharacter = value[end] ?? "";
  const extraIndent = /[{\[(]$/.test(trimmedBefore) ? EDITOR_INDENT : "";
  const shouldSplitPair =
    start === end &&
    ((previousCharacter === "{" && nextCharacter === "}") ||
      (previousCharacter === "[" && nextCharacter === "]") ||
      (previousCharacter === "(" && nextCharacter === ")"));

  event.preventDefault();

  if (shouldSplitPair) {
    const innerIndent = `${lineInfo.indent}${EDITOR_INDENT}`;
    const text = `\n${innerIndent}\n${lineInfo.indent}`;
    replaceDrillSelection(text, 1 + innerIndent.length);
    return;
  }

  const nextIndent = `${lineInfo.indent}${extraIndent}`;
  replaceDrillSelection(`\n${nextIndent}`, 1 + nextIndent.length);
}

function handleDrillBackspace(event) {
  const input = elements.drillInput;
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;

  if (start !== end) {
    return false;
  }

  const value = input.value;

  if (start > 0 && BRACKET_PAIRS[value[start - 1]] === value[start]) {
    event.preventDefault();
    input.value = `${value.slice(0, start - 1)}${value.slice(start + 1)}`;
    input.setSelectionRange(start - 1, start - 1);
    closeCodeAutocomplete();
    updateDrillStats();
    return true;
  }

  const lineInfo = getCurrentLineInfo(value, start);

  if (lineInfo.beforeCursor.length === 0 || lineInfo.beforeCursor.trim().length > 0) {
    return false;
  }

  const nextIndent = removeOneIndentLevel(lineInfo.beforeCursor);

  if (nextIndent.length === lineInfo.beforeCursor.length) {
    return false;
  }

  event.preventDefault();
  input.value = `${value.slice(0, lineInfo.lineStart)}${nextIndent}${value.slice(start)}`;
  const nextCursor = lineInfo.lineStart + nextIndent.length;
  input.setSelectionRange(nextCursor, nextCursor);
  closeCodeAutocomplete();
  updateDrillStats();
  return true;
}

function handleManualClosingBrace(event, selectedText) {
  const input = elements.drillInput;
  const cursor = input.selectionStart ?? 0;
  const lineInfo = getCurrentLineInfo(input.value, cursor);

  if (event.key !== "}" || selectedText.length > 0 || lineInfo.beforeCursor.trim().length > 0) {
    return false;
  }

  const nextIndent = removeOneIndentLevel(lineInfo.beforeCursor);

  if (nextIndent.length === lineInfo.beforeCursor.length) {
    return false;
  }

  event.preventDefault();
  input.value = `${input.value.slice(0, lineInfo.lineStart)}${nextIndent}}${input.value.slice(cursor)}`;
  const nextCursor = lineInfo.lineStart + nextIndent.length + 1;
  input.setSelectionRange(nextCursor, nextCursor);
  closeCodeAutocomplete();
  updateDrillStats();
  return true;
}

function handleDrillKeydown(event) {
  if (codeAutocompleteState.open) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveCodeAutocompleteSelection(1);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      moveCodeAutocompleteSelection(-1);
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      acceptCodeAutocomplete();
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeCodeAutocomplete();
      return;
    }
  }

  if (event.ctrlKey || event.altKey || event.metaKey) {
    return;
  }

  if (event.key === "Tab") {
    event.preventDefault();
    replaceDrillSelection(EDITOR_INDENT, EDITOR_INDENT.length);
    return;
  }

  if (event.key === "Enter") {
    handleDrillEnter(event);
    return;
  }

  if (event.key === "Backspace" && handleDrillBackspace(event)) {
    return;
  }

  if (event.key.length !== 1) {
    return;
  }

  const input = elements.drillInput;
  const cursor = input.selectionStart ?? 0;
  const selectedText = input.value.slice(input.selectionStart, input.selectionEnd);

  if (handleManualClosingBrace(event, selectedText)) {
    return;
  }

  if (CLOSING_BRACKETS.has(event.key) && input.value[cursor] === event.key && selectedText.length === 0) {
    event.preventDefault();
    input.setSelectionRange(cursor + 1, cursor + 1);
    updateDrillStats();
    return;
  }

  const target = getCurrentDrillTargetCode();

  if (shouldAutoPairDrillBracket(event.key, target, input.value, cursor)) {
    event.preventDefault();
    const closing = BRACKET_PAIRS[event.key];

    if (selectedText.length > 0) {
      insertIntoDrillInput(`${event.key}${selectedText}${closing}`, selectedText.length + 1);
    } else {
      insertIntoDrillInput(`${event.key}${closing}`, 1);
    }
  }
}

function insertIntoDrillInput(text, cursorShift = text.length) {
  const input = elements.drillInput;
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;

  input.value = `${input.value.slice(0, start)}${text}${input.value.slice(end)}`;
  const nextCursor = start + cursorShift;
  input.setSelectionRange(nextCursor, nextCursor);
  closeCodeAutocomplete();
  updateDrillStats();
}

const CUSTOM_CURSOR_CLASSES = ["is-button", "is-text", "is-char", "is-typing", "is-selecting"];
const CUSTOM_CURSOR_LABELS = {
  button: "",
  text: "text",
  char: "char",
  typing: "type",
  selecting: "select",
  default: "",
};

const customCursorState = {
  pointerDown: false,
  dragging: false,
  selectionActive: false,
  typingActive: false,
  mode: "default",
  startX: 0,
  startY: 0,
  nextX: -80,
  nextY: -80,
  rafId: 0,
  lastTarget: null,
  modeRefreshNeeded: true,
  typingTimerId: null,
};

function isCustomCursorAvailable() {
  return Boolean(elements.customCursor) && window.matchMedia("(pointer: fine)").matches;
}

function getElementTarget(target) {
  return target instanceof Element ? target : target?.parentElement ?? null;
}

function hasActiveSelection() {
  const activeElement = document.activeElement;

  if (
    activeElement instanceof HTMLTextAreaElement ||
    (activeElement instanceof HTMLInputElement && typeof activeElement.selectionStart === "number")
  ) {
    return activeElement.selectionStart !== activeElement.selectionEnd;
  }

  const selection = window.getSelection();
  return Boolean(selection && !selection.isCollapsed && selection.toString().length > 0);
}

function getCustomCursorMode(target) {
  const element = getElementTarget(target);

  if (customCursorState.dragging || customCursorState.selectionActive) {
    return "selecting";
  }

  if (customCursorState.typingActive) {
    return "typing";
  }

  if (!element) {
    return "default";
  }

  const explicitMode = element.closest("[data-cursor-mode]")?.dataset.cursorMode;

  if (explicitMode) {
    return explicitMode;
  }

  if (element.closest(".char")) {
    return "char";
  }

  if (
    element.closest(
      [
        ".word",
        ".drill-code",
        ".task-condition-panel",
        ".drill-description",
        ".drill-search-result code",
        ".drill-search-description",
        ".quiz-prompt",
        ".quiz-feedback",
        ".quiz-code",
        ".quiz-catalog-prompt",
        ".metric strong",
        ".stats-list dd",
        ".history-item",
        ".result-dialog",
        "input",
        "textarea",
      ].join(",")
    )
  ) {
    return "text";
  }

  if (element.closest("button, .custom-select-trigger, .custom-select-option, select, label")) {
    return "button";
  }

  return "default";
}

function setCustomCursorMode(mode) {
  if (!isCustomCursorAvailable()) {
    return;
  }

  if (customCursorState.mode === mode) {
    return;
  }

  customCursorState.mode = mode;
  elements.customCursor.classList.remove(...CUSTOM_CURSOR_CLASSES);

  if (mode !== "default") {
    elements.customCursor.classList.add(`is-${mode}`);
  }

  elements.customCursorLabel.textContent = CUSTOM_CURSOR_LABELS[mode] ?? "";
}

function refreshCustomCursorMode(target = customCursorState.lastTarget) {
  if (!isCustomCursorAvailable()) {
    return;
  }

  setCustomCursorMode(getCustomCursorMode(target));
}

function flushCustomCursorMove() {
  customCursorState.rafId = 0;
  elements.customCursor.style.setProperty("--cursor-x", `${customCursorState.nextX}px`);
  elements.customCursor.style.setProperty("--cursor-y", `${customCursorState.nextY}px`);

  if (customCursorState.modeRefreshNeeded) {
    customCursorState.modeRefreshNeeded = false;
    refreshCustomCursorMode(customCursorState.lastTarget);
  }
}

function moveCustomCursor(event) {
  if (!isCustomCursorAvailable()) {
    return;
  }

  const targetChanged = customCursorState.lastTarget !== event.target;

  if (targetChanged) {
    customCursorState.lastTarget = event.target;
    customCursorState.modeRefreshNeeded = true;
  }

  customCursorState.nextX = event.clientX;
  customCursorState.nextY = event.clientY;
  elements.customCursor.classList.remove("is-hidden");

  if (customCursorState.pointerDown) {
    const deltaX = event.clientX - customCursorState.startX;
    const deltaY = event.clientY - customCursorState.startY;
    customCursorState.dragging = Math.hypot(deltaX, deltaY) > 4;
  }

  customCursorState.modeRefreshNeeded =
    customCursorState.modeRefreshNeeded || targetChanged || customCursorState.pointerDown;

  if (!customCursorState.rafId) {
    customCursorState.rafId = window.requestAnimationFrame(flushCustomCursorMove);
  }
}

function pulseTypingCursor() {
  if (!isCustomCursorAvailable()) {
    return;
  }

  customCursorState.typingActive = true;
  refreshCustomCursorMode();

  window.clearTimeout(customCursorState.typingTimerId);
  customCursorState.typingTimerId = window.setTimeout(() => {
    customCursorState.typingActive = false;
    refreshCustomCursorMode();
  }, 520);
}

function syncCustomCursorSelection(target = customCursorState.lastTarget) {
  if (!isCustomCursorAvailable()) {
    return;
  }

  customCursorState.selectionActive = hasActiveSelection();
  refreshCustomCursorMode(target);
}

function setupCustomCursor() {
  if (!isCustomCursorAvailable()) {
    return;
  }

  document.addEventListener("pointermove", moveCustomCursor);
  document.addEventListener("pointerenter", (event) => {
    elements.customCursor.classList.remove("is-hidden");
    moveCustomCursor(event);
  });
  document.addEventListener("pointerleave", () => {
    elements.customCursor.classList.add("is-hidden");
  });
  document.addEventListener("pointerdown", (event) => {
    customCursorState.pointerDown = true;
    customCursorState.dragging = false;
    customCursorState.selectionActive = false;
    customCursorState.startX = event.clientX;
    customCursorState.startY = event.clientY;
    refreshCustomCursorMode(event.target);
  });
  document.addEventListener("pointerup", (event) => {
    customCursorState.pointerDown = false;
    customCursorState.dragging = false;
    window.setTimeout(() => {
      customCursorState.selectionActive = hasActiveSelection();
      refreshCustomCursorMode(event.target);
    }, 0);
  });
  document.addEventListener("selectionchange", () => {
    syncCustomCursorSelection();
  });
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey) {
      return;
    }

    if (event.key.length === 1 || ["Backspace", "Delete", "Enter", "Tab", " "].includes(event.key)) {
      pulseTypingCursor();
    }
  });
  [elements.drillInput, elements.drillSearchInput].filter(Boolean).forEach((input) => {
    input.addEventListener("select", () => syncCustomCursorSelection(input));
    input.addEventListener("keyup", () => syncCustomCursorSelection(input));
    input.addEventListener("mouseup", () => syncCustomCursorSelection(input));
  });
}

function drawChart() {
  const canvas = elements.resultChart;
  const context = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = 28;
  const samples = state.samples.length > 0 ? state.samples : [{ second: 0, wpm: 0, rawWpm: 0 }];
  const maxValue = Math.max(20, ...samples.map((sample) => sample.rawWpm), ...samples.map((sample) => sample.wpm));

  context.clearRect(0, 0, width, height);
  context.fillStyle = "#101217";
  context.fillRect(0, 0, width, height);

  context.strokeStyle = "rgba(255, 255, 255, 0.07)";
  context.lineWidth = 1;

  for (let row = 0; row <= 4; row += 1) {
    const y = padding + ((height - padding * 2) / 4) * row;
    context.beginPath();
    context.moveTo(padding, y);
    context.lineTo(width - padding, y);
    context.stroke();
  }

  drawSeries(context, samples, "rawWpm", "#63d2ff", maxValue, width, height, padding);
  drawSeries(context, samples, "wpm", "#f5b84b", maxValue, width, height, padding);

  context.fillStyle = "#8f98a8";
  context.font = "18px Consolas, monospace";
  context.fillText("raw", padding, 24);
  context.fillStyle = "#f5b84b";
  context.fillText("wpm", padding + 54, 24);
}

function drawSeries(context, samples, key, color, maxValue, width, height, padding) {
  context.strokeStyle = color;
  context.lineWidth = 4;
  context.lineJoin = "round";
  context.lineCap = "round";
  context.beginPath();

  samples.forEach((sample, index) => {
    const x =
      samples.length === 1
        ? padding
        : padding + ((width - padding * 2) / (samples.length - 1)) * index;
    const y = height - padding - (sample[key] / maxValue) * (height - padding * 2);

    if (index === 0) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  });

  context.stroke();
}

elements.durationControls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-duration]");

  if (!button) {
    return;
  }

  state.durationPreset = button.dataset.duration;

  if (state.durationPreset !== "free") {
    state.duration = Number(state.durationPreset);
  }

  elements.durationControls
    .querySelectorAll(".segment")
    .forEach((segment) => segment.classList.toggle("active", segment === button));
  resetSelectedTypingSession();
});

elements.modeSelect.addEventListener("change", () => {
  state.mode = elements.modeSelect.value;
  resetSelectedTypingSession();
});

elements.workspaceSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-workspace]");

  if (!button) {
    return;
  }

  setWorkspace(button.dataset.workspace);
});

elements.restartButton.addEventListener("click", resetSession);
elements.againButton.addEventListener("click", resetSession);
elements.closeResultButton.addEventListener("click", () => elements.resultDialog.close());
elements.typingPanel.addEventListener("keydown", handleKeydown);
elements.typingPanel.addEventListener("pointerdown", () => elements.typingPanel.focus());
elements.drillCategorySelect.addEventListener("change", () => {
  drillState.category = elements.drillCategorySelect.value;
  renderDrillCatalog();
  renderDrillTask();
});
elements.drillPrevButton.addEventListener("click", () => moveDrill(-1));
elements.drillNextButton.addEventListener("click", () => moveDrill(1));
elements.drillShuffleButton.addEventListener("click", randomizeDrill);
elements.drillTypeButton.addEventListener("click", startCurrentTemplatePractice);
elements.drillSearchInput.addEventListener("input", updateDrillSearchResults);
elements.drillSearchInput.addEventListener("focus", updateDrillSearchResults);
elements.drillSearchInput.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  elements.drillSearchInput.value = "";
  updateDrillSearchResults();
});
elements.drillFavoriteButton.addEventListener("click", toggleCurrentFavorite);
elements.drillHintButton.addEventListener("click", toggleHintHidden);
elements.drillClearButton.addEventListener("click", clearDrillInput);
elements.drillInput.addEventListener("keydown", handleDrillKeydown);
elements.drillInput.addEventListener("input", () => {
  updateDrillStats();
  scheduleCodeAutocomplete();
});
elements.drillInput.addEventListener("keyup", (event) => {
  if (["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(event.key)) {
    scheduleCodeAutocomplete();
  }
});
elements.drillInput.addEventListener("click", scheduleCodeAutocomplete);
elements.drillInput.addEventListener("blur", () => window.setTimeout(closeCodeAutocomplete, 80));
elements.drillInput.addEventListener("scroll", () => {
  syncDrillHighlightScroll();
  positionCodeAutocomplete();
});
elements.quizCategorySelect.addEventListener("change", () => {
  quizState.category = elements.quizCategorySelect.value;
  renderQuiz();
});
elements.quizPrevButton.addEventListener("click", () => moveQuiz(-1));
elements.quizNextButton.addEventListener("click", () => moveQuiz(1));
elements.quizShuffleButton.addEventListener("click", randomizeQuiz);
elements.quizResetButton.addEventListener("click", resetQuizAnswers);
elements.quizNextQuestionButton.addEventListener("click", () => moveQuiz(1));
elements.quizPanel.addEventListener("keydown", handleQuizKeydown);
document.addEventListener("click", (event) => {
  if (!event.target.closest(".custom-select")) {
    closeAllCustomSelects();
  }

  if (!event.target.closest(".drill-searchbar")) {
    elements.drillSearchResults.hidden = true;
  }

  if (!event.target.closest(".drill-editor")) {
    closeCodeAutocomplete();
  }
});
window.addEventListener("resize", () => {
  syncRailPosition();
  positionCodeAutocomplete();
});

setupModeSelect();
renderHistory();
setupDrill();
setupQuiz();
setupCustomSelects();
setupCustomCursor();
setWorkspace(state.workspace);
resetSelectedTypingSession();
