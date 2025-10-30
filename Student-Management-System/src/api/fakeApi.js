const LS_KEY = "sms_students";

function sleep(ms = 300) {
  return new Promise((res) => setTimeout(res, ms));
}

function readAll() {
  const raw = localStorage.getItem(LS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function writeAll(list) {
  localStorage.setItem(LS_KEY, JSON.stringify(list));
}

export async function getStudents() {
  await sleep();
  return readAll();
}

export async function addStudent(student) {
  await sleep();
  const list = readAll();
  const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  const toSave = { id, ...student };
  list.push(toSave);
  writeAll(list);
  return toSave;
}

export async function updateStudent(id, patch) {
  await sleep();
  const list = readAll();
  const idx = list.findIndex((s) => s.id === id);
  if (idx === -1) throw new Error("Student not found");
  list[idx] = { ...list[idx], ...patch };
  writeAll(list);
  return list[idx];
}

export async function deleteStudent(id) {
  await sleep();
  const list = readAll();
  const next = list.filter((s) => s.id !== id);
  writeAll(next);
  return { success: true };
}

// Seed helper for first run (optional)
export function seedIfEmpty() {
  const list = readAll();
  if (list.length === 0) {
    writeAll([
      { id: "s-001", name: "Alekhya T", grade: "A", email: "alekhya@example.com" },
      { id: "s-002", name: "Rahul S", grade: "B", email: "rahul@example.com" },
    ]);
  }
}