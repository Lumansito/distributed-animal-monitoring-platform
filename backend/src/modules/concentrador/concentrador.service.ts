import repository from "./concentrador.repository.js";

const getAll = async () => {
  return repository.getAll();
};

export default {
  getAll,
};
