import React from "react";
import { FiEdit} from "react-icons/fi";
import { LuAppWindow, LuPin, LuPinOff } from "react-icons/lu";
import "./NoteCard.css";

export default function NoteCard({ id, title, content, color, pinned, windowOpen, onOpenWindow, onEdit, onPin, onUnpin }){
    return (
        <div className="note-card" style={{backgroundColor: color}}>  
            <h3>
                {title}
            </h3>

            <p>
                {content}
            </p>

            <div className="button-corner">
                {/* if pinned, add pin icon */}
                {pinned && (
                    <button className="static-pinned">
                        <LuPin />
                    </button>
                )}
                <div className="hover-buttons">
                    <button onClick={() => console.log("this button has been clicked")} title="Edit">
                        <FiEdit /> 
                    </button>
                    
                    {pinned ? (
                        <>
                            <button onClick={() => onUnpin(id)} title="Unpin">
                                <LuPinOff />
                            </button>
                            
                            {windowOpen ? (
                                <button onClick={() => onOpenWindow(id)} title="Open Window">
                                    <LuAppWindow />
                                </button>
                            ) : null}
                        </>
                    ) : (
                        <button onClick={() => onPin(id)} title="Pin">
                            <LuPin />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}