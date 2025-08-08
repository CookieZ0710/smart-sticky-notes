const { ipcMain } = require('electron');
const { app, BrowserWindow } = require('electron');
const path = require('path');

let MainWindow;
const pinnedWindow = new Map();

function CreatePinnedWindow(note) {
    if(pinnedWindow.has(note.id)){
        pinnedWindow.get(note.id).focus();
        return;
    }
    const noteWindow = new BrowserWindow({
        width: 300,
        height: 200,
        alwaysOnTop: true,
        frame: false,
        resizable: true,
        transparent: false,
        title: 'Pinned Note',
        webPreferences:{
            contextIsolation: true,
            nodeIntegration: false,
        }    
    });

    pinnedWindow.set(note.id, noteWindow);

    noteWindow.on('closed', () => {
        MainWindow.webContents.send("note-window-closed", note.id)
        console.log("closing window", note.id);

        pinnedWindow.delete(note.id);
    });

    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>${note.title}</title>
        <style>
            body {
                margin: 0;
                padding: 0;
                background: ${note.color};
                font-family: sans-serif;
            }
            .titlebar{
                background: rgba(0, 0, 0, 0.2);
                padding: 0.3em 0.6em;
                display: flex;
                justify-content: space-between;
                align-items: center;
                -webkit-app-region: drag;
            }
            .close-btn {
                background: none;
                border: none;
                color: white;
                font-size: 1em;
                cursor: pointer;
                -webkit-app-region: no-drag;
            }
            .wrapper {
                padding: 1em;
            }
            h3 {
                margin: 0;
                font-size: 1.1rem;
            }
            p {
                margin-top: 0.5em;
                font-size: 0.95rem;
            }
        </style>
    </head>
    <body>
        <div class="titlebar">
            <span>${note.title}</span>
            <button class="close-btn" onclick="window.close()">✕</button>
        </div>
        <div class="wrapper">
            <p>${note.content}</p>
        </div>
    </body>
    </html>
    `;


    noteWindow.loadURL(
        "data:text/html;charset=utf-8,"+encodeURIComponent(html)
    );
}



function createMainWindow() {
    MainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
        }
    });

    MainWindow.loadURL('http://localhost:5173'); // Vite dev server
}

app.whenReady().then(() => {
    createMainWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createMainWindow();
        }
    });
});


app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});


// ipcMain.removeAllListeners('pin-note');
ipcMain.on("pin-note", (event, note) => {
    CreatePinnedWindow(note)

});


ipcMain.on("open-pin", (event, note) => {
    CreatePinnedWindow(note)

});


ipcMain.on("unpin-note", (event, noteId) =>{
    const Window = pinnedWindow.get(noteId);
    
    if(Window && !Window.isDestroyed()){
        Window.close();
        pinnedWindow.delete(noteId);
    } else {
        console.log("unpin skipped, window already closed")
    }
});
