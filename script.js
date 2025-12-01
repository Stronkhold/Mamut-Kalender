// 1. Firebase initialisieren
const firebaseConfig = {
  apiKey: "DEIN_KEY",
  authDomain: "DEIN_PROJECT.firebaseapp.com",
  projectId: "DEIN_PROJECT",
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// 2. Referenz auf ein Dokument (eine gemeinsame Liste)
const checklistDoc = db.collection("checklists").doc("main");

// 3. Beim ersten Mal: Aufgaben anlegen (oder auskommentieren, wenn schon vorhanden)
/*
checklistDoc.set({
  tasks: {
    task1: { label: "Stühle aufbauen", checked: false },
    task2: { label: "Beamer anschließen", checked: false },
    task3: { label: "Getränke vorbereiten", checked: false },
  }
});
*/

// 4. Live-Listener: reagiert, wenn jemand etwas ändert
checklistDoc.onSnapshot((doc) => {
  const data = doc.data();
  const tasks = data.tasks;
  const listEl = document.getElementById("taskList");
  listEl.innerHTML = ""; // Liste leeren

  Object.entries(tasks).forEach(([id, task]) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.checked;
    checkbox.addEventListener("change", () => {
      // 5. Änderung zurück in Firestore schreiben
      checklistDoc.update({
        [`tasks.${id}.checked`]: checkbox.checked
      });
    });
    label.appendChild(checkbox);
    label.append(" " + task.label);
    li.appendChild(label);
    listEl.appendChild(li);
  });
});
