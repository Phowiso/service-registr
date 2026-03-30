const users = [];

function getUsers() {
  return users;
}

function clearUsers() {
  users.length = 0;
}

module.exports = {
  getUsers,
  clearUsers,
};
