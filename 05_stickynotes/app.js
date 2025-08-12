// Load notes from localStorage when page loads
window.onload = function () {
    loadNotes();
  };
  
  // Store notes in an array
  let notes = [];
  
  // Add a new note
  function addNote() {
    const input = document.getElementById("noteInput");
    const noteText = input.value.trim();
  
    if (noteText) {
      notes.push(noteText); // Add to array
      saveNotes();          // Save to localStorage
      input.value = "";     // Clear input
      loadNotes();          // Reload display
    }
  }
  
  // Save notes to localStorage
  function saveNotes() {
    localStorage.setItem("myNotes", JSON.stringify(notes));
  }
  
  // Load notes from localStorage and display them
  function loadNotes() {
    const saved = localStorage.getItem("myNotes");
    notes = saved ? JSON.parse(saved) : [];
  
    const container = document.getElementById("notesContainer");
    container.innerHTML = ""; // Clear previous
  
    notes.forEach((note, index) => {
      const div = document.createElement("div");
      div.className = "note";
      div.textContent = note;
  
      // Add delete button
      const delBtn = document.createElement("button");
      delBtn.textContent = "❌";
      delBtn.onclick = function () {
        deleteNote(index);
      };
  
      div.appendChild(delBtn);
      container.appendChild(div);
    });
  }
  
  // Delete a note
  function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
    loadNotes();
  }
  //happy happy :) its working :)