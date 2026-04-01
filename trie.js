function createTrieNode() {
  return {
    children: {},
    isEnd: false
  };
}

function createTrie() {
  return {
    root: createTrieNode()
  };
}

function insert(trie, word) {
  let node = trie.root;

  for (let char of word) {
    if (!node.children[char]) {
      node.children[char] = createTrieNode();
    }
    node = node.children[char];
  }

  node.isEnd = true;
}

function search(trie, word) {
  let node = trie.root;

  for (let char of word) {
    if (!node.children[char]) {
      return false;
    }
    node = node.children[char];
  }

  return node.isEnd;
}