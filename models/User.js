let nextId = 3;

// временные данные (имитация БД)
let users = [
  { id: 1, username: "john", password: "123456" },
  { id: 2, username: "jane", password: "qwerty" },
];

function getAll() {
  return users;
}

function getById(id) {
  return users.find((u) => u.id === id);
}

function create(data) {
  const user = {
    id: nextId++,
    username: data.username,
    password: data.password,
  };

  users.push(user);
  return user;
}

function update(id, data) {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return null;

  users[index] = {
    ...users[index],
    username: data.username || users[index].username,
    password: data.password || users[index].password,
  };

  return users[index];
}

function remove(id) {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
