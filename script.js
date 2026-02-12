//funciones

function agregarNota(){
    //variables
    const noteInput = document.getElementById('noteInput');
    const noteList = document.getElementById('noteList');

    if (noteInput.value.trim()!==""){
        const newNote = document.createElement('li');
        //crear un nuevo contenedor para el li
        //para la nota
        const noteContent = document.createElement('span');
        noteContent.textContent = noteInput.value
        //crear el boton de eliminar
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Borra tu nota pe csmr';
        deleteButton.classList.add('deleteButton');
        deleteButton.onclick = function(){
            noteList.removeChild(newNote);
        }

    
        newNote.appendChild(noteContent);
        newNote.appendChild(deleteButton);
        noteList.appendChild(newNote);
        noteInput.value = "";
    }
    else{
        alert('Escribe bien pe soli.')
    }
}