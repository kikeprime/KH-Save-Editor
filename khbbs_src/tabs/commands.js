import * as tabs from "./commands_tabs/index.js"

export function create_commands() {
    const khbbsdiv = document.getElementById("khbbsdiv");
    khbbsdiv.innerHTML = `
    <div>
        <select id="khbbsctabs">
            <option value="Decks">Decks</option>
            <option value="Command List">Command List</option>
            <option value="Finishers">Finishers</option>
            <option value="Abilities">Abilities</option>
            <option value="D-Links">D-Links</option>
        </select>
        <div id="khbbscdiv"></div>
    </div>`;
    const khbbsctabs = document.getElementById("khbbsctabs");
    const khbbscdiv = document.getElementById("khbbscdiv");
    function tab_sel() {
        switch (khbbsctabs.value) {
            case "Decks": {
                tabs.create_decks();
                break;
            }
            default: {
                khbbscdiv.innerHTML = "";
                break;
            }
        }
    }
    khbbsctabs.addEventListener("change", tab_sel);
    tab_sel();
}
