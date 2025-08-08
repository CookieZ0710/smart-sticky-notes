import React, { useEffect, useState, useRef } from "react";
import MainPage from "./pages/MainPage";


function App() {

// ========== DATA STORE ========== (may need to move to SQLite)
  const [notes, setNotes] = useState([    //Data Struct for Notes
    {
      id: 1,
      title: "GOON",
      content: "sybau, just do it gooner!",
      color: "#ECE763",
      pinned: false,
      windowOpen: false,
      folder: 1
    },
    {
      id: 2,
      title: "Lunch",
      content: "RM12.5 + RM3.5",
      color: "#cf7200ff",
      pinned: false,
      windowOpen: false,
      folder: 2
    },
    {
      id: 3,
      title: "stimming",
      content: "im stimming",
      color: "#7a98f2ff",
      pinned: false,
      windowOpen: false,
      folder: 1
    },
    {
      id: 4,
      title: "must be pinned",
      content: "pls pin me i beg u",
      color: "#f27a7aff",
      pinned: true,
      windowOpen: true,
      folder: 3
    },
    {
      id: 5,
      title: "never pin me",
      content: "pin me and destruction of realms shall follow",
      color: "#f27ae8ff",
      pinned: false,
      windowOpen: false,
      folder: 3
    }
  ]);

  const [folders, setFolders] = useState([    //Data Struct for Folders
    {id: 1, name: "GOONING", color: "#ec6a63ff"},
    {id: 2, name: "Money", color: "#00be3fff"},
    {id: 3, name: "Test", color: "#ECE763"},
  ])

  const [selectedFolder, setSelectFolder] = useState(null);


// ========== FUNCTION ==========
// For selecting folder to show on main
  function handleSelectFolder(folderId) {   //change to use ID instead and test with FolderCard.jsx
    setSelectFolder(folderId);
    console.log("Folder selected:", folderId);
  }


// For creating new folder
  function handleCreateFolder() {
    const NewFolder = {
      id: `${folders.length + 1}`,
      name: `New Folder ${folders.length + 1}`,
      color: 'yellow',
    };
    setFolders([...folders, NewFolder]);
  };


// For creating new note in folder
  function handleCreateNote() {
    if(!selectedFolder) return;

    const NewNote = {
      id: `${notes.length + 1}`,
      title: `New Note ${notes.length + 1}`,
      content: "this is a test created note",
      color: 'yellow',
      pinned: false,
      windowOpen: false,
      folder: selectedFolder
    };
    setNotes([...notes, NewNote]);
  }


//Handling note pin logic (includes moving note info to main.js)
  function handlePin(noteId) {
    if(hasSentPin.current.has(noteId)){
      console.log("Dup pin window ID: ", noteId);
      return;
    }

    const NoteToPin = notes.find(note => note.id === noteId);
    if(!NoteToPin) return;

    const UpdatedNote = {...NoteToPin, pinned: true, windowOpen: true};
    setNotes(prev => 
      prev.map(n => (
        n.id === noteId ? UpdatedNote : n
      ))
    );

    console.log("Pin triggered for ID:", noteId);

    hasSentPin.current.add(noteId);

    window.api.send("pin-note", UpdatedNote);


  };


// Handle unpinning (no need for moving to main.js)
  function handleUnpin(noteId) {
    setNotes(prev => 
      prev.map(n => (
        n.id === noteId ? {...n, pinned: false, windowOpen: false} : n
      ))
    );

    hasSentPin.current.delete(noteId);

    console.log("Unpin triggered for ID:", noteId);

    window.api.send("unpin-note", noteId);
  };


  function handleOpenWindow(noteId) {
    
    const NoteToOpen = notes.find(note => note.id === noteId);
    if(!NoteToOpen) return;

    const UpdatedNote = { ...NoteToOpen, windowOpen: true};

    setNotes(prev => 
      prev.map(n => (
        n.id === noteId? UpdatedNote : n
      ))
    );

    window.api.send("open-pin", UpdatedNote);
  }


// ========== useEffect Updates ==========
  //add a function to read all notes and send API signal for each pinned true
  const hasInitialized = useRef(false);
  const hasSentPin = useRef(new Set());

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    notes.forEach((note) => {
      if(note.pinned && note.windowOpen && !hasSentPin.current.has(note.id)) {
        hasSentPin.current.add(note.id);

        console.log("startup window for ID: ", note.id);

        window.api.send("open-pin", note);
      }
    });
  }, []);


  useEffect(() => {
    window.api.receive("note-window-closed", (noteId) => {
      console.log("Note Window closed for ID: ", noteId);

      setNotes(prev => 
        prev.map(n => 
          n.id === noteId ? {...n, windowOpen: false} : n
        )
      );

      hasSentPin.current.delete(noteId);
    })
  }, []);


//SEND IT ALL TO MAIN PAGE
  return (
    <MainPage 
      folders = {folders}
      selectedFolder = {selectedFolder}
      onOpenWindow = {handleOpenWindow}
      onCreateFolder = {handleCreateFolder}
      onCreateNote = {handleCreateNote}
      onSelectFolder = {handleSelectFolder}
      notes = {notes}
      onPin = {handlePin}
      onUnpin = {handleUnpin}
    />
  );

}

export default App;