export function create_character() {
    const khbbsdiv = document.getElementById("khbbsdiv");
    const c = khbbs.character;
    const weapon_options = Object.entries(khbbs.weapon_dict)
        .map(([label, value]) => `<option value=${value}>${label}</option>`)
        .join("");
    const weapon = `
    <div>
        <h3>Weapon:</h3>
        <select id="weapon">
            ${weapon_options}
        </select>
    </div>`;
    const exp = `
    <div>
        <h3>EXP:</h3>
        <input
            type="number"
            id="exp"
            min=-999999
            max=999999
            step=1
            value=${c.exp.value}
        >
    </div>`;
    const level = `
    <div>
        <h3>Level:</h3>
        <input
            type="number"
            id="level"
            min=1
            max=100
            step=1
            value=${c.level.value}
        >
    </div>`;
    const hp = `
    <div>
        <h3>HP:</h3>
        <input
            type="number"
            id="hp"
            min=0
            max=255
            step=1
            value=${c.hp.value}
        >
    </div>`;
    const maxhp = `
    <div>
        <h3>Max HP:</h3>
        <input
            type="number"
            id="maxhp"
            min=0
            max=255
            step=1
            value=${c.maxhp.value}
        >
    </div>`;
    const strength = `
    <div>
        <h3>Strength:</h3>
        <input
            type="number"
            id="strength"
            min=0
            max=255
            step=1
            value=${c.strength.value}
        >
    </div>`;
    const magic = `
    <div>
        <h3>Magic:</h3>
        <input
            type="number"
            id="magic"
            min=0
            max=255
            step=1
            value=${c.magic.value}
        >
    </div>`;
    const defense = `
    <div>
        <h3>Defense:</h3>
        <input
            type="number"
            id="defense"
            min=0
            max=255
            step=1
            value=${c.defense.value}
        >
    </div>`;
    const arena_level = `
    <div>
        <h3>Arena Level:</h3>
        <input
            type="number"
            id="arena_level"
            min=0
            max=30
            step=1
            value=${c.arena_level.value}
        >
    </div>`;
    const medals = `
    <div>
        <h3>Arena Medals:</h3>
        <input
            type="number"
            id="medals"
            min=0
            max=${0xFFFFFFFF}
            step=1
            value=${c.medals.value}
        >
    </div>`;
    const total_medals = `
    <div>
        <h3>Total Arena Medals:</h3>
        <input
            type="number"
            id="total_medals"
            min=0
            max=${0xFFFFFFFF}
            step=1
            value=${khbbs.total_medals.value}
        >
    </div>`;
    const res = ["Fire", "Blizzard", "Thunder", "Dark"]
        .map((label, value) => `
        <label style="display: flex; gap: 10px; align-items: center">
            ${label}: 
            <input
                type="number"
                min=-100
                max=100
                step=1
                value=${100 - c.resistances[value]}
                name=${value}
            > %
        </label>`)
        .join("");
    const resistances = `
    <div id="resistances">
        <h3>Resistances:</h3>
        ${res}
    </div>`;
    khbbsdiv.innerHTML = `
    <div>
        ${weapon}
        <div style="display: flex; gap: 20px">
            ${level}
            ${exp}
        </div>
        <div style="display: flex; gap: 20px">
            ${hp}
            ${maxhp}
        </div>
        The Base Stats are decided by the level. Changing them does nothing.
        <div style="display: flex; gap: 20px">
            ${strength}
            ${magic}
            ${defense}
        </div>
        The Resistances are decided by the equipped Screen abilities. Changing them does nothing.
        ${resistances}
        ${arena_level}
        <div style="display: flex; gap: 20px">
            ${medals}
            ${total_medals}
        </div>
    </div>`;
    character_callbacks();
}

function character_callbacks() {
    const c = khbbs.character;
    const weapon = document.getElementById("weapon");
    weapon.value = c.weapon.value;
    weapon.addEventListener("change", () => {
        c.weapon.value = weapon.value;
    });
    const level = document.getElementById("level");
    level.addEventListener("change", () => {
        if (level.validity.valid)
            c.level.value = level.value;
        level.value = c.level.value;
    });
    const exp = document.getElementById("exp");
    exp.addEventListener("change", () => {
        if (exp.validity.valid)
            c.exp.value = exp.value;
        exp.value = c.exp.value;
    });
    const hp = document.getElementById("hp");
    hp.addEventListener("change", () => {
        if (hp.validity.valid)
            c.hp.value = hp.value;
        hp.value = c.hp.value;
    });
    const maxhp = document.getElementById("maxhp");
    maxhp.addEventListener("change", () => {
        if (maxhp.validity.valid)
            c.maxhp.value = maxhp.value;
        maxhp.value = c.maxhp.value;
    });
    const strength = document.getElementById("strength");
    strength.addEventListener("change", () => {
        if (strength.validity.valid)
            c.strength.value = strength.value;
        strength.value = c.strength.value;
    });
    const magic = document.getElementById("magic");
    magic.addEventListener("change", () => {
        if (magic.validity.valid)
            c.magic.value = magic.value;
        magic.value = c.magic.value;
    });
    const defense = document.getElementById("defense");
    defense.addEventListener("change", () => {
        if (defense.validity.valid)
            c.defense.value = defense.value;
        defense.value = c.defense.value;
    });
    const resistances = document.getElementById("resistances");
    resistances.addEventListener("change", (e) => {
        if (e.target.type === "number") {
            if (e.target.validity.valid)
                c.resistances[e.target.name] = 100 - e.target.value
            e.target.value = 100 - c.resistances[e.target.name]
        }
    });
    const arena_level = document.getElementById("arena_level");
    arena_level.addEventListener("change", () => {
        if (arena_level.validity.valid)
            c.arena_level.value = arena_level.value;
        arena_level.value = c.arena_level.value;
    });
    const medals = document.getElementById("medals");
    medals.addEventListener("change", () => {
        if (medals.validity.valid)
            c.medals.value = medals.value;
        medals.value = c.medals.value;
    });
    const total_medals = document.getElementById("total_medals");
    total_medals.addEventListener("change", () => {
        if (total_medals.validity.valid)
            khbbs.total_medals.value = total_medals.value;
        total_medals.value = khbbs.total_medals.value;
    });
}
