export function create_general() {
    const khbbsdiv = document.getElementById("khbbsdiv");
    const playtime = create_playtime();
    const world_options = Object.entries(khbbs.world_dict)
        .map(([value, label]) => `<option value=${value}>${label}</option>`)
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
            value=${khbbs.room.value}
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
            value=${khbbs.door.value}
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
            value=${khbbs.character.munny.value}
        >
    </div>`;
    khbbsdiv.innerHTML = `
    <div>
        ${playtime}
        <div style="display: flex; gap: 20px">
            ${world}
            ${room}
            ${door}
        </div>
        ${munny}
    </div>`;
    general_callbacks();
}

function create_playtime() {
    const playtime = khbbs.get_playtime(khbbs.playtime.value);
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
    </div>`;
}

function playtime_callbacks() {
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");
    function update_playtime() {
        if (
            hours.validity.valid &&
            minutes.validity.valid &&
            seconds.validity.valid
        ) {
            khbbs.playtime.value = khbbs.set_playtime(
                Number(hours.value),
                Number(minutes.value),
                Number(seconds.value),
                0,
            );
        }
        const [h, m, s, f, cs] = khbbs.get_playtime(khbbs.playtime.value);
        hours.value = h;
        minutes.value = m;
        seconds.value = s;
    }
    hours.addEventListener("change", update_playtime);
    minutes.addEventListener("change", update_playtime);
    seconds.addEventListener("change", update_playtime);
}

function general_callbacks() {
    playtime_callbacks();
    const world = document.getElementById("world");
    world.value = khbbs.world.value;
    world.addEventListener("change", () => {
        khbbs.world.value = world.value;
    });
    const room = document.getElementById("room");
    room.addEventListener("change", () => {
        if (room.validity.valid)
            khbbs.room.value = room.value;
        room.value = khbbs.room.value;
    });
    const door = document.getElementById("door");
    door.addEventListener("change", () => {
        if (door.validity.valid)
            khbbs.door.value = door.value;
        door.value = khbbs.door.value;
    });
    const munny = document.getElementById("munny");
    munny.addEventListener("change", () => {
        if (munny.validity.valid)
            khbbs.character.munny.value = munny.value;
        munny.value = khbbs.character.munny.value;
    });
}
