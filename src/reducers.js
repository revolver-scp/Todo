import { atom } from "jotai";
export const todosAtom = atom([
  { name: "Ali", id: 1, status: false },
  { name: "Ibrohim", id: 2, status: true },
]);
export const addTodoAtom = atom(null, (get, set, name) => {
  set(todosAtom, [
    ...get(todosAtom),
    { id: Date.now(), name: name, status: false },
  ]);
});
export const removeTodoAtom = atom(null, (get, set, id) => {
  set(
    todosAtom,
    get(todosAtom).filter((e) => e.id != id)
  ); 
});
export const chekbox = atom(null, (get, set, id) => {
  const newItem = get(todosAtom).map((e) =>
    e.id == id ? { ...e, status: !e.status } : e
  );
  set(todosAtom, newItem);
});
export const edit = atom(null, (get, set, elem) => {
  const newItem = get(todosAtom).map((e) =>
    e.id == elem.id ? { ...e, name:elem.name } : e
  );
  set(todosAtom, newItem);
});
