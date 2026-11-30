import * as dt from "../kh1_src/datatypes.js"
import dicts from "./khbbs_dicts.js"

export class KHBBSCharacter {
    constructor(name, offset, data, version) {
        this.name = name;
        this.offset = offset;
        this.data = data;
        this.version = version;
        this.exp = new dt.S32(offset+0x00, data);
        this.munny = new dt.U32(offset+0x04, data);
        this.medals = new dt.U32(offset+0x08, data);
        this.level = new dt.U16(offset+0x0C, data);
        this.hp = new dt.U16(offset+0x0E, data);
        this.maxhp = new dt.U16(offset+0x10, data);
        this.magic = new dt.U16(offset+0x18, data);
        this.defense = new dt.U16(offset+0x1A, data);
        this.arena_level = new dt.U16(offset+0x1C, data);
        this.fire_resistance = new dt.U16(offset+0x22, data);
        this.blizzard_resistance = new dt.U16(offset+0x24, data);
        this.thunder_resistance = new dt.U16(offset+0x26, data);
        this.dark_resistance = new dt.U16(offset+0x28, data);
        this.resistances = dt.Array(dt.U16, 4, offset+0x22, data);
        this.weapon = new dt.U16(offset+0x2A, data);
        this.strength = new dt.U16(offset+0x2E, data);
    }

    get fm() {
        return this.version == 2;
    }

    toString() {
        dicts(this);
        return `${this.name}(
    Level: ${this.level.value},
    EXP: ${this.exp.value},
    HP: ${this.hp.value},
    Max HP: ${this.maxhp.value},
    Strength: ${this.strength.value},
    Magic: ${this.magic.value},
    Defense: ${this.defense.value},
    Weapon: ${Object.keys(this.weapon_dict)[this.weapon.value]},
    Munny: ${this.munny.value},
    Arena Level: ${this.arena_level.value},
    Arena Medals: ${this.medals.value},
)`;
    }
}

export class KHBBSCommand {
    constructor(offset, data, fm) {
        this.offset = offset;
        this.data = data;
        this.fm = fm;
        this.id = new dt.U16(offset+0x00, data);
        this.level = new dt.U16(offset+0x02, data);
        this.cp = new dt.U16(offset+0x04, data);
        this.ability = new dt.U16(offset+0x06, data);
        this.state = new dt.U16(offset+0x08, data);
    }

    toString() {
        dicts(this);
        const name = Object.keys(this.command_dict)
            .find(label => this.command_dict[label] == this.id.value);
        const ability = Object.keys(this.ability_dict)
            .find(label => this.ability_dict[label] == this.ability.value);
        return `${name}(
    Level: ${this.level.value},
    CP: ${this.hp.value},
    Ability: ${ability},
    State: ${this.state.value},
)`;
    }
}
