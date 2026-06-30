const users = new Map();

function get(userId) {
  return users.get(userId);
}

function set(userId, data) {
  users.set(userId, data);
}

function clear(userId) {
  users.delete(userId);
}

module.exports = { get, set, clear };