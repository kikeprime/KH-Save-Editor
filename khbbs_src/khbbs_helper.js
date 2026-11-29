import * as dt from "../kh1_src/datatypes.js"
import dicts from "./khbbs_dicts.js"

export class KHBBSCharacter {
    constructor(name, offset, data) {
        this.name = name;
        this.offset = offset;
        this.data = data;
        this.exp = new dt.S32(offset+0x00, data);
        this.munny = new dt.U32(offset+0x04, data);
        this.medals = new dt.U32(offset+0x08, data);
        this.level = new dt.U16(offset+0x0C, data);
        this.hp = new dt.U16(offset+0x0E, data);
        this.maxhp = new dt.U16(offset+0x10, data);
        this.magic = new dt.U16(offset+0x18, data);
        this.defense = new dt.U16(offset+0x1A, data);
        this.arenalevel = new dt.U16(offset+0x1C, data);
        this.fire_resistance = new dt.U16(offset+0x22, data);
        this.blizzard_resistance = new dt.U16(offset+0x24, data);
        this.thunder_resistance = new dt.U16(offset+0x26, data);
        this.dark_resistance = new dt.U16(offset+0x28, data);
        this.weapon = new dt.U16(offset+0x2A, data);
        this.strength = new dt.U16(offset+0x2E, data);
    }

    toString() {
        dicts(this);
        return `${this.name}(
    Level: ${this.level.value},
    HP: ${this.hp.value},
    Max HP: ${this.maxhp.value},
    Strength: ${this.strength.value},
    Magic: ${this.magic.value},
    Defense: ${this.defense.value},
    Weapon: ${Object.keys(this.weapon_dict)[this.weapon.value]},
    Munny: ${this.munny.value},
    Medals: ${this.medals.value},
)`;
    }
}
