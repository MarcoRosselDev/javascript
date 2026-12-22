const playersArr = [
    {
        name: 'maroc',
        position: 'goalkeeper',
        isCaptain: true
    },
    {
        name: 'medel',
        position: 'defender',
        isCaptain: false
    },
    {
        name: 'bufon',
        position: 'goalkeeper',
        isCaptain: false
    },
    {
        name: 'alexis sanchez',
        position: 'forward',
        isCaptain: false
    },
    {
        name: 'toti',
        position: 'forward',
        isCaptain: false
    },
    {
        name: 'messi',
        position: 'forward',
        isCaptain: false
    },
    {
        name: 'embape',
        position: 'forward',
        isCaptain: false
    },
    {
        name: 'pepito madafaka',
        position: 'midfielder',
        isCaptain: false
    },
    {
        name: 'robinhio',
        position: 'midfielder',
        isCaptain: false
    },
    {
        name: 'ronaldinhio',
        position: 'midfielder',
        isCaptain: false
    },
    {
        name: 'pepinhio pernambucano',
        position: 'defender',
        isCaptain: false
    },
    {
        name: 'mark',
        position: 'defender',
        isCaptain: false
    },
    {
        name: 'lusho',
        position: 'defender',
        isCaptain: false
    },
    {
        name: 'pepe',
        position: 'defender',
        isCaptain: false
    },
]

const footballTeam = {
    team: 'san pedro',
    year: 2026,
    headCoach: 'Lushito P.',
    players: playersArr
}

document.getElementById('team').innerText = footballTeam.team
document.getElementById('year').innerText = footballTeam.year
document.getElementById('head-coach').innerText = footballTeam.headCoach

const playersDiv = document.getElementById('player-cards')

function loadAll() {
    let inner = ''
    playersArr.forEach((player) => {
        inner+=`<div class="player-card">
            <h2>${player.isCaptain? '(Captain)': ''} ${player.name}</h2>
            <p>Position: ${player.position}</p>
        </div>
        `
    })
    playersDiv.innerHTML = inner
}
loadAll()

let playerSelect = document.getElementById('players')

playerSelect.addEventListener('change', () => handleSelect(playerSelect.value))

function filterPlayer(position) {
    // let inner = ''
    let filter = playersArr.filter(item => item.position === position)
    playersDiv.innerHTML= filter.map(player => {
        inner+=`<div class="player-card">
            <h2>${player.isCaptain? '(Captain)': ''} ${player.name}</h2>
            <p>Position: ${player.position}</p>
        </div>
        `
    }).join('')
}

function handleSelect(value) {
    if (!value || value === 'all') {
        loadAll()
    } else {
        filterPlayer(value)
    }
}