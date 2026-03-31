function add() {
    fetch('/guest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: getValue('name'),
            address: getValue('address')
        })
    }).then(() => alert("Gespeichert"));
}

function loadGuests() {
    fetch('/guests')
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById('list');
            list.innerHTML = "";

            data.forEach(g => {
                const li = document.createElement('li');
                li.innerText = g.name + " - " + g.address;
                list.appendChild(li);
            });
        });
}

function drawWinner() {
    fetch('/draw')
        .then(res => res.json())
        .then(w => {
            document.getElementById('winner').innerText =
                "Gewinner: " + w.name;
        });
}

function cleanup() {
    fetch('/cleanup', { method: 'DELETE' })
        .then(() => alert("Bereinigt"));
}

function getValue(id) {
    return document.getElementById(id).value;
}