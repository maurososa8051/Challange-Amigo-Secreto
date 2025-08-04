let listaAmigos = []; // Array para almacenar los nombres de los amigos

function agregarAmigo(){//Funcion para agregar amigos

    let amigo = document.getElementById('amigo').value.trim(); // Obtiene el valor del campo de entrada
   
    if (amigo === ''){
        alert('Por favor ingrese un nombre.'); // Verifica que el campo no este vacio 
        return;
    }

    if (amigo.length < 3){
        alert('El nombre debe contener al menos 3 caracteres.'); // Verifica que el nombre tenga al menos 3 caracteres
        return;
    }

    if (listaAmigos.includes(amigo)){
        alert('El nombre ya se encuentra en la lista.'); // Verifica que el nombre no se repita
        return;
    }

    listaAmigos.push(amigo); // Agrega un nombre a al array listaAmigos

    document.getElementById('amigo').value = ''; // Limpia el campo de entrada

    mostrarLista(); // Llama a la funcion mostrarLista para actuallizar la lista de amigos
}

function sortearAmigo(){

    if (listaAmigos.length < 3){
        alert('Debe de haber al menos 3 amigos para poder realizar el sorteo.'); // Verifica que haya al menos 3 nombres en el array
        return;
    }

    let amigoSorteado = Math.floor(Math.random() * listaAmigos.length); // Genera un indice aleatorio basado en la longuitud del array listaAmigos

    let amigo = listaAmigos[amigoSorteado]; // Selecciona un nombre al azar del array listaAmigos

    document.getElementById('resultado') .innerHTML = `Tu amigo secreto es: ${amigo}`; // Muestra el nombre sorteado en el elemento con id resultado
}

function mostrarLista() { // Funcion para mostrar la lista de amigos en el HTML

    let listaHTML = document.getElementById('listaAmigos'); // Obtiene el elemento de la lista HTML donde se mostraran los amigos

    listaHTML.innerHTML = ""; // Limpiar la lista antes de volver a llenarla

    for (let i = 0; i < listaAmigos.length; i++) { // Reccorre el array listaAmigos
        let li = document.createElement("li"); // Crea un nuevo elemento en la lista HTML
        li.textContent = listaAmigos[i]; // Crea un nuevo elemento de lista con el nombre del amigo
        listaHTML.appendChild(li); // Agrega el nuevo elemento de lista al elmento de lista HTML
    }
}