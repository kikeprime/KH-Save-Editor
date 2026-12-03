export function create_general() {
    const kh1div = document.getElementById("kh1div");
    const playtime = create_playtime();
    const level_sys = !kh1.level_sys ? "" : `
    <label style="display: flex; align-items: center; gap: 10px">
        Preview Level:
        <input
            type="number"
            id="level_sys"
            value=${kh1.level_sys.value}
            min=0
            max=100
            step=1
        >
    </label>`;
    const munny_sys = !kh1.munny_sys ? "" : `
    <label style="display: flex; align-items: center; gap: 10px">
        Preview Munny:
        <input
            type="number"
            id="munny_sys"
            value=${kh1.munny_sys.value}
            min=0
            max=999999
            step=1
        >
    </label>`;
    const room_sys = !kh1.room_sys ? "" : `
    <label style="display: flex; align-items: center; gap: 10px">
        Preview Room:
        <input
            type="text"
            id="room_sys"
            value="${kh1.room_sys.value.replace(/\0+$/, "")}"
        >
    </label>`;
    const difficulty_sys = !kh1.difficulty_sys ? "" : `
    <label style="display: flex; align-items: center; gap: 10px">
        Preview Difficulty:
        <select id="difficulty_sys">
            <option value=0>${kh1.fm ? "Beginner" : "Normal"}</option>
            <option value=1>${kh1.fm ? "Standard" : "Expert"}</option>
            ${kh1.fm ? "<option value=2>Proud</option>" : ""}
        </select>
    </label>`;
    const curve = `
    <div>
        <h3>Leveling curve:</h3>
        <select id="curve">
            <option value=0>Dawn</option>
            <option value=1>Midday</option>
            <option value=2>Dusk</option>
        </select>
    </div>`;
    const path = `
    <div>
        <h3>Path:</h3>
        <select id="path">
            <option value=0>Warrior</option>
            <option value=1>Guardian</option>
            <option value=2>Mystic</option>
        </select>
    </div>`;
    const world_options = Object.entries(kh1.world_dict)
        .map(([value, label]) => `\n\t<option value=${value}>${label}</option>`)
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
            value=${kh1.room.value}
        >
    </div>`;
    const set = `
    <div>
        <h3>Set:</h3>
        <input
            type="number"
            id="set"
            min=0
            max=255
            step=1
            value=${kh1.set.value}
        >
    </div>`;
    const party_options = Object.entries(kh1.character_dict)
        .map(([label, value]) => `\n\t<option value=${value}>${label}</option>`)
        .join("");
    const party = `
    <div>
        <h3>Party:</h3>
        <div style="display: flex">
            <select id="leader" disabled=true>
                ${party_options}
            </select>
            <select id="friend1">
                ${party_options}
            </select>
            <select id="friend2">
                ${party_options}
            </select>
            <select id="friend3">
                ${party_options}
            </select>
        </div>
    </div>`;
    const munny = `
    <div>
        <h3>Munny:</h3>
        <input
            type="number"
            id="munny"
            min=0
            max=999999
            step=1
            value=${kh1.munny.value}
        >
    </div>`;
    kh1div.innerHTML = `
    <div>
        ${playtime}
        <table border="1px">
            ${kh1.playtime != null ? "<h3>Load Menu Preview:</h3>" : ""}
            ${level_sys}
            ${munny_sys}
            ${room_sys}
            ${difficulty_sys}
        </table>
        <div style="display: flex; gap: 20px">
            ${curve}
            ${path}
        </div>
        <div style="display: flex; gap: 20px">
            ${world}
            ${room}
            ${set}
        </div>
        ${party}
        ${munny}
    </div>`;
    general_callbacks();
}

function create_playtime() {
    if (kh1.playtime != null) {
        const playtime = kh1.get_playtime();
        console.log(`Playtime: ${playtime}`);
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
    return "";
}

function playtime_callbacks() {
    const playtime = document.getElementById("playtime");
    if (playtime == null)
        return;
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
            kh1.set_playtime(
                Number(hours.value),
                Number(minutes.value),
                Number(seconds.value),
                Number(fraction.value),
            );
        }
        const [h, m, s, f, cs] = kh1.get_playtime();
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
    if (kh1.level_sys) {
        const level_sys = document.getElementById("level_sys");
        level_sys.addEventListener("change", () => {
            if (level_sys.validity.valid)
                kh1.level_sys.value = level_sys.value;
            level_sys.value = kh1.level_sys.value;
        });
    }
    if (kh1.munny_sys) {
        const munny_sys = document.getElementById("munny_sys");
        munny_sys.addEventListener("change", () => {
            if (munny_sys.validity.valid)
                kh1.munny_sys.value = munny_sys.value;
            munny_sys.value = kh1.munny_sys.value;
        });
    }
    if (kh1.room_sys) {
        const room_sys = document.getElementById("room_sys");
        room_sys.addEventListener("change", () => {
            if (room_sys.validity.valid)
                kh1.room_sys.value = room_sys.value;
            room_sys.value = kh1.room_sys.value.replace(/\0+$/, "");
        });
    }
    if (kh1.difficulty_sys) {
        const difficulty_sys = document.getElementById("difficulty_sys");
        difficulty_sys.value = kh1.difficulty_sys.value;
        difficulty_sys.addEventListener("change", () => {
            kh1.difficulty_sys.value = difficulty_sys.value;
        });
    }
    const curve = document.getElementById("curve");
    curve.value = kh1.curve.value;
    curve.addEventListener("change", () => {
        kh1.curve.value = curve.value;
    });
    const path = document.getElementById("path");
    path.value = kh1.path.value;
    path.addEventListener("change", () => {
        kh1.path.value = path.value;
    });
    const world = document.getElementById("world");
    world.value = kh1.world.value;
    world.addEventListener("change", () => {
        kh1.world.value = world.value;
    });
    const room = document.getElementById("room");
    room.addEventListener("change", () => {
        if (room.validity.valid)
            kh1.room.value = room.value;
        room.value = kh1.room.value;
    });
    const set = document.getElementById("set");
    set.addEventListener("change", () => {
        if (set.validity.valid)
            kh1.set.value = set.value;
        set.value = kh1.set.value;
    });
    const leader = document.getElementById("leader");
    leader.value = kh1.party[0];
    leader.addEventListener("change", () => {
        kh1.party[0] = leader.value;
    });
    const friend1 = document.getElementById("friend1");
    friend1.value = kh1.party[1];
    friend1.addEventListener("change", () => {
        kh1.party[1] = friend1.value;
    });
    const friend2 = document.getElementById("friend2");
    friend2.value = kh1.party[2];
    friend2.addEventListener("change", () => {
        kh1.party[2] = friend2.value;
    });
    const friend3 = document.getElementById("friend3");
    friend3.value = kh1.party[3];
    friend3.addEventListener("change", () => {
        kh1.party[3] = friend3.value;
    });
    const munny = document.getElementById("munny");
    munny.addEventListener("change", () => {
        if (munny.validity.valid)
            kh1.munny.value = munny.value;
        munny.value = kh1.munny.value;
    });
}
