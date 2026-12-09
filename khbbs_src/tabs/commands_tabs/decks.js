export function create_decks() {
    const khbbscdiv = document.getElementById("khbbscdiv");
    const deck = `
    <div>
        <h3>Equipped Deck:</h3>
        <select id="deck">
            <option value=0>Deck 1</option>
            <option value=1>Deck 2</option>
            <option value=2>Deck 3</option>
        </select>
    </div>`;
    const deck_name = `
    <div>
        <h3>Deck Name:</h3>
        <input
            type="input"
            id="deck_name"
            value=""
        >
    </div>`;
    const cdeck = `
    <div>
        <h3>Deck:</h3>
        <select id="cdeck">
            <option value=0>Deck 1</option>
            <option value=1>Deck 2</option>
            <option value=2>Deck 3</option>
        </select>
    </div>`;
    let command_options = "<option value=-1>Empty</option>";
    for (let i = 0; i < khbbs.commands.length; i++)
        command_options += `<option value=${i}>Command ${i+1}</option>`;
    let battle_commands = `<div id="battle_commands">`;
    let action_commands = `<div id="action_commands">`;
    for (let i = 0; i < 10; i++) {
        const command = `
        <div style="margin-bottom: 100px">
            <select name=${i}>
                ${command_options}
            </select>
            <label name=${i} style="white-space: pre-wrap"></label>
        </div>`;
        if (i < 8)
            battle_commands += command;
        action_commands += command;
    }
    battle_commands += `</div>`;
    action_commands += `</div>`;
    const shotlock = `
    <div>
        <h3>Shotlock:</h3>
        <select id="shotlock">
            ${command_options}
        </select>
        <label id="shotlock_label" style="white-space: pre-wrap"></label>
    </div>`;
    khbbscdiv.innerHTML = `
    <div>
        ${deck}
        ${cdeck}
        ${deck_name}
        <h3>Battle Commands:</h3>
        ${battle_commands}
        <h3>Action Commands:</h3>
        ${action_commands}
        ${shotlock}
    </div>`;
    decks_callbacks();
}

function decks_callbacks() {
    const deck = document.getElementById("deck");
    deck.value = khbbs.deck.value;
    deck.addEventListener("change", () => {
        khbbs.deck.value = deck.value;
    });
    const cdeck = document.getElementById("cdeck");
    const deck_name = document.getElementById("deck_name");
    deck_name.addEventListener("change", () => {
        khbbs.decks[cdeck.value].name = deck_name.value;
        deck_name.value = khbbs.decks[cdeck.value].name.replace(/\0+$/, "");
    })
    const battle_commands = document.getElementById("battle_commands");
    const shotlock = document.getElementById("shotlock");
    const shotlock_label = document.getElementById("shotlock_label");
    shotlock.addEventListener("change", () => {
        khbbs.decks[cdeck.value].shotlock.id.value = shotlock.value;
        shotlock_label.innerHTML = String(khbbs.commands[shotlock.value]);
    });
    function deck_sel() {
        deck_name.value = khbbs.decks[cdeck.value].name.replace(/\0+$/, "");
        shotlock.value = khbbs.decks[cdeck.value].shotlock.id.value;
        shotlock_label.innerHTML = String(khbbs.commands[shotlock.value]);
        battle_commands.querySelectorAll("select")
            .forEach(command => {
                command.value = khbbs.decks[cdeck.value].battle_commands[command.name].id.value;
                const label = battle_commands.querySelectorAll("label")[command.name];
                label.innerHTML = command.value == -1 ? "Empty" : String(khbbs.commands[command.value]);
                command.addEventListener("change", () => {
                    khbbs.decks[cdeck.value].battle_commands[command.name].id.value = command.value;
                    label.innerHTML = command.value == -1 ? "Empty" : String(khbbs.commands[command.value]);
                });
            });
        action_commands.querySelectorAll("select")
            .forEach(command => {
                command.value = khbbs.decks[cdeck.value].action_commands[command.name].id.value;
                const label = action_commands.querySelectorAll("label")[command.name];
                label.innerHTML = command.value == -1 ? "Empty" : String(khbbs.commands[command.value]);
                command.addEventListener("change", () => {
                    khbbs.decks[cdeck.value].action_commands[command.name].id.value = command.value;
                    label.innerHTML = command.value == -1 ? "Empty" : String(khbbs.commands[command.value]);
                });
            });
    }
    cdeck.addEventListener("change", deck_sel);
    deck_sel();
}
