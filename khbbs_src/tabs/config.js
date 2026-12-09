export function create_config() {
    const khbbsdiv = document.getElementById("khbbsdiv");
    const difficulty_options = `
    <option value=${0x08}>Beginner</option>
    <option value=${0x48}>Standard</option>
    <option value=${0x88}>Proud</option>
    ${khbbs.version > 0 ? `<option value=${0xC8}>Critical</option>` : ""}`;
    const difficulty = `
    <div>
        <h3>Difficulty:</h3>
        <select id="difficulty">
            ${difficulty_options}
        </select>
    </div>`;
    khbbsdiv.innerHTML = `
    <div>
        ${difficulty}
    </div>`;
    config_callbacks();
}

export function config_callbacks() {
    const difficulty = document.getElementById("difficulty");
    difficulty.value = khbbs.difficulty.value & 0xC8;
    difficulty.addEventListener("change", () => {
        khbbs.difficulty.value &= ~0xC8;
        khbbs.difficulty.value |= difficulty.value;
        khbbs.buffer[0x11] = difficulty.value >> 6;
    });
}
