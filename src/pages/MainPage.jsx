// Import Note, Folder and App.jsx Backend stuff
import NoteCard from "../components/NoteCard";
import FolderCard from "../components/FolderCard";
import "./MainPage.css";

// Main Thing, include all import from App.jsx
export default function MainPage({folders, selectedFolder, onOpenWindow, onCreateFolder, onCreateNote, onSelectFolder, notes, onPin, onUnpin}){

    // for filter out pinned note windows
    const pinnedNotes = notes.filter(note => note.pinned);

    return (
        // Top Default for Main Page
        <div className="main-page">
            <h1 className="page-title">
                Smart Sticky Notes
            </h1>


            {/* For pinned notes section at the top */}
            <div className="pinned-section">
                <h3>
                    Pinned Notes
                </h3>

                {pinnedNotes.map(note => (
                    <NoteCard
                        key={note.id}
                        id={note.id}
                        title={note.title}
                        content={note.content}
                        color={note.color}
                        pinned={note.pinned}
                        windowOpen ={note.windowOpen}
                        onEdit={() => console.log("Edit:", note.id)}
                        onOpenWindow = {onOpenWindow}
                        onPin={onPin}
                        onUnpin={onUnpin}
                    />
                ))}

            </div>

            {/* Main Contents */}
            <div className="notes-grid">
                {selectedFolder === null ? (    // Show Folders if not selected
                    <>
                    <h3>
                        Folders
                    </h3>

                    <div className="create-buttons">
                        <button onClick={onCreateFolder}>
                            New Folder
                        </button>

                    </div>

                    {folders.map(folder => (
                        <FolderCard
                            key = {folder.id}
                            id = {folder.id}
                            name = {folder.name}
                            color = {folder.color}
                            onClick= {onSelectFolder}
                        />
                    ))}
                    </>

                ) : (                           // Show Notes within selected Folder
                    <>
                    <h3>
                        Notes
                    </h3>
                    <button onClick={() => onSelectFolder(null)}>← Back to Folders</button>

                    <button onClick={onCreateNote}>Create Note</button>


                    {notes
                        .filter(note => note.folder === selectedFolder)
                        .map(note => (
                            <NoteCard
                                key={note.id}
                                id={note.id}
                                title={note.title}
                                content={note.content}
                                color={note.color}
                                pinned={note.pinned}
                                windowOpen ={note.windowOpen}
                                onEdit={() => console.log("Edit:", note.id)}
                                onOpenWindow = {onOpenWindow}
                                onPin={onPin}
                                onUnpin={onUnpin}
                            />
                    
                    ))}
                    </>
                )}
            </div>
        </div>
    );
}


