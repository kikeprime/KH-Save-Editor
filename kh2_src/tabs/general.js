export function create_general() {
    const kh2div = document.getElementById("kh2div");
    const playtime = create_playtime();
    const path = `
    <div>
        <h3>Path:</h3>
        <select id="path">
            <option value=0>Warrior</option>
            <option value=1>Guardian</option>
            <option value=2>Mystic</option>
        </select>
    </div>`;
    const world_options = Object.entries(kh2.world_dict)
        .map(([label, value]) => `\n\t<option value=${value}>${label}</option>`)
        .join("");
    const world = `
    <div>
        <h3>World:</h3>
        <select id="world">
            ${world_options}
        </select>
    </div>`;
    const room = `
    <div>
        <h3>Room:</h3>
        <input
            type="number"
            id="room"
            min=0
            max=255
            step=1
            value=${kh2.room.value}
        >
    </div>`;
    const door = `
    <div>
        <h3>Door:</h3>
        <input
            type="number"
            id="door"
            min=0
            max=255
            step=1
            value=${kh2.door.value}
        >
    </div>`;
    const munny = `
    <div>
        <h3>Munny:</h3>
        <input
            type="number"
            id="munny"
            min=0
            max=${0xFFFFFFFF}
            step=1
            value=${kh2.munny.value}
        >
    </div>`;
    const exp = `
    <div>
        <h3>EXP:</h3>
        <input
            type="number"
            id="exp"
            min=0
            max=${0xFFFFFFFF}
            step=1
            value=${kh2.exp.value}
        >
    </div>`;
    const form_options = Object.entries(kh2.fm ? kh2.form_fm_dict : kh2.form_dict)
        .map(([label, value]) => `\n\t<option value=${value}>${label}</option>`)
        .join("");
    const current_form = `
    <div>
        <h3>Current Form:</h3>
        <select id="current_form">
            ${form_options}
        </select>
    </div>`;
    const summon_options = Object.entries(kh2.summon_dict)
        .map(([label, value]) => `\n\t<option value=${value}>${label}</option>`)
        .join("");
    const current_summon = `
    <div>
        <h3>Current Summon:</h3>
        <select id="current_summon">
            ${summon_options}
        </select>
    </div>`;
    kh2div.innerHTML = `
    <div>
        ${playtime}
        ${path}
        <div style="display: flex; gap: 20px">
            ${world}
            ${room}
            ${door}
        </div>
        <div style="display: flex; gap: 20px">
            ${munny}
            ${exp}
        </div>
        <div style="display: flex; gap: 20px">
            ${current_form}
            ${current_summon}
        </div>
    </div>`;
    general_callbacks();
}

function create_playtime() {
    const playtime = kh2.get_playtime(kh2.playtimes[0]);
    return `
    <h3>Playtime:</h3>
    <div id="playtime" style="display: flex; gap: 20px">
        <input
            type="number"
            id="hours"
            min=0
            max=400
            step=1
            value=${playtime[0]}
        >
        <input
            type="number"
            id="minutes"
            min=0
            max=59
            step=1
            value=${playtime[1]}
        >
        <input
            type="number"
            id="seconds"
            min=0
            max=59
            step=1
            value=${playtime[2]}
        >
        <input
            type="number"
            id="fraction"
            min=0
            max=59
            step=1
            value=${playtime[3]}
        >
        <input
            type="number"
            id="centiseconds"
            min=0
            max=99
            step=1
            value=${playtime[4]}
            disabled=true
        >
    </div>`;
}

function playtime_callbacks() {
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");
    const fraction = document.getElementById("fraction");
    const centiseconds = document.getElementById("centiseconds");
    function update_playtime() {
        if (
            hours.validity.valid &&
            minutes.validity.valid &&
            seconds.validity.valid &&
            fraction.validity.valid
        ) {
            kh2.playtimes[0] = kh2.set_playtime(
                Number(hours.value),
                Number(minutes.value),
                Number(seconds.value),
                Number(fraction.value),
            );
        }
        const [h, m, s, f, cs] = kh2.get_playtime(kh2.playtimes[0]);
        hours.value = h;
        minutes.value = m;
        seconds.value = s;
        fraction.value = f;
        centiseconds.value = cs;
    }
    hours.addEventListener("change", update_playtime);
    minutes.addEventListener("change", update_playtime);
    seconds.addEventListener("change", update_playtime);
    fraction.addEventListener("change", update_playtime);
}

function general_callbacks() {
    playtime_callbacks();
    const path = document.getElementById("path");
    path.value = kh2.characters[0].path.value;
    path.addEventListener("change", () => {
        kh2.characters[0].path.value = path.value;
    });
    const world = document.getElementById("world");
    world.value = kh2.world.value;
    world.addEventListener("change", () => {
        kh2.world.value = world.value;
    });
    const room = document.getElementById("room");
    room.addEventListener("change", () => {
        if (room.validity.valid)
            kh2.room.value = room.value;
        room.value = kh2.room.value;
    });
    const door = document.getElementById("door");
    door.addEventListener("change", () => {
        if (door.validity.valid)
            kh2.door.value = door.value;
        door.value = kh2.door.value;
    });
    const munny = document.getElementById("munny");
    munny.addEventListener("change", () => {
        if (munny.validity.valid)
            kh2.munny.value = munny.value;
        munny.value = kh2.munny.value;
    });
    const exp = document.getElementById("exp");
    exp.addEventListener("change", () => {
        if (exp.validity.valid)
            kh2.exp.value = exp.value;
        exp.value = kh2.exp.value;
    });
    const current_form = document.getElementById("current_form");
    current_form.value = kh2.current_form.value;
    current_form.addEventListener("change", () => {
        kh2.current_form.value = current_form.value;
    });
    const current_summon = document.getElementById("current_summon");
    current_summon.value = kh2.current_summon.value;
    current_summon.addEventListener("change", () => {
        kh2.current_summon.value = current_summon.value;
    });
}
