import * as dt from "../kh1_src/datatypes.js"
import dicts from "./khbbs_dicts.js"
import * as h from "./khbbs_helper.js"
import * as tabs from "./tabs/index.js"

export default class KHBBS {
    constructor(file, version) {
        this.file = file
        this.version = version;
        if (this.version == 0)
            this.filesize = 0x10970;
        else if (this.version == 1)
            this.filesize = 0x11B40;
        else if (this.version == 2)
            this.filesize = 0x11E50;
        dicts(this);
        this.loaded = this._load();
    }
    
    async _load() {
        const buffer = await this.file.arrayBuffer();
        this.buffer = new Uint8Array(buffer);
        this.data = new DataView(buffer);
        this.parse_data();
    }
    
    async load_sys(file) {
        this.sysfile = file
        const buffer = await this.sysfile.arrayBuffer();
        this.sysbuffer = new Uint8Array(buffer);
        this.sysdata = new DataView(buffer);
    }
    
    parse_data() {
        this.header = dt.Array(dt.U8, 0x04, 0x00, this.data);
        this.ver = new dt.U32(0x04, this.data);
        this.size = new dt.U32(0x08, this.data);
        this.checksum = new dt.U32(0x0C, this.data);
        // this.difficulty = new dt.U8(0x11, this.data); // Zero EXP needs it to be displayed
        this.world = new dt.U8(0x14, this.data);
        this.room = new dt.U8(0x15, this.data);
        this.door = new dt.U8(0x16, this.data);
        this.character_type = new dt.U8(0x17, this.data);
        this.playtime = new dt.U32(0x18, this.data);
        if (this.version == 0)
            this.parse_data_vanilla_jp();
        else if (this.version == 1)
            this.parse_data_vanilla_usa();
        else if (this.version == 2)
            this.parse_data_fm();
    }
    
    parse_data_vanilla_jp() {
        this.commands = [];
        for (let i = 0; i < 0x200; i++) {
            this.commands.push(
                new h.KHBBSCommand(0x33FC+i*0x0A, this.data, this.fm),
            );
        }
        this.abilities = [];
        this.ability_list.forEach((name, i) => {
            this.abilities[name] = new h.KHBBSAbility(name, 0x4CB0+i*0x04, this.data);
        });
        this.finishers = [];
        for (let i = 0; i < 16; i++) {
            this.finishers.push(
                new h.KHBBSFinisher(0x53F0+i*0x08, this.data),
            );
        }
        this.dlinks = [];
        for (let i = 0; i < 20; i++) {
            this.dlinks.push(
                new h.KHBBSDLink(0x5470+i*0x08, this.data),
            );
        }
        this.finisher_names = [];
        for (let i = 0; i < 16; i++) {
            this.finisher_names.push(
                new h.KHBBSFinisherName(0x5510+i*0x14, 0x0A, this.buffer),
            );
        }
        this.character = new h.KHBBSCharacter(this.name, 0x5654, this.data, this.version);
        this.decks = [];
        for (let i = 0; i < 3; i++) {
            this.decks.push(
                new h.KHBBSDeck(0x56B0+i*0xB2, this.data, this.fm),
            );
        }
        this.deck = new dt.U8(0x58D8, this.data);
        this.difficulty = new dt.U8(0x58FC, this.data);
        this.total_medals = new dt.U32(0xF7B8, this.data);
        this.arena_missions = dt.Array(dt.U8, 4, 0xF7BC, this.data);
    }
    
    parse_data_vanilla_usa() {
        this.commands = [];
        for (let i = 0; i < 0x200; i++) {
            this.commands.push(
                new h.KHBBSCommand(0x3488+i*0x0A, this.data, this.fm),
            );
        }
        this.abilities = {};
        this.ability_list.forEach((name, i) => {
            this.abilities[name] = new h.KHBBSAbility(name, 0x4D3C+i*0x04, this.data);
        });
        this.finishers = [];
        for (let i = 0; i < 16; i++) {
            this.finishers.push(
                new h.KHBBSFinisher(0x561C+i*0x08, this.data),
            );
        }
        this.dlinks = [];
        for (let i = 0; i < 21; i++) {
            this.dlinks.push(
                new h.KHBBSDLink(0x5470+i*0x08, this.data),
            );
        }
        this.finisher_names = [];
        for (let i = 0; i < 16; i++) {
            this.finisher_names.push(
                new h.KHBBSFinisherName(0x5744+i*0x26, 0x13, this.buffer),
            );
        }
        this.character = new h.KHBBSCharacter(this.name, 0x59A8, this.data, this.version);
        this.decks = [];
        for (let i = 0; i < 3; i++) {
            this.decks.push(
                new h.KHBBSDeck(0x5A04+i*0xC4, this.data, this.fm),
            );
        }
        this.deck = new dt.U8(0x5C60, this.data);
        this.difficulty = new dt.U8(0x5C84, this.data);
        this.total_medals = new dt.U32(0xFBC8, this.data);
        this.arena_missions = dt.Array(dt.U8, 4, 0xFBCC, this.data);
        this.racing_times = dt.Array(dt.F32, 4, 0x11AFC, this.data);
    }
    
    parse_data_fm() {
        this.commands = [];
        for (let i = 0; i < 0x200; i++) {
            this.commands.push(
                new h.KHBBSCommand(0x3498+i*0x0A, this.data, this.fm),
            );
        }
        this.abilities = {};
        this.ability_list.forEach((name, i) => {
            this.abilities[name] = new h.KHBBSAbility(name, 0x4D64+i*0x04, this.data);
        });
        this.command_styles = dt.Array(dt.U8, 13, 0x4DDD, this.data);
        this.unversed_killed = new dt.U32(0x4F18, this.data);
        this.finishers = [];
        for (let i = 0; i < 16; i++) {
            this.finishers.push(
                new h.KHBBSFinisher(0x5644+i*0x08, this.data),
            );
        }
        this.dlinks = [];
        for (let i = 0; i < 21; i++) {
            this.dlinks.push(
                new h.KHBBSDLink(0x56C4+i*0x08, this.data),
            );
        }
        this.finisher_names = [];
        for (let i = 0; i < 16; i++) {
            this.finisher_names.push(
                new h.KHBBSFinisherName(0x576C+i*0x26, 0x13, this.buffer),
            );
        }
        this.character = new h.KHBBSCharacter(this.name, 0x59D0, this.data, this.version);
        this.decks = [];
        for (let i = 0; i < 3; i++) {
            this.decks.push(
                new h.KHBBSDeck(0x5A2C+i*0xC4, this.data, this.fm),
            );
        }
        this.deck = new dt.U8(0x5C88, this.data);
        this.difficulty = new dt.U8(0x5CAC, this.data);
        this.commandboard_counter = new dt.U16(0xAF32, this.data);
        this.total_medals = new dt.U32(0xFE88, this.data);
        this.arena_missions = dt.Array(dt.U8, 4, 0xFE8C, this.data);
        this.command_style_counters = dt.Array(dt.U16, 15, 0xFFCC, this.data);
        this.dlink_counters = dt.Array(dt.U16, 14, 0xFFEC, this.data);
        this.unversed = dt.Array(dt.U16, 44, 0x10090, this.data);
        this.racing_times = dt.Array(dt.F32, 4, 0x11E10, this.data);
    }
    
    calculate_checksum() {
        this.checksum.value = 0;
        const temp = new dt.U32(0x10, this.data);
        for (; temp.offset < this.filesize; temp.offset += 4)
            this.checksum.value += temp.value;
    }

    save() {
        this.calculate_checksum();
        return new Blob([this.buffer], { type: "application/octet-stream" });
    }
    
    syssave() {
        return new Blob([this.sysbuffer], { type: "application/octet-stream" });
    }
    
    menu() {
        const app = document.getElementById("app");
        const tabs_khbbs_html = `
        <div>
            <h2>KHBBS Tabs:</h2>
            <select id="tabs_khbbs">
                <option value="General">General</option>
                <option value="Character">Character</option>
                <option value="Commands">Commands</option>
                <option value="Inventory">Inventory</option>
                <option value="Reports">Reports</option>
                <option value="Config">Config</option>
                <option value="Worlds">Worlds</option>
                <option value="Misc">Misc</option>
            </select>
        </div>`;
        app.innerHTML = `${tabs_khbbs_html}<div id="khbbsdiv"></div>`;
        const tabs_khbbs = document.getElementById("tabs_khbbs");
        const khbbsdiv = document.getElementById("khbbsdiv");
        tabs.create_general();
        tabs_khbbs.addEventListener("change", () => {
            switch (tabs_khbbs.value) {
                case "General": {
                    tabs.create_general();
                    break;
                }
                case "Character": {
                    tabs.create_character();
                    break;
                }
                /*
                case "Commands": {
                    tabs.create_commands();
                    break;
                }
                case "Inventory": {
                    tabs.create_inventory();
                    break;
                }
                case "Reports": {
                    tabs.create_journal();
                    break;
                }
                */
                case "Config": {
                    tabs.create_config();
                    break;
                }
                /*
                case "Worlds": {
                    tabs.create_worlds();
                    break;
                }
                case "Misc": {
                    tabs.create_misc();
                    break;
                }
                */
                default: {
                    khbbsdiv.innerHTML = "";
                    break;
                }
            }
        });
    }
    
    get_playtime(time, fps = 1) {
        return [
            Math.floor(Math.floor(time / fps) / 3600),
            Math.floor((Math.floor(time / fps) % 3600) / 60),
            (Math.floor(time / fps) % 3600) % 60,
            time % fps,
            Math.floor((time % fps * 100) / 60),
        ];
    }
    
    set_playtime(hours, minutes, seconds, fraction, fps = 1) {
        return (hours * 3600 + minutes * 60 + seconds) * fps + fraction;
    }
    
    get fm() {
        return this.version == 2;
    }
    
    get name() {
        return Object.keys(this.character_dict)
            .find(label => this.character_dict[label] == this.character_type.value);
    }
    
    toString() {
        return `KHBBS(
    Version: ${["Vanilla JP", "Vanilla USA", "Final Mix"][this.version]},
    Difficulty: ${["Beginner", "Standard", "Proud", "Critical"][this.buffer[0x11]]},
    ${String(this.character).split("\n").join("\n    ")},
    Finisher Names: [
        ${String(this.finisher_names).split(",").join(",\n        ")},
    ],
    ${String(this.decks[this.deck.value]).split("\n").join("\n    ")},
)`;
    }
}
