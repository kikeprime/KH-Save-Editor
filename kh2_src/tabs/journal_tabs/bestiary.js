export function create_bestiary() {
    const kh2jdiv = document.getElementById("kh2jdiv");
    kh2jdiv.innerHTML = `
    <div>
        <div>
            <h3>Sub Entry:</h3>
            <select id="kh2jbtabs">
                <option value="The Heartless">The Heartless</option>
                <option value="The Nobodies">The Nobodies</option>
                <option value="Reaction Commands">Reaction Commands</option>
                <option value="Limits">${kh2.fm ? "Limits" : "Combo Attacks"}</option>
            </select>
        </div>
        <div id="kh2jbdiv"></div>
    </div>`;
    const kh2jbtabs = document.getElementById("kh2jbtabs");
    function tab_sel() {
        switch (kh2jbtabs.value) {
            case "The Heartless": {
                create_heartless();
                break;
            }
            case "The Nobodies": {
                create_nobodies();
                break;
            }
            case "Reaction Commands": {
                create_rcs();
                break;
            }
            case "Limits": {
                create_limits();
                break;
            }
        }
    }
    kh2jbtabs.addEventListener("change", tab_sel);
    tab_sel();
}

function create_heartless() {
    const kh2jbdiv = document.getElementById("kh2jbdiv");
    const heartless = `
    <div id="heartless">
        ${
            kh2.heartless_list
                .filter((k) => kh2.heartless_dict[k] < kh2.heartless.length)
                .map((label) => `
                <label style="display: flex; gap: 10px; align-items: center">
                    ${label}:
                    <input
                        type="number"
                        name=${kh2.heartless_dict[label]}
                        min=0
                        max=999999
                        step=1
                        value=${kh2.heartless[kh2.heartless_dict[label]]}
                    >
                </label>`)
                .join("")
        }
    </div>`;
    function world(x) {
        return kh2.boss_dict[x]["world"]
    }
    function flag(x) {
        return kh2.progress_dict[world(x)][kh2.boss_dict[x]["flag"]]
    }
    const bosses = `
    <div id="progress">
        ${
            kh2.boss_list
                .filter((k) => k != "Twilight Thorn")
                .map((label) => `
                <label style="display: flex; align-items: center">
                    <input
                        type="checkbox"
                        name="${world(label)}"
                        value=${flag(label)}
                        ${kh2.progress[world(label)][Math.floor(flag(label) / 16)] & (1 << flag(label) % 16) ? "checked" : ""}
                    >
                    ${label}
                </label>`)
                .join("")
        }
    </div>`;
    kh2jbdiv.innerHTML = `
    <div>
        <h3>Heartless Kill Counts:</h3>
        ${heartless}
        ${bosses}
    </div>`;
    heartless_callbacks();
    progress_flags_callbacks();
}

function heartless_callbacks() {
    const heartless = document.getElementById("heartless");
    heartless.addEventListener("change", (e) => {
        if (e.target.validity.valid)
            kh2.heartless[e.target.name] = e.target.value;
        e.target.value = kh2.heartless[e.target.name];
    });
}

function create_nobodies() {
    const kh2jbdiv = document.getElementById("kh2jbdiv");
    const nobodies = `
    <div id="nobodies">
        ${
            kh2.nobody_list
                .map((label) => `
                <label style="display: flex; gap: 10px; align-items: center">
                    ${label}:
                    <input
                        type="number"
                        name=${kh2.nobody_dict[label]}
                        min=0
                        max=999999
                        step=1
                        value=${kh2.nobodies[kh2.nobody_dict[label]]}
                    >
                </label>`)
                .join("")
        }
    </div>`;
    function world(x) {
        return kh2.boss_dict[x]["world"]
    }
    function flag(x) {
        return kh2.progress_dict[world(x)][kh2.boss_dict[x]["flag"]]
    }
    const bosses = `
    <div id="progress">
        ${
            kh2.boss_list
                .filter((k) => k == "Twilight Thorn")
                .map((label) => `
                <label style="display: flex; align-items: center">
                    <input
                        type="checkbox"
                        name="${world(label)}"
                        value=${flag(label)}
                        ${kh2.progress[world(label)][Math.floor(flag(label) / 16)] & (1 << flag(label) % 16) ? "checked" : ""}
                    >
                    ${label}
                </label>`)
                .join("")
        }
    </div>`;
    kh2jbdiv.innerHTML = `
    <div>
        <h3>Nobody Kill Counts:</h3>
        ${nobodies}
        ${bosses}
    </div>`;
    nobodies_callbacks();
    progress_flags_callbacks();
}

function progress_flags_callbacks() {
    const progress = document.getElementById("progress");
    progress.addEventListener("change", (e) => {
        const w = e.target.name
        if (e.target.checked)
            kh2.progress[w][Math.floor(e.target.value / 16)] |= (1 << e.target.value % 16);
        else
            kh2.progress[w][Math.floor(e.target.value / 16)] &= ~(1 << e.target.value % 16);
    });
}

function nobodies_callbacks() {
    const nobodies = document.getElementById("nobodies");
    nobodies.addEventListener("change", (e) => {
        if (e.target.validity.valid)
            kh2.nobodies[e.target.name] = e.target.value;
        e.target.value = kh2.nobodies[e.target.name];
    });
}

function create_rcs() {
    const kh2jbdiv = document.getElementById("kh2jbdiv");
    const rcs = `
    <div id="rcs">
        ${
            Object.entries(kh2.rc_list_dict)
                .filter(([label, value]) => kh2.rc_dict[value[0]] < kh2.rc_usage.length)
                .map(([label, value]) => `
                <div style="-webkit-text-size-adjust: 100%; text-size-adjust: 100%;">
                    <h3>${label}:</h3>
                    ${
                        value
                            .map((rc) => `
                            <label style="display: flex; gap: 10px; align-items: center">
                                ${rc}:
                                <input
                                    type="number"
                                    name=${kh2.rc_dict[rc]}
                                    min=0
                                    max=9999
                                    step=1
                                    value=${kh2.rc_usage[kh2.rc_dict[rc]]}
                                >
                            </label>`)
                            .join("")
                    }
                </div>`)
                .join("")
        }
    </div>`;
    kh2jbdiv.innerHTML = `
    <div>
        ${rcs}
    </div>`;
    rcs_callbacks();
}

function rcs_callbacks() {
    const rcs = document.getElementById("rcs");
    rcs.addEventListener("change", (e) => {
        if (e.target.validity.valid)
            kh2.rc_usage[e.target.name] = e.target.value;
        e.target.value = kh2.rc_usage[e.target.name];
    });
}

function create_limits() {
    const kh2jbdiv = document.getElementById("kh2jbdiv");
    const limit_usage = `
    <div id="limit_usage">
        ${
            kh2.limit_list
                .filter((k) => kh2.limit_dict[k] < kh2.limit_usage.length)
                .map((label) => `
                <label style="display: flex; gap: 10px; align-items: center">
                    ${label}:
                    <input
                        type="number"
                        name=${kh2.limit_dict[label]}
                        min=0
                        max=999999
                        step=1
                        value=${kh2.limit_usage[kh2.limit_dict[label]]}
                    >
                </label>`)
                .join("")
        }
    </div>`;
    kh2jbdiv.innerHTML = `
    <div>
        <h3>Limit Hit Counts:</h3>
        ${limit_usage}
    </div>`;
    limit_usage_callbacks();
}

function limit_usage_callbacks() {
    const limit_usage = document.getElementById("limit_usage");
    limit_usage.addEventListener("change", (e) => {
        if (e.target.validity.valid)
            kh2.limit_usage[e.target.name] = e.target.value;
        e.target.value = kh2.limit_usage[e.target.name];
    });
}
