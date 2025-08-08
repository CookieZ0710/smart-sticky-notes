import React from "react";
import "./FolderCard.css";

export default function FolderCard({id, name, color, onClick }){
    return (
        <div className="folder-card" 
        style={{backgroundColor: color}}
        onClick={() => onClick(id)}>  
            <div className="folder-tab" />
            <div className="folder-name">{name}</div>
            {/* add or change onclick stuff to use folder ID instead and 
            make sure the naming stuff matches with new select folder */}
        </div>
    );
}