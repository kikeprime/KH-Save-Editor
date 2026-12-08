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

export class KHBBSAbility {
    constructor(name, offset, data) {
        this.name = name;
        this.offset = offset;
        this.data = data;
        this.state = dt.Array(dt.U8, 4, offset+0x00, data);
    }
    
    get num_on() {
        return this.state[0] % 0b1000;
    }
    
    set num_on(num) {
        this.state[0] &= ~0b111;
        this.state[0] += num % 8;
    }
    
    get num_unlocked() {
        return Math.floor(this.state[0] / 0b1000000) + (this.state[1] & (1 << 0)) * 4;
    }
    
    set num_unlocked(num) {
        this.state[0] &= ~0b1100000;
        this.state[0] += (num % 4) << 6;
        this.state[1] &= ~(1 << 0);
        this.state[1] += Math.floor(num / 4);
    }
    
    active(idx) {
        return Boolean(this.state[1] & (1 << idx));
    }
    
    set_active(idx, b) {
        this.state[1] &= ~(1 << idx);
        if (b)
            this.state[1] |= (1 << idx);
    }
    
    get unread() {
        return Boolean(this.state[1] & (1 << 6));
    }
    
    set unread(b) {
        this.state[1] &= ~(1 << 6);
        if (b)
            this.state[1] |= (1 << 6);
    }
    
    get read() {
        return Boolean(this.state[1] & (1 << 7));
    }
    
    set read(b) {
        this.state[1] &= ~(1 << 7);
        if (b)
            this.state[1] |= (1 << 7);
    }
    
    get mastered_message() {
        return Boolean(this.state[2] & (1 << 2));
    }
    
    set mastered_message(b) {
        this.state[2] &= ~(1 << 2);
        if (b)
            this.state[2] |= (1 << 2);
    }
    
    toString() {
        return `${this.name}(
    Turned On: ${this.num_on},
    Unlocked: ${this.num_unlocked},
    Active 1: ${this.active(1)},
    Active 2: ${this.active(2)},
    Active 3: ${this.active(3)},
    Active 4: ${this.active(4)},
    Active 5: ${this.active(5)},
    Unread: ${this.unread},
    Read: ${this.read},
    Mastered Message: ${this.mastered_message},
)`;
    }
}

export class KHBBSDLink {
    constructor(offset, data) {
        this.offset = offset;
        this.data = data;
        this.id = new dt.U16(offset+0x00, data);
        this.state = new dt.U8(offset+0x03, data);
    }
    
    get on() {
        return Boolean(this.state.value & (1 << 7));
    }
    
    set on(b) {
        this.state.value &= ~(1 << 7);
        if (b)
            this.state.value |= (1 << 7);
    }

    get ability_1() {
        return Boolean(this.state.value & (1 << 0));
    }
    
    set ability_1(b) {
        this.state.value &= ~(1 << 0);
        if (b)
            this.state.value |= (1 << 0);
    }

    get ability_2() {
        return Boolean(this.state.value & (1 << 1));
    }
    
    set ability_2(b) {
        this.state.value &= ~(1 << 1);
        if (b)
            this.state.value |= (1 << 1);
    }

    toString() {
        dicts(this);
        const name = Object.keys(this.dlink_dict)
            .find(label => this.dlink_dict[label] == this.id.value);
        return `${name}(
    On: ${this.on},
    Ability 1: ${this.ability_1},
    Ability 2: ${this.ability_2},
    State: 0x${this.state.value.toString(16).toUpperCase().padStart(2, "0")},
)`;
    }
}

export class KHBBSFinisher {
    constructor(offset, data) {
        this.offset = offset;
        this.data = data;
        this.id = new dt.U16(offset+0x00, data);
        this.state = new dt.U16(offset+0x02, data);
        this.exp = new dt.U32(offset+0x04, data);
    }
    
    toString() {
        dicts(this);
        const name = Object.keys(this.finisher_dict)
            .find(label => this.finisher_dict[label] == this.id.value);
        const state = ["Empty", "Locked", "Unlocked"][this.state.value]
        return `${name}(
    State: ${state},
    EXP: ${this.exp.value},
)`;
    }
}
