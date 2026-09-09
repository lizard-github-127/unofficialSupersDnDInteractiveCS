/*
NEXT:
1. Finish physical attack resolvers.
2. Finish ki attack resolvers.
3. Add elemental attack handler/resolvers.
4. Finish elemental attack resolvers.
5. Add ki defense button.
6. Add enhanced movement button.
7. Add beam contest button.
8. Add sample equipment data.
9. Build inventory/equipment UI + state logic.
10. Add magic schools to "Magic and Techniques" and add stat buff/debuffs to characterState and to the actual index.html
11. Save/Load JSON

Importantly, according to Chat:
    One thing I would probably add: if the player learns or removes an elemental ability after page load, you’ll want to call:
        populateElementalAttackSelect();
    again so the dropdown updates immediately.

For the equipment and inventory, the idea is:

data.js
Master item definitions
        ↓
characterState.inventory
Items this particular character owns
        ↓
characterState.equipmentSlots
Which owned items are currently equipped
        ↓
calculateEquipmentBonuses()
Rebuilds bonuses from equipped items
        ↓
calculateAllStats()
        ↓
renderAllStats()

For adding or removing an item:

Populate item dropdown from data.js
        ↓
Add Item
        ↓
Inventory list updates
        ↓
Equip / Unequip
        ↓
Remove Item

The whole thing:

data.js
    ↓
populateItemSelect()

Add Item
    ↓
addItemToInventory()
    ↓
renderInventory()

Inventory row
    ├── Equip
    │      ↓
    │   equipItem()
    │      ↓
    │   calculateEquipmentBonuses()
    │      ↓
    │   calculateAllStats()
    │      ↓
    │   renderAllStats()
    │
    ├── Unequip
    │      ↓
    │   unequipItem()
    │
    └── Remove
           ↓
       removeItemFromInventory()
           ↓
       renderInventory()

*/



// ======================================================
// 1. CHARACTER STATE
// ======================================================

//#region Character State

// should these be "strength", "dexterity", and so on? don't remember what they are used for
const abilityIds = ["str", "dex", "con", "int", "wis", "cha"];  

const characterState = {
    name: "",
    race: "",
    characterClass: "", // for version 1.0, drop-down select with only "Z Fighter" or "Sage"
    activeTransformationId: null,

    baseStats: {
        strength: 10,
        dexterity: 10,
        constitution: 10,
        intelligence: 10,
        wisdom: 10,
        charisma: 10,

        mortalEnergy: 0 // both a base stat and a derived stat - only updates level when you click "calculate level"

    },

    // characterState.baseStats.strength/dexterity/constitution/intelligence/wisdom/charisma
    // characterState.bonusesRace.strength/dexterity/....
    // characterState.bonusesAbilities.???
    // characterState.bonusesBuffsDebuffs.strength/dexterity/....
    // characterState.bonusesEquipment.strength/dexterity/....
    // characterState.transformationBonuses.strength/dexterity/....
    // characterState.calculatedStats.actualstrength/actualdexterity/....
    

    calculatedStats: {
        level: 1,
        adjustedLevel: 1,   // mainly level and transformation active
        battlePower: 0, // from the table - goes in data.js
        actualStrength: 10, // strength + racialBonusStr + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualDexterity: 10, // dexterity + racialBonusDex + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualConstitution: 10, // constitution + racialBonusCon + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualIntelligence: 10, // intelligence + racialBonusInt + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualWisdom: 10, // wisdom + racialBonusWis + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualCharisma: 10, // charisma + racialBonusCha + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        maxHP: 16,  // level, constitution modifier, transformation active, buffs/debuffs (con), equipment (con or hp per level)
        maxQP: 8,  // level, wisdom and charisma modifiers, transformation active, buffs/debuffs (cha and wis), equipment (cha + wis or hp per level)
        maxKiDice: 10, // level, transformation active
        maxElementalDice: 10, // level, transformation active
        currentHP: 16, // a derived stat but one you can edit yourself (not readonly)
        currentQP: 8, // a derived stat but one you can edit yourself (not readonly)
        actionsPerRound: 1, // mainly level and transformation active, also certain techniques or magic effects
        reactionsPerRound: 1, // mainly level and transformation active, also certain techniques or magic effects
        initiative: 0, // dex + wis
        StrengthST: 0,
        DexterityST: 0,
        ConstitutionST: 0,
        IntelligenceST: 0,
        WisdomST: 0,
        CharismaST: 0,
        totalAC: 10,    // mainly 10 + dex + wis + dodgeACBonus + bonuses from equipment, techniques, and/or magic
        touchAC: 10,    // mainly 10 + dex + wis + dodgeACBonus
        proficiencyBonus: 2,
        combatProficiencyBonus: 2,  // should this be separate from attack bonuses?
        attackBonusMelee: 2,
        attackBonusRanged: 2,
        bonusMeleeDamage: 0,    // level and transformation active and buffs/debuffs and equipment
        liftingStrengthMultiplier: 1,   // level and transformation active
        dodgeACBonus: 0,  // level and transformation active and buffs/debuffs and equipment
        flightSpeed: 0,  // level and transformation active and buffs/debuffs and equipment
        groundSpeed: 30,  // level and transformation active and buffs/debuffs and equipment
        damageResistance: 0 // level and adjusted level (transformation active) and buffs/debuffs and equipment

    },

    // this should be an editable field for ease of use - must let the player read the manual and add the bonuses in themselves
        // for Saiyans and Namekians, can auto-calculate the bonuses (they are derived stats), while for other races it is up to the user
    bonusesRace: {
        strength: 0, // Saiyans + 2
        dexterity: 0,
        constitution: 0, // Namekians + 2
        intelligence: 0,
        wisdom: 0, // Namekians + 2
        charisma: 0, // Saiyans + 2

        special: "" // i.e. Namekian regeneration, Saiyan penalty to precise TK, Frieza race bonuses to TK
    },

    bonusesAbilities: {
        strength: 0,
        dexterity: 0,
        constitution: 0,
        intelligence: 0,
        wisdom: 0,
        charisma: 0,

        conditioningChoices: [
            "", // "strength", "dexterity", or "constitution" in each slot based on whether your class and whether you have Conditioning I/II/III/IV
            "",
            "",
            ""
        ]
    },

    // after version 1.0, will add a lot more in here from DBZ Arcana
    // !!! Each bonus is associated with an input field under "Magic and Other Techniques" - need to add the input fields still
    bonusesBuffsDebuffs: {
        // this should include bonuses from potions, stimulants, or other consumables
        strength: 0,
        dexterity: 0,
        constitution: 0,
        intelligence: 0,
        wisdom: 0,
        charisma: 0,

        dodgeACBonus: 0,
        bonusAttack: 0,
        bonusMeleeDamage: 0,
        bonusFlightSpeed: 0,
        bonusFlightPercentage: 0,
        bonusGroundSpeed: 0,
        bonusDamageResistance: 0,
        extraActions: 0,
        extraReactions: 0,
        special: ""
    },

    bonusesEquipment: {
        strength: 0,  // probably modify base strength rather than separately modifying only lifting strength (i.e. powered armor)
        dexterity: 0,
        constitution: 0,
        intelligence: 0,  // implants
        wisdom: 0,  // implants or magical items
        charisma: 0,  // magic items mainly

        bonusAttack: 0,
        armorACBonus: 0,
        maxDex: -1,    // -1 means dex is un-capped
        ACP: 0,
        bonusHP: 0,
        bonusQP: 0,
        bonusForceField: 0,
        dodgeACBonus: 0,
        bonusMeleeDamage: 0,
        bonusFlightSpeed: 0,    // i.e. powered armor with rockets or psychic crystal based flight
        bonusGroundSpeed: 0,    // powered armor
        bonusDamageResistance: 0,
        special: ""
    },

    inventory = [],
    /*{
        itemId: "steelSword",
        quantity: 1
    },
    {
        itemId: "battleStimulant",
        quantity: 3
    }*/
    

    equipmentSlots = {
        armor: null,    // fill it with something like "saiyanArmorGrunt", an item id
        mainHand: null, // fill it with something like "steelSword", an item id
        offHand: null,
        accessory1: null,
        accessory2: null
    },

    // reminds me - I need to list the other traits races have, maybe in my rulesref.html
    transformationBonuses: getEmptyTransformationBonuses(),
    /*transformationBonuses: {
        strength: 0,
        dexterity: 0,
        constitution: 0,
        intelligence: 0,
        wisdom: 0,
        charisma: 0,

        bonusHPperlevel: 0,
        bonusQPperlevel: 0,
        bonusKiDice: 0,
        bonusElementalDice: 0,
        dodgeACBonus: 0,    // can be negative, i.e. for Berserk
        bonusMeleeDamage: 0,
        bonusCombatPB: 0,
        bonusFlightSpeed: 0,
        bonusFlightPercentage: 0,
        bonusGroundSpeed: 0,
        bonusLiftingStrengthMultiplier: 1,
        extraActions: 0,
        extraReactions: 0,
        adjustedLevelIncrease: 0,
        special: "", // i.e. hp drain from kaioken would be "kaioken i/ii". don't worry about transformation durations for now

    },*/

    // class features, backgrounds, feats and upgrades, techniques, transformations, and skills
    backgroundId: null,
    featChin: false,
    featCounterpuncher: false,
    featBrawler: false,
    featWrestlerGrappler: false,
    featJiuJitsuExpert: false,
    featFortuneTeller: false,
    featExtraEffort: false,
    upgradesStrength: 0,
    upgradesDexterity: 0,
    upgradesConstitution: 0,
    upgradesIntelligence: 0,
    upgradesWisdom: 0,
    upgradesCharisma: 0,
    upgradeSkills: 0,   // will be a multiple of 2 since each time you take the feat you learn two new skills
    techniqueFireMagic: false,
    techniqueEarthMagic: false,
    techniqueAirMagic: false,
    techniqueWaterMagic: false,

};

function getLevelFromME(me) {
    let level = 1;
    let meSpent = 0;

    while (meSpent + (level + 1) * 500 <= me) {
        level++;
        meSpent += level * 500;
    }

    return level;
}

// telekinesis is kind of different because of the table (I should make it easy to calculate using the character sheet) 
    // I should probably include this somehow, but after everything else

// how to check when an input is modified, then modify the stat in characterState, then update all derived stats and re-render everything


// have to do another one for bonuses. not transformation bonuses, since those should already be updated, but other bonuses
// equipment bonuses should also be read-only and imported from data.js
function setupStatListeners() {
    document.querySelectorAll(".base-stat").forEach(input => {
        input.addEventListener("input", event => {
            if (event.target.value === "") return;

            const stat = event.target.id;

            characterState.baseStats[stat] = Number(event.target.value);

            calculateAllStats();
            renderAllStats();
        });
    });

    document.querySelectorAll(".race-bonus").forEach(input => {
        input.addEventListener("input", event => {
            if (event.target.value === "") return;

            const stat = event.target.dataset.stat;

            characterState.bonusesRace[stat] =
                Number(event.target.value);

            calculateAllStats();
            renderAllStats();
        });
    });
    /**
    document.querySelectorAll(".buff-debuff-bonus").forEach(input => {
        input.addEventListener("input", event => {
            if (event.target.value === "") return;

            const stat = event.target.dataset.stat;

            characterState.bonusesBuffsDebuffs[stat] =
                Number(event.target.value);

            calculateAllStats();
            renderAllStats();
        });
    });
    // equipment bonuses and transformation bonuses are handled with the "transformn" and "equip" buttons
    */
}


function calculateAllStats() {
    calculateAbilityBonuses();
    calculateActualAttributes();

    calculateLevelBasedStats();

    calculateMaxHP();
    calculateMaxQP();
    calculateDicePools();

    calculateInitiative();
    calculateSavingThrows();
    calculateArmorClass();

    calculateCombatProficiency();
    calculateAttackBonuses();
    calculateBonusMeleeDamage();

    calculateFlightSpeed();
    calculateLiftingStrengthMultiplier();
    calculateDamageResistance();
}

function calculateLevelBasedStats() {
    const stats =
        characterState.calculatedStats;

    const transformation =
        characterState.transformationBonuses;

    stats.adjustedLevel =
        stats.level +
        (transformation.adjustedLevelIncrease || 0);

    stats.proficiencyBonus =
        getProficiencyBonus(stats.level);

    stats.battlePower =
        getBattlePower(stats.level);

    stats.groundSpeed =
        calculateGroundSpeed(stats.level) +
        (transformation.bonusGroundSpeed || 0);
}

function calculateMaxHP() {
    const level =
        characterState.calculatedStats.level;

    const constitutionModifier =
        getAbilityModifier("constitution");

    const transformationBonus =
        characterState.transformationBonuses.bonusHPperlevel || 0;

    let baseHPPerLevel = 0;

    if (characterState.characterClass === "Z Fighter") {
        baseHPPerLevel = 20;
    } else if (characterState.characterClass === "Sage") {
        baseHPPerLevel = 16;
    }

    characterState.calculatedStats.maxHP =
        (
            baseHPPerLevel +
            constitutionModifier +
            transformationBonus
        ) * level;
}

function calculateMaxQP() {
    const level =
        characterState.calculatedStats.level;

    const wisdomModifier =
        getAbilityModifier("wisdom");

    const charismaModifier =
        getAbilityModifier("charisma");

    const transformationBonus =
        characterState.transformationBonuses.bonusQPperlevel || 0;

    let baseQPPerLevel = 0;

    if (characterState.characterClass === "Z Fighter") {
        baseQPPerLevel = 8;
    } else if (characterState.characterClass === "Sage") {
        baseQPPerLevel = 12;
    }

    characterState.calculatedStats.maxQP =
        (
            baseQPPerLevel +
            wisdomModifier +
            charismaModifier +
            transformationBonus
        ) * level;
}

function calculateBattlePower()  {
    // uses data.js progression, same structure as calculateGroundSpeed function

}

function calculateDicePools() {
    const level =
        characterState.calculatedStats.level;

    characterState.calculatedStats.maxKiDice =
        getMaxKiDiceFromLevel(level) +
        (characterState.transformationBonuses.bonusKiDice || 0);

    characterState.calculatedStats.maxElementalDice =
        getMaxElementalDiceFromLevel(level) +
        (characterState.transformationBonuses.bonusElementalDice || 0);
}

function calculateSavingThrows() {
    const stats =
        characterState.calculatedStats;

    const proficiency =
        stats.proficiencyBonus;

    const adjustedLevel =
        stats.adjustedLevel;

    stats.StrengthST =
        proficiency +
        getAbilityModifier("strength") +
        adjustedLevel;

    stats.DexterityST =
        proficiency +
        getAbilityModifier("dexterity") +
        stats.dodgeACBonus;

    stats.ConstitutionST =
        proficiency +
        getAbilityModifier("constitution") +
        Math.floor(adjustedLevel / 2);

    stats.IntelligenceST =
        getAbilityModifier("intelligence");

    if (characterState.characterClass === "Sage") {
        stats.IntelligenceST += proficiency;
    }

    // These represent saves made while using powers.
    stats.WisdomST =
        proficiency +
        getAbilityModifier("wisdom");

    stats.CharismaST =
        proficiency +
        getAbilityModifier("charisma");
}

function calculateArmorClass() {
    const dexterityModifier =
        getAbilityModifier("dexterity");

    const wisdomModifier =
        getAbilityModifier("wisdom");

    const dodgeBonus =
        characterState.calculatedStats.dodgeACBonus || 0;

    const transformationDodge =
        characterState.transformationBonuses.dodgeACBonus || 0;

    characterState.calculatedStats.totalAC =
        10 +
        dexterityModifier +
        wisdomModifier +
        dodgeBonus +
        transformationDodge;

    characterState.calculatedStats.touchAC =
        10 +
        dexterityModifier +
        wisdomModifier +
        dodgeBonus +
        transformationDodge;
}

function calculateCombatProficiency() {
    characterState.calculatedStats.combatProficiencyBonus =
        characterState.calculatedStats.proficiencyBonus +
        (
            characterState.transformationBonuses.bonusCombatPB || 0
        );
}

function getZFighterMeleeAttackBonus(level) {
    let bonus = 0;

    if (level >= 5) bonus++;
    if (level >= 15) bonus++;
    if (level >= 21) bonus++;

    return bonus;
}

function calculateAttackBonuses() {
    const stats =
        characterState.calculatedStats;

    const strengthModifier =
        getAbilityModifier("strength");

    const dexterityModifier =
        getAbilityModifier("dexterity");

    const meleeAttributeModifier =
        Math.max(
            strengthModifier,
            dexterityModifier
        );

    const zFighterBonus =
        characterState.characterClass === "Z Fighter"
            ? getZFighterMeleeAttackBonus(stats.level)
            : 0;

    stats.attackBonusMelee =
        stats.combatProficiencyBonus +
        meleeAttributeModifier +
        zFighterBonus;

            if (characterState.characterClass === "Z Fighter") {
        stats.attackBonusKi =
            stats.combatProficiencyBonus +
            dexterityModifier;

        stats.attackBonusElemental =
            Math.floor(stats.proficiencyBonus / 2) +
            dexterityModifier;
    }

    if (characterState.characterClass === "Sage") {
        stats.attackBonusKi =
            stats.proficiencyBonus +
            dexterityModifier;

        stats.attackBonusElemental =
            stats.proficiencyBonus +
            dexterityModifier;
    }
}

function calculateBonusMeleeDamage() {
    characterState.calculatedStats.bonusMeleeDamage =
        getLevelBasedMeleeDamageBonus(
            characterState.calculatedStats.level
        ) +
        (
            characterState.transformationBonuses.bonusMeleeDamage || 0
        );
}

function calculateFlightSpeed() {
    const level =
        characterState.calculatedStats.level;

    const baseFlightSpeed =
        getFlightSpeedFromLevel(level);

    const transformationBonus =
        calculateTransformationSpeedBonus(
            baseFlightSpeed,
            getActiveTransformation()
        );

    characterState.calculatedStats.flightSpeed =
        baseFlightSpeed +
        transformationBonus;
}

function calculateLiftingStrengthMultiplier() {
    const baseMultiplier =
        getLiftingStrengthMultiplierFromLevel(
            characterState.calculatedStats.level
        );

    const transformationMultiplier =
        characterState.transformationBonuses
            .bonusLiftingStrengthMultiplier || 1;

    characterState.calculatedStats.liftingStrengthMultiplier =
        baseMultiplier * transformationMultiplier;
}

function calculateDamageResistance() {
    characterState.calculatedStats.damageResistance =
        characterState.calculatedStats.adjustedLevel;
}

function decrementKiPoints(value)  {
    characterState.baseStats.currentQP -= value;
}

/*
function renderAllStats() {
    // Render the base stat
    document.getElementById("str").value =
        characterState.baseStats.str;

    // Render the derived Strength modifier
    document.getElementById("str-mod").textContent =
        characterState.derivedStats.strMod;

    // example bit of code for ground speed:
    document.getElementById("ground-speed").value =
        characterState.calculatedStats.groundSpeed;

    renderActiveTransformation();
}*/

function renderAllStats() {
    renderBaseStats();
    renderActualAttributes();
    renderAttributeModifiers();
    renderResources();
    renderCombatStats();
    renderMovementStats();
    renderActiveTransformation();
    updateAllSkillBonuses();
}

function renderActualAttributes() {
    document.getElementById("actualStrength").value =
        characterState.calculatedStats.actualStrength;

    document.getElementById("actualDexterity").value =
        characterState.calculatedStats.actualDexterity;

    document.getElementById("actualConstitution").value =
        characterState.calculatedStats.actualConstitution;

    document.getElementById("actualIntelligence").value =
        characterState.calculatedStats.actualIntelligence;

    document.getElementById("actualWisdom").value =
        characterState.calculatedStats.actualWisdom;

    document.getElementById("actualCharisma").value =
        characterState.calculatedStats.actualCharisma;
}

function renderAttributeModifiers() {
    document.getElementById("strengthModifier").textContent =
        formatMod(getAbilityModifier("strength"));

    document.getElementById("dexterityModifier").textContent =
        formatMod(getAbilityModifier("dexterity"));

    document.getElementById("constitutionModifier").textContent =
        formatMod(getAbilityModifier("constitution"));

    document.getElementById("intelligenceModifier").textContent =
        formatMod(getAbilityModifier("intelligence"));

    document.getElementById("wisdomModifier").textContent =
        formatMod(getAbilityModifier("wisdom"));

    document.getElementById("charismaModifier").textContent =
        formatMod(getAbilityModifier("charisma"));
}

function setInputValue(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.value = value;
    }
}

function renderResources() {
    setInputValue(
        "maxHP",
        characterState.calculatedStats.maxHP
    );

    setInputValue(
        "currentHP",
        characterState.calculatedStats.currentHP
    );

    setInputValue(
        "maxQP",
        characterState.calculatedStats.maxQP
    );

    setInputValue(
        "currentQP",
        characterState.calculatedStats.currentQP
    );
}

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}



function updateSheet() {
    const levelElement = document.getElementById("level");
    const proficiencyElement =
        document.getElementById("proficiencyBonus");

    if (!levelElement || !proficiencyElement) {
        return;
    }

    const level = parseInt(levelElement.value) || 1;
    const prof = proficiencyBonus(level);

    proficiencyElement.value = prof;

    for (const id of abilityIds) {
        const scoreElement = document.getElementById(id);
        const modElement =
            document.getElementById(idModName(id));

        if (!scoreElement || !modElement) {
            continue;
        }

        const score = parseInt(scoreElement.value) || 10;
        const mod = abilityMod(score);

        modElement.textContent = formatMod(mod);
    }
}

//#endregion


// ======================================================
// 2. INITIALIZATION / DOMCONTENTLOADED
// ======================================================

//#region Initialization / DOMContentLoaded

function getActualAttribute(attribute) {
    const base =
        characterState.baseStats[attribute] || 0;

    const raceBonus =
        characterState.bonusesRace[attribute] || 0;

    const abilityBonus =
        characterState.bonusesAbilities[attribute] || 0;

    const buffDebuffBonus =
        characterState.bonusesBuffsDebuffs[attribute] || 0;

    const equipmentBonus =
        characterState.bonusesEquipment[attribute] || 0;

    const transformationBonus =
        characterState.transformationBonuses[attribute] || 0;

    return base
        + raceBonus
        + abilityBonus
        + buffDebuffBonus
        + equipmentBonus
        + transformationBonus;
}

function calculateActualAttributes()  {

    const stats = characterState.calculatedStats;

    stats.actualStrength =
        getActualAttribute("strength");

    stats.actualDexterity =
        getActualAttribute("dexterity");

    stats.actualConstitution =
        getActualAttribute("constitution");

    stats.actualIntelligence =
        getActualAttribute("intelligence");

    stats.actualWisdom =
        getActualAttribute("wisdom");

    stats.actualCharisma =
        getActualAttribute("charisma");

}

function getAbilityAttributeBonus(
    attributeName
) {
    let total = 0;

    const learnedAbilities =
        getLearnedAbilities();

    learnedAbilities.forEach(function (ability) {
        ability.effects?.forEach(
            function (effect) {
                if (
                    effect.type ===
                        "attributeBonus" &&
                    effect.attribute ===
                        attributeName
                ) {
                    total +=
                        Number(effect.value) || 0;
                }
            }
        );
    });

    return total;
}

function getConditioningBonus(
    attributeName
) {
    let total = 0;

    if (
        characterState.bonusesAbilities.featureChoices
            .conditioningI === attributeName
    ) {
        total += 1;
    }

    if (
        characterState.bonusesAbilities.featureChoices
            .conditioningII === attributeName
    ) {
        total += 1;
    }

    return total;
}

function calculateAbilityBonuses() {
    characterState.bonusesAbilities = {
        strength: 0,
        dexterity: 0,
        constitution: 0,
        intelligence: 0,
        wisdom: 0,
        charisma: 0
    };

    characterState.abilities.forEach(ability => {
        if (ability.effects) {
            const attribute = ability.effects.attribute;
            const amount = ability.attributeBonus.value;

            characterState.bonusesAbilities[attribute] += amount;
        }
    });

    characterState.conditioningChoices.forEach(attribute => {
    characterState.bonusesAbilities[attribute] += 1;
    });
}

function getAbilityModifier(attribute) {
    const actualAttributeNames = {
        strength: "actualStrength",
        dexterity: "actualDexterity",
        constitution: "actualConstitution",
        intelligence: "actualIntelligence",
        wisdom: "actualWisdom",
        charisma: "actualCharisma"
    };

    const score =
        characterState.calculatedStats[
            actualAttributeNames[attribute]
        ] ?? 10;

    return Math.floor((score - 10) / 2);
}

function calculateInitiative() {
    characterState.calculatedStats.initiative =
        getAbilityModifier("dexterity") +
        getAbilityModifier("wisdom");
}


//#endregion


// ======================================================
// 3. DATA LOOKUP HELPERS
// ======================================================
// getAttackById()
// getTransformationById()
// getActiveTransformation()
// getProficiencyBonus()
// etc.


// ======================================================
// 4. INPUT / STATE SYNCHRONIZATION
// ======================================================
// readCharacterInputs()
// read manual buff/debuff fields
// read equipment fields later

//#region Input / State Synchronization



//#endregion


// ======================================================
// 5. ATTRIBUTE CALCULATIONS
// ======================================================
// getAbilityModifier()
// calculateActualStrength()
// calculateActualDexterity()
// etc.

//#region Attribute Calculations

function calculateTransformationSpeedBonus(
    preTransformationSpeed,
    transformation
) {
    const flatBonus =
        Number(transformation.bonusSpeed) || 0;

    const percentageBonus =
        preTransformationSpeed *
        ((Number(
            transformation.bonusSpeedPercentage
        ) || 0) / 100);

    return Math.max(
        flatBonus,
        percentageBonus
    );
}

// ======================================
// CALCULATION FUNCTIONS
// ======================================

function abilityMod(score) {
  return Math.floor((score - 10) / 2);
}

function formatMod(mod) {
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

//*** Come back to this add in flight speed */
function calculateMovement() {
    const stats = characterState.calculatedStats;
    const transformation =
        characterState.transformationBonuses;

    const baseGroundSpeed =
        calculateGroundSpeed(stats.level);

    stats.groundSpeed =
        baseGroundSpeed +
        (transformation.bonusGroundSpeed || 0);

    // Flight speed needs your exact RPG formula.
}

function calculateGroundSpeed(level) {
    let groundSpeed = 0;

    for (const entry of window.groundSpeedScaling) {
        if (level >= entry.minimumLevel) {
            groundSpeed = entry.groundSpeed;
        } else {
            break;
        }
    }

    return groundSpeed;
}

function calculateActionsAndReactions() {
    characterState.calculatedStats.actionsPerRound =
        1 +
        (characterState.transformationBonuses.extraActions || 0);

    characterState.calculatedStats.reactionsPerRound =
        1 +
        (characterState.transformationBonuses.extraReactions || 0);
}

//#endregion


// ======================================================
// 6. DERIVED STAT CALCULATIONS
// ======================================================
// melee damage
// proficiency
// dodge AC
// HP/QP
// speed
// max Ki dice
// lifting strength

//#region Derived Stat Calculations

function recalculateCharacter() {

    const level = getLevelFromME(characterState.baseStats.mortalEnergy)  // have to read in ME from the HTML; empty input means 0

    characterState.calculatedStats.level = level;
    characterState.calculatedStats.adjustedLevel = level + characterState.transformationBonuses.adjustedLevelIncrease;

    characterState.calculatedStats.groundSpeed =
        calculateGroundSpeed(level);

    /*
    calculatedStats: { 
        level: 1,
        adjustedLevel: 1,   // mainly level and transformation active
        battlePower: 0, // from the table - goes in data.js
        actualstrength: 10, // strength + racialBonusStr + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualdexterity: 10, // dexterity + racialBonusDex + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualconstitution: 10, // constitution + racialBonusCon + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualintelligence: 10, // intelligence + racialBonusInt + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualwisdom: 10, // wisdom + racialBonusWis + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        actualcharisma: 10, // charisma + racialBonusCha + abilities/classfeatures + buffs/debuffs + equipment + transformationActive
        maxHP: 16,  // level, constitution modifier, transformation active, buffs/debuffs (con), equipment (con or hp per level)
        maxQP: 8,  // level, wisdom and charisma modifiers, transformation active, buffs/debuffs (cha and wis), equipment (cha + wis or hp per level)
        maxKiDice: 10, // level, transformation active
        maxElementalDice: 10, // level, transformation active
        currentHP: 16, // a derived stat but one you can edit yourself (not readonly)
        currentQP: 8, // a derived stat but one you can edit yourself (not readonly)
        actionsPerRound: 1, // mainly level and transformation active, also certain techniques or magic effects
        reactionsPerRound: 1, // mainly level and transformation active, also certain techniques or magic effects
        initiative: 0, // dex + wis
        StrengthST: 0,
        DexterityST: 0,
        ConstitutionST: 0,
        IntelligenceST: 0,
        WisdomST: 0,
        CharismaST: 0,
        totalAC: 10,    // mainly 10 + dex + wis + dodgeACBonus + bonuses from equipment, techniques, and/or magic
        touchAC: 10,    // mainly 10 + dex + wis + dodgeACBonus
        proficiencyBonus: 2,
        combatProficiencyBonus: 2,  // should this be separate from attack bonuses?
        attackBonusMelee: 2,
        attackBonusRanged: 2,
        bonusMeleeDamage: 0,    // level and transformation active and buffs/debuffs and equipment
        liftingStrengthMultiplier: 1,   // level and transformation active
        dodgeACBonus: 0,  // level and transformation active and buffs/debuffs and equipment
        flightSpeed: 0,  // level and transformation active and buffs/debuffs and equipment
        groundSpeed: 30,  // level and transformation active and buffs/debuffs and equipment
        damageResistance: 0 // level and adjusted level (transformation active) and buffs/debuffs and equipment

    } 
    */


    characterState.calculatedStats.maxHP 

    const transformation =
        getActiveTransformation();

    if (transformation) {
        applyTransformationBonuses(
            characterState.calculatedStats,
            transformation,
            level
        );
    }

    // *** Equipment bonuses
    // *** Ability Bonuses
}

//#endregion


// ======================================================
// 7. ABILITIES / CLASS FEATURES / BACKGROUNDS
// ======================================================
// populate ability slots
// preview ability
// background selection
// class feature rendering

// ************************************************************************
// This section is probably fine, though I don't understand it because
// Chat generated it
// ************************************************************************

//#region Abilities / Class Features / Backgrounds

// javascript for abilities section

document.addEventListener("DOMContentLoaded", function () {
    const levelInput = document.getElementById("characterLevel");

    const abilityList =
        document.querySelector("#abilities .ability-list");

    if (!levelInput || !abilityList) {
        console.error("Could not find the ability-slot elements.");
        return;
    }

    const normalSlotTemplate = Array.from(
        abilityList.querySelectorAll(".ability-entry")
    ).find(function (entry) {
        const source = entry.querySelector(".ability-source");

        return source &&
            source.textContent.trim() === "General Ability Slot";
    });

    if (!normalSlotTemplate) {
        console.error("Could not find the general ability-slot template.");
        return;
    }


    function createAbilitySlots() {
        const characterLevel =
            Math.max(0, Number.parseInt(levelInput.value, 10) || 0);

        /*
         * Remove previously generated general slots.
         * Bonus slots are not removed.
         */
        abilityList
            .querySelectorAll(".ability-entry[data-general-slot='true']")
            .forEach(function (entry) {
                entry.remove();
            });

        /*
         * Remove the original example/template from view.
         * We retain normalSlotTemplate in memory so it can still be cloned.
         */
        normalSlotTemplate.remove();


        /*
         * Level 3, 5, 7, 9, and so on.
         *
         * If the character is level 6, the loop stops at level 5.
         * If the character is level 7, it includes level 7.
         */
        for (let slotLevel = 3; slotLevel <= characterLevel; slotLevel += 2) {
            const slot = normalSlotTemplate.cloneNode(true);

            slot.dataset.generalSlot = "true";
            slot.dataset.slotLevel = String(slotLevel);

            prepareEmptySlot(slot, slotLevel);

            /*
             * Insert general slots before the first bonus slot.
             */
            const firstBonusSlot = findFirstBonusSlot(abilityList);

            if (firstBonusSlot) {
                abilityList.insertBefore(slot, firstBonusSlot);
            } else {
                abilityList.appendChild(slot);
            }
        }

    }

    function prepareEmptySlot(slot, slotLevel) {
    const heading = slot.querySelector("h4");
    const levelBadge = slot.querySelector(".ability-level");
    const select = slot.querySelector("select");

    const textInputs = slot.querySelectorAll(
        ".ability-entry-fields input"
    );

    const description = slot.querySelector(
        ".ability-entry-fields textarea"
    );

    if (heading) {
        heading.textContent = `Level ${slotLevel} Ability`;
    }

    if (levelBadge) {
        levelBadge.textContent = `Level ${slotLevel}`;
    }

    if (select) {
    populateAbilitySelect(
        select,
        function (ability) {
            return ability.category !== "Backgrounds";
        }
    );

    select.addEventListener("change", function () {
        previewSelectedAbility(slot);
    });
}

    textInputs.forEach(function (input) {
        const labelText = input
            .closest("label")
            ?.childNodes[0]
            ?.textContent
            ?.trim();

        if (labelText === "Acquired") {
            input.value = `Level ${slotLevel}`;
        } else {
            input.value = "";
        }
    });

    if (description) {
        description.value = "";
        description.placeholder =
            "The selected ability's description will appear here.";
    }
}

    function findFirstBonusSlot(list) {
        return Array.from(
            list.querySelectorAll(".ability-entry")
        ).find(function (entry) {
            const source = entry.querySelector(".ability-source");

            return source &&
                source.textContent.trim() === "Bonus Slot";
        });
    }

    /*
     * Build the initial slots when the page loads.
     */
    createAbilitySlots();

    /*
     * Rebuild them whenever the character level changes.
     */
    levelInput.addEventListener("change", createAbilitySlots);
    levelInput.addEventListener("input", createAbilitySlots);
});

// fill drop downs

function populateAbilitySelect(selectElement, abilityFilter) {
    if (!selectElement || !Array.isArray(window.abilities)) {
        return;
    }

    selectElement.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Choose an option...";
    selectElement.appendChild(placeholder);

    const filteredAbilities =
        window.abilities.filter(abilityFilter);

    const categories = {};

    filteredAbilities.forEach(function (ability) {
        const category = ability.category || "Other";

        if (!categories[category]) {
            categories[category] = [];
        }

        categories[category].push(ability);
    });

    Object.entries(categories).forEach(
        function ([category, abilities]) {
            const optgroup =
                document.createElement("optgroup");

            optgroup.label = category;

            abilities.forEach(function (ability) {
                const option =
                    document.createElement("option");

                option.value = ability.id;
                option.textContent = ability.name;

                optgroup.appendChild(option);
            });

            selectElement.appendChild(optgroup);
        }
    );
}

//
function previewSelectedAbility(slot) {
    const select = slot.querySelector("select");

    if (!select) {
        return;
    }

    const selectedAbility = abilities.find(function (ability) {
        return ability.id === select.value;
    });

    const fields = slot.querySelectorAll(
        ".ability-entry-fields label"
    );

    let nameInput = null;
    let categoryInput = null;
    let descriptionTextarea = null;

    fields.forEach(function (label) {
        const labelText = label.childNodes[0].textContent.trim();

        if (labelText === "Name") {
            nameInput = label.querySelector("input");
        }

        if (labelText === "Category") {
            categoryInput = label.querySelector("input");
        }

        if (labelText === "Description") {
            descriptionTextarea = label.querySelector("textarea");
        }
    });

    if (!selectedAbility) {
        if (nameInput) {
            nameInput.value = "";
        }

        if (categoryInput) {
            categoryInput.value = "";
        }

        if (descriptionTextarea) {
            descriptionTextarea.value = "";
        }

        return;
    }

    if (nameInput) {
        nameInput.value = selectedAbility.name;
    }

    if (categoryInput) {
        categoryInput.value = selectedAbility.category;
    }

    if (descriptionTextarea) {
        descriptionTextarea.value =
            selectedAbility.description || "";
    }
}

// backgrounds

function isBackground(ability) {
    return ability.category
        ?.trim()
        .toLowerCase() === "backgrounds";
}

function populateBackgroundSelect() {
    const select =
        document.getElementById("backgroundSelect");

    if (!select || !Array.isArray(window.abilities)) {
        console.error(
            "Could not populate the background dropdown."
        );
        return;
    }

    select.innerHTML = "";

    const placeholder =
        document.createElement("option");

    placeholder.value = "";
    placeholder.textContent =
        "Choose a background...";

    select.appendChild(placeholder);

    const backgrounds =
        window.abilities.filter(isBackground);

    const optionGroup =
        document.createElement("optgroup");

    optionGroup.label = "Backgrounds";

    backgrounds.forEach(function (background) {
        const option =
            document.createElement("option");

        option.value = background.id;
        option.textContent = background.name;

        optionGroup.appendChild(option);
    });

    select.appendChild(optionGroup);
}

function getBackgroundById(backgroundId) {
    return window.abilities.find(function (ability) {
        return (
            ability.id === backgroundId &&
            isBackground(ability)
        );
    }) ?? null;
}

function previewSelectedBackground() {
    const select =
        document.getElementById("backgroundSelect");

    const nameField =
        document.getElementById("backgroundName");

    const descriptionField =
        document.getElementById(
            "backgroundDescription"
        );

    const background =
        getBackgroundById(select.value);

    if (!background) {
        nameField.value = "";
        descriptionField.value = "";
        return;
    }

    nameField.value = background.name;
    descriptionField.value =
        background.description || "";
}

document
    .getElementById("viewBackgroundButton")
    ?.addEventListener(
        "click",
        previewSelectedBackground
    );

document
    .getElementById("backgroundSelect")
    ?.addEventListener(
        "change",
        previewSelectedBackground
    );
    
function setSelectedBackground() {
    const select =
        document.getElementById("backgroundSelect");

    const background =
        getBackgroundById(select.value);

    if (!background) {
        printCombatLog(
            "Choose a background first."
        );
        return;
    }

    characterState.backgroundId =
        background.id;

    renderBackground();

    printCombatLog(
        `Background selected: ${background.name}.`
    );
}

document
    .getElementById("setBackgroundButton")
    ?.addEventListener(
        "click",
        setSelectedBackground
    );

function renderBackground() {
    const nameField =
        document.getElementById("backgroundName");

    const descriptionField =
        document.getElementById(
            "backgroundDescription"
        );

    const background =
        getBackgroundById(
            characterState.backgroundId
        );

    if (!background) {
        nameField.value = "";
        descriptionField.value = "";
        return;
    }

    nameField.value = background.name;
    descriptionField.value =
        background.description || "";
}

document.addEventListener(
    "DOMContentLoaded",
    function () {
        populateBackgroundSelect();
        renderBackground();
    }
);


//#endregion


// ======================================================
// 8. SKILLS
// ======================================================

//#region Skills

function createSkillEntry(skill) {
    const entry = document.createElement("div");

    entry.classList.add("skill-entry");
    entry.dataset.skillId = skill.id;

    entry.innerHTML = `
        <div class="skill-heading">
            <h4 class="skill-name"></h4>
            <span class="skill-attribute"></span>
            <span class="skill-bonus">+0</span>
        </div>

        <label>
            <input
                type="checkbox"
                class="skill-proficient"
            >
            Proficient
        </label>

        <label>
            <input
                type="checkbox"
                class="skill-expertise"
            >
            Expertise
        </label>

        <p class="skill-description"></p>
    `;

    entry.querySelector(".skill-name").textContent =
        skill.name;

    entry.querySelector(".skill-attribute").textContent =
        capitalize(skill.attribute);

    entry.querySelector(".skill-description").textContent =
        skill.description;

    const proficientCheckbox =
        entry.querySelector(".skill-proficient");

    const expertiseCheckbox =
        entry.querySelector(".skill-expertise");

    proficientCheckbox.addEventListener("change", function () {
        if (!proficientCheckbox.checked) {
            expertiseCheckbox.checked = false;
        }

        updateSkillEntry(entry, skill);
        updateSkillCounts();
    });

    expertiseCheckbox.addEventListener("change", function () {
        if (expertiseCheckbox.checked) {
            proficientCheckbox.checked = true;
        }

        updateSkillEntry(entry, skill);
        updateSkillCounts();
    });

    updateSkillEntry(entry, skill);

    return entry;
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function updateSkillEntry(entry, skill) {
    const proficient =
        entry.querySelector(".skill-proficient").checked;

    const expertise =
        entry.querySelector(".skill-expertise").checked;

    const skillState = {
        proficient,
        expertise
    };

    const bonus =
        calculateSkillBonus(skill, skillState);

    const bonusDisplay =
        entry.querySelector(".skill-bonus");

    bonusDisplay.textContent = formatSignedNumber(bonus);
}

function formatSignedNumber(number) {
    return number >= 0 ? `+${number}` : String(number);
}

function updateAllSkillBonuses() {
    document
        .querySelectorAll(".skill-entry")
        .forEach(function (entry) {
            const skillId = entry.dataset.skillId;

            const skill = window.skills.find(function (item) {
                return item.id === skillId;
            });

            if (skill) {
                updateSkillEntry(entry, skill);
            }
        });
}

document
    .getElementById("proficiencyBonus")
    ?.addEventListener("input", updateAllSkillBonuses);

function updateSkillCounts() {
    const entries =
        document.querySelectorAll(".skill-entry");

    let proficiencyCount = 0;
    let expertiseCount = 0;

    entries.forEach(function (entry) {
        const proficient =
            entry.querySelector(".skill-proficient")?.checked;

        const expertise =
            entry.querySelector(".skill-expertise")?.checked;

        if (proficient) {
            proficiencyCount++;
        }

        if (expertise) {
            expertiseCount++;
        }
    });

    const proficiencyDisplay =
        document.getElementById("skillProficiencyCount");

    const expertiseDisplay =
        document.getElementById("skillExpertiseCount");

    if (proficiencyDisplay) {
        proficiencyDisplay.textContent =
            String(proficiencyCount);
    }

    if (expertiseDisplay) {
        expertiseDisplay.textContent =
            String(expertiseCount);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    renderSkills();
});

// skills

function calculateSkillBonus(skill, skillState) {
    const attributeModifier = getAttributeModifier(skill.attribute);
    const proficiencyBonus = getProficiencyBonus(characterState.level);

    let bonus = attributeModifier;

    if (skillState.expertise) {
        bonus += proficiencyBonus * 2;
    } else if (skillState.proficient) {
        bonus += proficiencyBonus;
    }

    return bonus;
}

function getAttributeModifier(attribute) {
    const modifierField =
        document.getElementById(`${attribute}Modifier`);

    return Number.parseInt(modifierField?.value, 10) || 0;
}

//#endregion

// ======================================================
// 9. MAGIC AND OTHER TECHNIQUES
// ======================================================
// populateTransformationSelect()
// handleTransform()
// handleRevert()
// getTransformationBonus()
// renderActiveTransformation()

// ************************************************************************
// This section actually seems fine - no dead or legacy code, and it works
// ************************************************************************

//#region Magic and Other Techniques

// magic and other techniques

function populateMagicTechniqueSelect() {
    const select =
        document.getElementById("magicTechniqueSelect");

    if (
        !select ||
        !Array.isArray(window.magicAndOtherTechniques)
    ) {
        console.error(
            "Could not load magic and other techniques."
        );

        return;
    }

    select.innerHTML = "";

    const placeholder =
        document.createElement("option");

    placeholder.value = "";
    placeholder.textContent =
        "Choose a technique...";

    select.appendChild(placeholder);

    const groupedTechniques = {};

    window.magicAndOtherTechniques.forEach(
        function (technique) {
            const category =
                technique.category || "Other";

            if (!groupedTechniques[category]) {
                groupedTechniques[category] = [];
            }

            groupedTechniques[category].push(
                technique
            );
        }
    );

    Object.entries(groupedTechniques).forEach(
        function ([category, techniques]) {
            const optionGroup =
                document.createElement("optgroup");

            optionGroup.label = category;

            techniques.forEach(function (technique) {
                const option =
                    document.createElement("option");

                option.value = technique.id;
                option.textContent = technique.name;

                optionGroup.appendChild(option);
            });

            select.appendChild(optionGroup);
        }
    );
}

function getMagicTechniqueById(techniqueId) {
    if (!techniqueId) {
        return null;
    }

    return (
        window.magicAndOtherTechniques.find(
            function (technique) {
                return technique.id === techniqueId;
            }
        ) || null
    );
}

function displaySelectedMagicTechnique() {
    const select =
        document.getElementById(
            "magicTechniqueSelect"
        );

    const nameField =
        document.getElementById(
            "magicTechniqueName"
        );

    const categoryField =
        document.getElementById(
            "magicTechniqueCategory"
        );

    const descriptionField =
        document.getElementById(
            "magicTechniqueDescription"
        );

    if (
        !select ||
        !nameField ||
        !categoryField ||
        !descriptionField
    ) {
        console.error(
            "Could not find the technique display fields."
        );

        return;
    }

    const technique =
        getMagicTechniqueById(select.value);

    if (!technique) {
        nameField.value = "";
        categoryField.value = "";
        descriptionField.value = "";
        return;
    }

    nameField.value = technique.name || "";
    categoryField.value =
        technique.category || "";

    descriptionField.value =
        technique.description || "";
}

document.addEventListener(
    "DOMContentLoaded",
    function () {
        populateMagicTechniqueSelect();

        const select =
            document.getElementById(
                "magicTechniqueSelect"
            );

        const viewButton =
            document.getElementById(
                "viewMagicTechniqueButton"
            );

        /*
         * Automatically display the technique
         * whenever the dropdown changes.
         */
        select?.addEventListener(
            "change",
            displaySelectedMagicTechnique
        );

        /*
         * The View button performs the same action.
         */
        viewButton?.addEventListener(
            "click",
            displaySelectedMagicTechnique
        );
    }
);

//#endregion


// ======================================================
// 10. TRANSFORMATIONS
// ======================================================
// populateTransformationSelect()
// handleTransform()
// handleRevert()
// getTransformationBonus()
// renderActiveTransformation()

//#region Transformations

function populateTransformationSelect() {
    const select =
        document.getElementById("transformationSelect");

    if (!select || !Array.isArray(window.transformations)) {
        console.error(
            "Could not populate transformations."
        );
        return;
    }

    select.innerHTML = "";

    const placeholder =
        document.createElement("option");

    placeholder.value = "";
    placeholder.textContent =
        "Choose a transformation...";

    select.appendChild(placeholder);

    window.transformations.forEach(function (transformation) {
        const option =
            document.createElement("option");

        option.value = transformation.id;
        option.textContent = transformation.name;

        select.appendChild(option);
    });
}

function getTransformationById(id) {
    return (
        window.transformations.find(
            function (transformation) {
                return transformation.id === id;
            }
        ) || null
    );
}

function getActiveTransformation() {
    return getTransformationById(
        characterState.activeTransformationId
    );
}

function handleTransform() {
    // Event Listeners should make it so readCharacterInputs() is no longer needed
    // readCharacterInputs();

    const select =
        document.getElementById("transformationSelect");

    const transformation =
        getTransformationById(select?.value);

    if (!transformation) {
        printCombatLog(
            "Choose a transformation first."
        );
        return;
    }

    const qpCost =
        Number(transformation.qpCost) || 0;

    if (characterState.calculatedStats.currentQP >= qpCost) {
        printCombatLog(
            `${transformation.name} requires ${qpCost} QP.`
        );
        return;
    }

    characterState.calculatedStats.currentQP -= qpCost;

    characterState.activeTransformationId =
        transformation.id;

    calculateAllStats();
    renderAllStats();

    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    printCombatLog(
        characterName +
        transformation.logOutput
    );
}

function handleRevert() {
    const transformation =
        getActiveTransformation();

    if (!transformation) {
        printCombatLog(
            "The character is already in base form."
        );
        return;
    }

    characterState.activeTransformationId = null;

    clearTransformationBonuses();

    calculateAllStats();
    renderAllStats();

    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    printCombatLog(
        `${characterName} reverted from ${transformation.name}.`
    );
}

function renderActiveTransformation() {
    const display =
        document.getElementById(
            "activeTransformation"
        );

    if (!display) {
        return;
    }

    const transformation =
        getActiveTransformation();

    display.textContent =
        transformation
            ? transformation.name
            : "Base Form";
}

function getTransformationBonus(propertyName) {
    const transformation =
        getActiveTransformation();

    return Number(
        transformation?.[propertyName]
    ) || 0;
}


// This one is actually fine I think. Called by recalculateCharacter.
// calculateAllStats should also call this?
function applyTransformationBonuses(transformation) {
    characterState.transformationBonuses =
        getEmptyTransformationBonuses();
    
    characterState.transformationBonuses.bonusHPperlevel =
        transformation.bonusHpPerLevel;

    characterState.transformationBonuses.bonusQPperlevel =
        transformation.bonusQpPerLevel;

    characterState.transformationBonuses.adjustedLevelIncrease =
        transformation.adjustedLevelIncrease;

    characterState.transformationBonuses.dodgeACBonus =
        transformation.dodgeAcBonus;

    characterState.transformationBonuses.bonusMeleeDamage =
        transformation.bonusMeleeDamage;

    characterState.transformationBonuses.bonusCombatPB =
        transformation.bonusCombatPb;

    characterState.transformationBonuses.bonusLiftingStrengthMultiplier =
        transformation.bonusLiftingStr;

    characterState.transformationBonuses.bonusFlightSpeed =
        transformation.bonusSpeed;

    characterState.transformationBonuses.bonusFlightPercentage =
        1 +
        transformation.bonusSpeedPercentage / 100;

    characterState.transformationBonuses.bonusGroundSpeed =
        transformation.bonusGroundSpeed;

    characterState.transformationBonuses.bonusKiDice =
        transformation.bonusKiDice;

    characterState.transformationBonuses.bonusElementalDice =
        transformation.bonusElementalDice;

    characterState.transformationBonuses.wisdom =
        transformation.bonusWisdom;

    characterState.transformationBonuses.charisma =
        transformation.bonusCharisma;
}

function getEmptyTransformationBonuses() {
    return {
        strength: 0,
        dexterity: 0,
        constitution: 0,
        intelligence: 0,
        wisdom: 0,
        charisma: 0,

        bonusHPperlevel: 0,
        bonusQPperlevel: 0,
        adjustedLevelIncrease: 0,
        dodgeACBonus: 0,
        bonusMeleeDamage: 0,
        combatProficiencyBonus: 0,
        liftingStrengthMultiplier: 1,
        bonusSpeed: 0,
        bonusSpeedPercentage: 0,
        bonusGroundSpeed: 0,
        bonusKiDice: 0,
        bonusElementalDice: 0
    };
}

function clearTransformationBonuses() {
    characterState.transformationBonuses =
        getEmptyTransformationBonuses();
}

//#endregion


// ======================================================
// 11. COMBAT
// ======================================================
// populatePhysicalAttackSelect()
// handlePhysicalAttack()
// calculateMeleeKiDamage()
// rollDice()
// other attack handlers later

//#region Combat

function populatePhysicalAttackSelect() {
     console.log("populatePhysicalAttackSelect called");
    const select =
        document.getElementById("physicalAttackSelect");

    if (!select) {
        console.error(
            "Could not find #physicalAttackSelect."
        );
        return;
    }

    if (!Array.isArray(window.attacks)) {
        console.error(
            "window.attacks was not loaded."
        );
        return;
    }

    select.innerHTML = "";

    const placeholder =
        document.createElement("option");

    placeholder.value = "";
    placeholder.textContent =
        "Choose an attack action...";

    select.appendChild(placeholder);

    const physicalAttacks =
        window.attacks.filter(function (attack) {
            return attack.attackType === "physical";
        });

    console.log(
        "Physical attacks found:",
        physicalAttacks
    );

    const groupedAttacks = {};

    physicalAttacks.forEach(function (attack) {
        const category =
            attack.category || "Other Attacks";

        if (!groupedAttacks[category]) {
            groupedAttacks[category] = [];
        }

        groupedAttacks[category].push(attack);
    });

    Object.entries(groupedAttacks).forEach(
        function ([category, attacks]) {
            const optionGroup =
                document.createElement("optgroup");

            optionGroup.label = category;

            attacks.forEach(function (attack) {
                const option =
                    document.createElement("option");

                option.value = attack.id;
                option.textContent = attack.name;

                optionGroup.appendChild(option);
            });

            select.appendChild(optionGroup);
        }
    );
}

function getAttackById(attackId) {
    return window.attacks.find(function (attack) {
        return attack.id === attackId;
    }) ?? null;
}

function getAttackDamageDice(attack, level) {
    /*
     * Ordinary attacks can still use a fixed damage object.
     */
    if (!Array.isArray(attack.damageScaling)) {
        return attack.damage;
    }

    /*
     * Start with the first progression entry.
     */
    let selectedDamage = attack.damageScaling[0];

    /*
     * Replace it whenever the character qualifies
     * for a higher-level entry.
     */
    attack.damageScaling.forEach(function (damageEntry) {
        if (level >= damageEntry.minimumLevel) {
            selectedDamage = damageEntry;
        }
    });

    return {
        numberOfDice: selectedDamage.numberOfDice,
        dieSides: selectedDamage.dieSides
    };
}

function getProficiencyBonus(level) {
    const progression =
        window.proficiencyBonusScaling;

    if (!Array.isArray(progression)) {
        console.error(
            "proficiencyBonusProgression was not loaded."
        );

        return 0;
    }

    let selectedBonus = 0;

    progression.forEach(function (entry) {
        console.log("PB entry:", entry);
        if (level >= entry.minimumLevel) {
            selectedBonus =
                Number(entry.proficiencyBonus) || 0;
        }
    });

    return selectedBonus;
}

function populateKiAttackSelect() {
    const select =
        document.getElementById("kiAttackSelect");

    if (!select) {
        console.error(
            "Could not find #kiAttackSelect."
        );
        return;
    }

    if (!Array.isArray(window.attacks)) {
        console.error(
            "window.attacks was not loaded."
        );
        return;
    }

    select.innerHTML = "";

    const placeholder =
        document.createElement("option");

    placeholder.value = "";
    placeholder.textContent =
        "Choose a Ki attack...";

    select.appendChild(placeholder);

    const availableKiAttacks =
        window.attacks.filter(function (attack) {
            return (
                attack.attackType === "ki" &&
                characterKnowsKiAttack(attack)
            );
        });

    const groupedAttacks = {};

    availableKiAttacks.forEach(function (attack) {
        const category =
            attack.category || "Other";

        if (!groupedAttacks[category]) {
            groupedAttacks[category] = [];
        }

        groupedAttacks[category].push(attack);
    });

    Object.entries(groupedAttacks).forEach(
        function ([category, attacks]) {
            const optionGroup =
                document.createElement("optgroup");

            optionGroup.label = category;

            attacks.forEach(function (attack) {
                const option =
                    document.createElement("option");

                option.value = attack.id;
                option.textContent = attack.name;

                optionGroup.appendChild(option);
            });

            select.appendChild(optionGroup);
        }
    );
}

document.addEventListener(
    "DOMContentLoaded",
    function () {
        populateKiAttackSelect();

        const kiAttackButton =
            document.getElementById(
                "kiAttackButton"
            );

        kiAttackButton?.addEventListener(
            "click",
            handleKiAttack
        );
    }
);

function populateElementalAttackSelect() {
    const select =
        document.getElementById(
            "elementalAttackSelect"
        );

    if (!select) {
        console.error(
            "Could not find #elementalAttackSelect."
        );
        return;
    }

    if (!Array.isArray(window.attacks)) {
        console.error(
            "window.attacks was not loaded."
        );
        return;
    }

    select.innerHTML = "";

    const placeholder =
        document.createElement("option");

    placeholder.value = "";
    placeholder.textContent =
        "Choose an elemental attack...";

    select.appendChild(placeholder);

    const availableAttacks =
        window.attacks.filter(
            function (attack) {
                return (
                    attack.attackType === "elemental" &&
                    characterKnowsElementalAttack(
                        attack
                    )
                );
            }
        );

    const groupedAttacks = {};

    availableAttacks.forEach(
        function (attack) {
            const category =
                attack.category ||
                "Other Elemental Attacks";

            if (!groupedAttacks[category]) {
                groupedAttacks[category] = [];
            }

            groupedAttacks[category].push(
                attack
            );
        }
    );

    Object.entries(groupedAttacks).forEach(
        function ([category, attacks]) {
            const optionGroup =
                document.createElement(
                    "optgroup"
                );

            optionGroup.label = category;

            attacks.forEach(
                function (attack) {
                    const option =
                        document.createElement(
                            "option"
                        );

                    option.value = attack.id;
                    option.textContent =
                        attack.name;

                    optionGroup.appendChild(
                        option
                    );
                }
            );

            select.appendChild(optionGroup);
        }
    );
}

document.addEventListener(
    "DOMContentLoaded",
    function () {
        populateElementalAttackSelect();

        const elementalAttackButton =
            document.getElementById(
                "elementalAttackButton"
            );

        elementalAttackButton?.addEventListener(
            "click",
            handleElementalAttack
        );
    }
);

// **********************************************************************************
// Flesh out resolver functions, incorporate the info from data.js
// **********************************************************************************

function fillLogTemplate(
    template,
    values
) {
    return template.replace(
        /\{(\w+)\}/g,
        function (match, key) {
            return values[key] ?? match;
        }
    );
}

const message =
    fillLogTemplate(
        attack.logOutputTemplate,
        {
            name: characterState.name,
            attackRoll: result.attackRoll.total,
            damage: result.damageRoll.total
        }
    );

printCombatLog(message);

reactionThreshold =
    characterState.calculatedStats.touchAC - 5;


function handlePhysicalAttack() {
    const select =
        document.getElementById("physicalAttackSelect");

    const attack =
        getAttackById(select?.value);

    if (!attack) {
        printCombatLog("Choose an attack first.");
        return;
    }

    resolvePhysicalAttack(attack);
}

function resolvePhysicalAttack(attack) {
    switch (attack.resolver) {
        case "meleewpnattack":
            resolveMeleeWeaponAttack(attack);
            break;

        case "unarmedstrike":
            resolveUnarmedStrike(attack);
            break;

        case "unarmedflurry":
            resolveUnarmedFlurry(attack);
            break;

        case "unarmedsmite":
            resolveUnarmedSmite(attack);
            break;

        case "flyingKick":
            resolveFlyingKick(attack);
            break;

        case "palmheelkiwave":
            resolvePalmHeelKiWave(attack);
            break;

        case "manthrowaction":
            resolveThrowAction(attack);
            break;

        case "manthrowreaction":
            resolveThrowReaction(attack);
            break;

        case "mandisarmaction":
            resolveDisarmAction(attack);
            break;

        case "mandisarmreaction":
            resolveDisarmReaction(attack);
            break;

        default:
            console.error(
                `Unknown physical attack resolver: ${attack.resolver}`
            );
    }
}

function handleElementalAttack() {
    const select =
        document.getElementById("elementalAttackSelect");

    const attack =
        getAttackById(select?.value);

    if (!attack) {
        printCombatLog("Choose an elemental attack first.");
        return;
    }

    resolveElementalAttack(attack);
}

function resolveElementalAttack(attack) {
    switch (attack.resolver) {
        case "flamesLine":
            resolveFlamesLine(attack);
            break;

        case "flamesCone":
            resolveFlamesCone(attack);
            break;

        case "fireball":
            resolveFireball(attack);
            break;

        case "lightningBolt":
            resolveLightningBolt(attack);
            break;

        case "stormAvatarLightning":
            resolveStormAvatarLightning(attack);
            break;

        case "shock":
            resolveShock(attack);
            break;

        case "stun":
            resolveElementalStun(attack);
            break;

        case "quake":
            resolveQuake(attack);
            break;

        case "pothole":
            resolvePothole(attack);
            break;

        case "sinkholeDirt":
            resolveSinkhole(attack);
            break;
        
        case "sinkholeSand":
            resolveSinkholeSand(attack);
            break;

        case "iceSpear":
            resolveIceSpear(attack);
            break;

        case "iceShards":
            resolveIceShards(attack);
            break;

        case "plasmaBall":
            resolvePlasmaBall(attack);
            break;

        case "acidSplash":
            resolveAcidSplash(attack);
            break;

        case "burningSand":
            resolveBurningSand(attack);
            break;

        case "dustCloud":
            resolveDustCloud(attack);
            break;

        case "freezingWind":
            resolveFreezingWind(attack);
            break;

        default:
            console.error(
                `Unknown elemental attack resolver: ${attack.resolver}`
            );
    }
}

function getPhysicalAttackModifier() {
    const strengthModifier =
        getAbilityModifier("strength");

    const dexterityModifier =
        getAbilityModifier("dexterity");

    return Math.max(
        strengthModifier,
        dexterityModifier
    );
}

function getPhysicalAttackBonus() {
    return (
        getPhysicalAttackModifier() +
        characterState.calculatedStats.combatProficiencyBonus
    );
}

function rollUnarmedAttack(
    attack,
    attackPenalty = 0
) {
    const attackBonus =
        getPhysicalAttackBonus() +
        attackPenalty;

    const attackRoll =
        rollDice(1, 20, attackBonus);

    const damageDice =
        getFinalUnarmedDamageDice(
            attack,
            characterState.calculatedStats.level
        );

    const damageModifier =
        getAbilityModifier("strength") +
        characterState.calculatedStats.bonusMeleeDamage;

    const damageRoll =
        rollDice(
            damageDice.numberOfDice,
            damageDice.dieSides,
            damageModifier
        );

    return {
        attackBonus,
        attackRoll,
        damageDice,
        damageModifier,
        damageRoll
    };
}

/*
    equipped weapon	- only show if there is a weapon equipped? does unarmed strike damage (for supers) but gives advantage against unarmed opponents (even supers); may be easily sundered by another super though if made of mundane materials
	unarmed strike (+ up to half max ki dice)
	unarmed strike (flurry, optional ki dice)
	unarmed strike (smite, optional ki dice)
	flying kick (each ki dice represents +10 ft)
	stunning palm heel (+ up to max ki dice)
	disarm (action)
	disarm (reaction)
	throw (action)
	throw (reaction)
*/

// only show in drop-down list if equipped (or say "no weapon equipped"), then have to retrieve the needed information from characterState
function resolveMeleeWeaponAttack(attack)  {

    
}

function resolveUnarmedStrike(attack) {
    // Calculate any optional Ki enhancement.
    const meleeKiDamage =
        calculateMeleeKiDamage();
    
    if (characterState.baseStats.currentQP < meleeKiDamage)  printCombatLog("Not enough ki points for unarmed strike with ki wave!");
    else  decrementKiPoints(meleeKiDamage);
    
    // Stop if the player selected too many Ki Dice.
    if (!meleeKiDamage.valid) {
        printCombatLog(meleeKiDamage.message);
        return;
    }

     // Roll the basic physical attack and damage.
    const result =
        rollUnarmedAttack(attack);

    // Add the physical and Ki damage together.
    const totalDamage =
        result.damageRoll.total +
        meleeKiDamage.total;

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attackRoll: result.attackRoll.total,
                damage: totalDamage
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
}

function resolveUnarmedFlurry(attack) {
    const meleeKiDamage =
        calculateMeleeKiDamage();
    
    if (characterState.baseStats.currentQP < 6 + meleeKiDamage)  printCombatLog("Not enough ki points for flurry!");
    else  decrementKiPoints(6+ meleeKiDamage);
    
    const flurryPenalty = -4;

    const attack1 =
        rollUnarmedAttack(
            attack,
            flurryPenalty
        );

    const attack2 =
        rollUnarmedAttack(
            attack,
            flurryPenalty
        );

    // Stop if the player selected too many Ki Dice.
    if (!meleeKiDamage.valid) {
        printCombatLog(meleeKiDamage.message);
        return;
    }   

    const damagePenalty = characterState.calculatedStats.bonusMeleeDamage / 2;

    // Add the physical and Ki damage together.
    const totalDamage1 =
        attack1.damageRoll.total +
        meleeKiDamage.total -
        damagePenalty;

    const totalDamage2 =
        attack2.damageRoll.total +
        meleeKiDamage.total - 
        damagePenalty;    

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attackRoll: result.attackRoll.total,
                damage: totalDamage1,
                attackRoll2: result.attackRoll.total,
                damage2: totalDamage2
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
}

function resolveUnarmedSmite(attack)  {
    const meleeKiDamage =
        calculateMeleeKiDamage();

    if (characterState.baseStats.currentQP < 12 + meleeKiDamage)  printCombatLog("Not enough ki points for smite!");
    else  decrementKiPoints(12 + meleeKiDamage);
    
    const result =
        rollUnarmedAttack(attack);

    // Calculate any optional Ki enhancement.

    // Stop if the player selected too many Ki Dice.
    if (!meleeKiDamage.valid) {
        printCombatLog(meleeKiDamage.message);
        return;
    }

    // Also somewhere -4 ac until next turn? Could do something like add -4 to Buffs/Debuffs, but this is probably not a good way to do it

    // You can add an additional 0.5 * (str + melee damage bonus) damage to a single melee attack. The attack uses only half your proficiency bonus. If the target doesn't absorb the damage with super qi, they must make a DC 18 constitution saving throw or be stunned for 1 round (non-supers without armor or iron body are instantly KO'd). On a critical hit, the stun DC increases to 20 and the duration increases to 1d4-1 rounds (min 1 round). Even if you have extra actions, you can only use this once per turn. Costs 12 qp and you take -4 to ac until your next turn. You cannot use this the same round as flurry of blows
    
    // calculate bonus damage from smite multiplier
    const bonusSmiteDamage = 0.5 * (characterState.calculatedStats.strengthModifier + characterState.calculatedStats.bonusMeleeDamage);

    // Add the physical and Ki damage together.
    const totalDamage =
        result.damageRoll.total +
        meleeKiDamage.total +
        bonusSmiteDamage;
        
    // calculate stun duration and dc; is higher if you roll a crit
    const stunDC = 18;
    const stunDuration = 1;

    if (result.attackRoll = 20) {
        stunDC = 20;
        stunDuration = rollDice(4) - 1;
        if (stunDuration = 0)  stunDuration = 1;
    }

    const rounds = "rounds";
    if (stunDuration = 1) rounds = "round"; 

    // combat log output

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attackRoll: result.attackRoll.total,
                damage: totalDamage,
                stunDC: stunDC,
                numRounds: stunDuration, 
                roundOrRounds: rounds
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// somewhere (rulesreference?) i have to put the rules for being knocked into terrain or objects. also i should somewhere explain the thing about zooming out the map (to 50 ft or 100 ft per grid square) and using terrain tiles for battles between supers. then it's much easier to determine how much damage you take from being knocked into terrain.
function resolveFlyingKick(attack)  {
    const flightAmount = getSelectedMeleeKiDice();
   
    if (characterState.baseStats.currentQP < flightAmount * _____)  printCombatLog("Not enough ki points for flying kick!");
    else  decrementKiPoints(flightAmount);

    // attack and damage, knockback
    const result =
        rollUnarmedAttack(attack);        

    // Add the physical and Ki damage together.
    const totalDamage =
        attack.damageRoll.total +
        meleeKiDamage.total + 
        flightAmount;

    strengthST = characterState.calculatedStats.StrengthST;

    const strCheck = 
        rollDice(1, 20, strengthST);

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attackRoll: result.attackRoll.total,
                damage: totalDamage,
                strengthCheck: strCheck
            }
        );
}

function resolvePalmHeelKiWave(attack)  {
    const meleeKiDamage =
        calculateMeleeKiDamage();

    if (characterState.baseStats.currentQP < 12 + meleeKiDamage)  printCombatLog("Not enough ki points for smite!");
    else  decrementKiPoints(12 + meleeKiDamage);
    
    const result =
        rollUnarmedAttack(attack);

    // Calculate any optional Ki enhancement.

    // Stop if the player selected too many Ki Dice.
    const maxkidice = characterState.baseStats.maximumKiDice;
   
    if (meleeKiDamage > maxkidice) {
        printCombatLog("You can use at most {maxkidice} ki dice for the Palm-Heel with Ki Wave tecnique.");
        return;
    }

    // Also somewhere -4 ac until next turn? Could do something like add -4 to Buffs/Debuffs, but this is probably not a good way to do it

    // A palm heel technique using up to your max ki dice for ki wave can be used up to once per round, but it uses half your proficiency bonus and only does half bonus melee damage. Even supers or iron body users hit with this must roll a constitution saving throw equal to 10 + (the damage from ki wave) or be stunned for 1 round (still 2d4 rounds for non-supers), but supers can add their adjusted level. DR from hardened body or iron body is only applied once against the damage from an unarmed strike + melee ki wave. Also, you must pay the qp for the ki wave dice before making your attack roll.
    
    // calculate bonus damage from smite multiplier
    const bonusSmiteDamage = 0.5 * (characterState.calculatedStats.strengthModifier + characterState.calculatedStats.bonusMeleeDamage);

    // Add the physical and Ki damage together.
    const totalDamage =
        result.damageRoll.total +
        meleeKiDamage.total +
        bonusSmiteDamage;
        
    // calculate stun duration and dc; is higher if you roll a crit
    const stunDC = 18;
    const stunDuration = 1;

    if (result.attackRoll = 20) {
        stunDC = 20;
        stunDuration = rollDice(4) - 1;
        if (stunDuration = 0)  stunDuration = 1;
    }

    const rounds = "rounds";
    if (stunDuration = 1) rounds = "round"; 

    // combat log output

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attackRoll: result.attackRoll.total,
                damage: totalDamage,
                stunDC: stunDC,
                numRounds: stunDuration, 
                roundOrRounds: rounds
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

function resolveDisarmAction(attack)  {


}

function resolveDisarmReaction(attack)  {


}

function resolveThrowAction(attack)  {


}

function resolveThrowReaction(attack)  {


}

function handleKiAttack() {
    const select =
        document.getElementById("kiAttackSelect");

    const attack =
        getAttackById(select?.value);

    if (!attack) {
        printCombatLog("Choose a Ki attack first.");
        return;
    }

    resolveKiAttack(attack);
}

function resolveKiAttack(attack) {
    switch (attack.resolver) {
        case "kiwave":
            resolveKiWave(attack);
            break;

        case "smallorb":
            resolveSmallOrbKiBlast(attack);
            break;

        case "smallorbhalfdetonate":
            resolveSmallOrbHalfDetonate(attack);
            break;

        case "smallorbdetonate":
            resolveSmallOrbDetonate(attack);
            break;

        case "orb":
            resolveOrbKiBlast(attack);
            break;

        case "orbhalfdetonate":
            resolveOrbHalfDetonate(attack);
            break;

        case "orbdetonate":
            resolveOrbDetonate(attack);
            break;

        case "overchargedorb":
            resolveOverchargedKiOrb(attack);
            break;

        case "orbmelee":
            resolveMeleeOrbKiBlast(attack);
            break;

        case "doublekiblast":
            resolveDoubleKiBlast(attack);
            break;

        case "cometblast":
            resolveCometBlast(attack);
            break;

        case "ray":
            resolveRayKiBlast(attack);
            break;

        case "slashingray":
            resolveSlashingRayKiBlast(attack);
            break;

        case "specialbeamcannon":
            resolveSpecialBeamCannon(attack);
            break;

        case "beam":
            resolveBeamAttack(attack);
            break;

        case "beamsustain":
            resolveBeamSustain(attack);
            break;

        case "beamdetonate":
            resolveBeamDetonate(attack);
            break;

        case "beamimmediate":
            resolveImmediateBeamBlast(attack);
            break;

        case "superbeam":
            resolveSuperBeamAttack(attack);
            break;

        case "superbeamsustain":
            resolveSuperBeamSustain(attack);
            break;

        case "superbeamdetonate":
            resolveSuperBeamDetonate(attack);
            break;

        case "disk":
            resolveDiskKiBlast(attack);
            break;

        case "supervolley":
            resolveSuperKiBlastVolley(attack);
            break;

        case "radiant":
            resolveRadiantKiBlast(attack);
            break;

        case "deathball":
            resolveDeathBall(attack);
            break;

        case "solarflare":
            resolveSolarFlare(attack);
            break;

        default:
            console.error(
                `Unknown Ki attack resolver: ${attack.resolver}`
            );
    }
}

function resolveSmallOrbKiBlast(attack)  {
    const numKiDice =
        _______
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for orb ki blast!");
    else  decrementKiPoints(numKiDice * 2);

    // Stop if the player selected too many Ki Dice.
    if (!meleeKiDamage.valid) {
        printCombatLog(meleeKiDamage.message);
        return;
    }

    // Roll the basic physical attack and damage.
    const result =
        rollKiBlast(attack);

    // Add the physical and Ki damage together.
    const totalDamage =
        result.damageRoll.total +
        meleeKiDamage.total;

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attackRoll: result.attackRoll.total,
                damage: totalDamage
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

function characterKnowsKiAttack(attack) {
    if (!attack.requiredTechnique) {
        return true;
    }

    return characterKnowsTechnique(
        attack.requiredTechnique
    );
}

function characterKnowsElement(elementId) {
    // Replace this with however your sheet actually stores
    // Fire Magic / Air Magic / Earth Magic / Water Magic.

    const learnedAbilities =
        getLearnedAbilities();

    return learnedAbilities.some(function (ability) {
        return ability.id === elementId;
    });
}

function characterKnowsTechnique(techniqueId) {
    const learnedAbilities =
        getLearnedAbilities();

    return learnedAbilities.some(function (ability) {
        return ability.id === techniqueId;
    });
}

function characterKnowsElementalAttack(attack) {
    if (Array.isArray(attack.requiredElements)) {
        const knowsAllElements =
            attack.requiredElements.every(
                function (elementId) {
                    return characterKnowsElement(
                        elementId
                    );
                }
            );

        if (!knowsAllElements) {
            return false;
        }
    }

    if (Array.isArray(attack.requiredTechniques)) {
        const knowsAllTechniques =
            attack.requiredTechniques.every(
                function (techniqueId) {
                    return characterKnowsTechnique(
                        techniqueId
                    );
                }
            );

        if (!knowsAllTechniques) {
            return false;
        }
    }

    return true;
}

function updateMeleeKiDiceLimit() {
    const field =
        document.getElementById("meleeKiDice");

    if (!field) {
        return;
    }

    const maximum =
        getMaximumMeleeKiDice();

    field.max = String(maximum);

    if (Number(field.value) > maximum) {
        field.value = String(maximum);
    }
}

function getBaseUnarmedProgressionIndex(attack, level) {
    if (!Array.isArray(attack.damageScaling)) {
        console.error(
            `${attack.name} has no damageScaling array.`
        );

        return 0;
    }

    let selectedIndex = 0;

    attack.damageScaling.forEach(function (entry) {
        if (level >= entry.minimumLevel) {
            selectedIndex = entry.progressionIndex;
        }
    });

    return selectedIndex;
}

function getFinalUnarmedDamageDice(attack, level) {
    const baseIndex =
        getBaseUnarmedProgressionIndex(
            attack,
            level
        );

    const progressionBonus =
        getTransformationBonus(
            "unarmedDiceProgressionBonus"
        );

    const finalIndex = Math.min(
        baseIndex + progressionBonus,
        window.unarmedDamageProgression.length - 1
    );

    return window.unarmedDamageProgression[
        finalIndex
    ];
}

function getLevelBasedMeleeDamageBonus(level) {
    const progression =
        window.bonusMeleeDamageScaling;

    if (!Array.isArray(progression)) {
        console.error(
            "bonusMeleeDamageScaling was not loaded."
        );

        return 0;
    }

    let selectedBonus = 0;

    progression.forEach(function (entry) {
        if (level == entry.level) {
            selectedBonus =
                Number(entry.meleeBonusDamage) || 0;
        }
    });

    return selectedBonus;
}

function getSelectedMeleeKiDice() {
    const field =
        document.getElementById("meleeKiDice");

    return Math.max(
        0,
        Number.parseInt(field?.value, 10) || 0
    );
}

function getMaximumMeleeKiDice() {
    return Math.floor(
        characterState.maxKiDice / 2
    );
}

function calculateMeleeKiDamage() {
    const requestedDice =
        getSelectedMeleeKiDice();

    const maximumDice =
        getMaximumMeleeKiDice();

    if (requestedDice > maximumDice) {
        return {
            valid: false,
            message:
                `You can use at most ${maximumDice} Ki dice ` +
                "to enhance a melee attack."
        };
    }

    if (requestedDice === 0) {
        return {
            valid: true,
            numberOfDice: 0,
            rolls: [],
            abilityModifier: 0,
            total: 0
        };
    }

    const wisdomModifier =
        getAbilityModifier("wisdom");

    const charismaModifier =
        getAbilityModifier("charisma");

    const abilityModifier =
        wisdomModifier + charismaModifier;

    const roll =
        rollDice(
            requestedDice,
            4,
            abilityModifier
        );

    return {
        valid: true,
        numberOfDice: requestedDice,
        rolls: roll.rolls,
        abilityModifier,
        wisdomModifier,
        charismaModifier,
        total: roll.total
    };
}

document.addEventListener(
    "DOMContentLoaded",
    function () {
        console.log("Attack initialization running");

        populatePhysicalAttackSelect();

        const attackButton =
            document.getElementById(
                "physicalAttackButton"
            );

        attackButton?.addEventListener(
            "click",
            handlePhysicalAttack
        );
    }
);

// dice roller

function rollDice(numDice, dieSides, modifier = 0) {
    let total = modifier;
    const rolls = [];

    for (let i = 0; i < numDice; i++) {
        const roll = Math.floor(Math.random() * dieSides) + 1;

        rolls.push(roll);
        total += roll;
    }

    return {
        rolls: rolls,
        modifier: modifier,
        total: total
    };
}


function handleDiceRoll() {
    const numDice =
        Number(document.getElementById("numDice").value) || 1;

    const dieSides =
        Number(document.getElementById("dieType").value) || 20;

    const modifier =
        Number(document.getElementById("modifier").value) || 0;

    const result = rollDice(
        numDice,
        dieSides,
        modifier
    );

    const modifierText =
        modifier >= 0
            ? `+ ${modifier}`
            : `- ${Math.abs(modifier)}`;

    printCombatLog(
        `Rolled ${numDice}d${dieSides} ${modifierText}: ` +
        `[${result.rolls.join(", ")}] = ${result.total}`
    );
}

document.addEventListener("DOMContentLoaded", function () {
    const rollButton =
        document.getElementById("rollDiceButton");

    if (!rollButton) {
        console.error("Could not find #rollDiceButton");
        return;
    }

    rollButton.addEventListener(
        "click",
        handleDiceRoll
    );

    //printCombatLog("Combat log ready.");
});

// ======================================================
// KI DEFENSE
// ======================================================

function handleKiDefense() {
    const incomingDamage =
        Number(
            document.getElementById("incomingDamage")?.value
        ) || 0;

    const kiDiceUsed =
        Number(
            document.getElementById("kiDefenseDice")?.value
        ) || 0;

    const result =
        resolveKiDefense(
            incomingDamage,
            kiDiceUsed
        );

    if (!result.valid) {
        printCombatLog(result.message);
        return;
    }

    printCombatLog(
        `${result.kiDiceUsed} Ki Dice absorb ` +
        `${result.damageBlocked} damage. ` +
        `${result.damageRemaining} damage gets through.`
    );
}


function resolveKiDefense(
    incomingDamage,
    kiDiceUsed
) {
    const maximumKiDice =
        characterState.calculatedStats.maxKiDice;

    if (kiDiceUsed < 0) {
        return {
            valid: false,
            message:
                "Ki Dice used for defense cannot be negative."
        };
    }

    if (kiDiceUsed > maximumKiDice) {
        return {
            valid: false,
            message:
                `You can use at most ${maximumKiDice} Ki Dice.`
        };
    }

    /*
     * TODO:
     * Replace this with the actual Ki defense rule.
     */
    const defenseRoll =
        rollDice(
            kiDiceUsed,
            4
        );

    const damageBlocked =
        defenseRoll.total;

    const damageRemaining =
        Math.max(
            0,
            incomingDamage - damageBlocked
        );

    return {
        valid: true,
        kiDiceUsed,
        rolls: defenseRoll.rolls,
        damageBlocked,
        damageRemaining
    };
}

// ======================================================
// ENHANCED MOVEMENT
// ======================================================

function handleEnhancedMovement() {
    const extraDistance =
        Number(
            document.getElementById(
                "enhancedMovementDistance"
            )?.value
        ) || 0;

    const result =
        calculateEnhancedMovementCost(
            extraDistance
        );

    if (!result.valid) {
        printCombatLog(result.message);
        return;
    }

    printCombatLog(
        `Enhanced Movement: ${result.distance} ft ` +
        `costs ${result.kiCost} Ki.`
    );
}


function calculateEnhancedMovementCost(
    distance
) {
    if (distance < 0) {
        return {
            valid: false,
            message:
                "Enhanced movement distance cannot be negative."
        };
    }

    if (distance % 5 !== 0) {
        return {
            valid: false,
            message:
                "Enhanced movement must be purchased in 5 ft increments."
        };
    }

    const increments =
        distance / 5;

    /*
     * TODO:
     * Replace this with the actual cost per 5 ft.
     */
    const kiCostPerFiveFeet = 1;    // replace with actual helper function later

    const kiCost =
        increments *
        kiCostPerFiveFeet;

    return {
        valid: true,
        distance,
        increments,
        kiCost
    };
}

function handleBeamContest() {
    const select =
        document.getElementById("beamContestSelect");

    const attack =
        getAttackById(select?.value);

    if (!attack) {
        printCombatLog(
            "Choose a beam contest option first."
        );
        return;
    }

    resolveBeamContest(attack);
}

function resolveBeamContest(attack) {
    switch (attack.resolver) {
        case "beamContest":
            resolveStandardBeamContest(attack);
            break;

        case "beamContestSuper":
            resolveSuperBeamContest(attack);
            break;

        case "beamContestExtraEffort":
            resolveExtraEffortBeamContest(attack);
            break;

        case "beamContestExtraEffortSuper":
            resolveExtraEffortSuperBeamContest(attack);
            break;

        default:
            console.error(
                `Unknown beam contest resolver: ${attack.resolver}`
            );
    }
}

function resolveStandardBeamContest(attack) {
    const kiDiceUsed =
        Number(
            document.getElementById(
                "beamContestKiDice"
            )?.value
        ) || 0;

    if (kiDiceUsed <= 0) {
        printCombatLog(
            "Choose how many Ki Dice to spend."
        );
        return;
    }

    if (
        kiDiceUsed >
        characterState.calculatedStats.maxKiDice
    ) {
        printCombatLog(
            `You cannot spend more than ` +
            `${characterState.calculatedStats.maxKiDice} Ki Dice.`
        );
        return;
    }

    const result =
        calculateBeamContestRoll(
            attack,
            kiDiceUsed
        );

    if (!result.valid) {
        printCombatLog(result.message);
        return;
    }

    const characterName =
        document.getElementById(
            "characterName"
        )?.value || "The character";

    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                kidice: kiDiceUsed,
                opposedroll: result.opposedRoll,
                damage: result.damage
            }
        );

    printCombatLog(logMessage);
}

function calculateBeamContestRoll(
    attack,
    kiDiceUsed
) {
    /*
     * TODO:
     * Replace these formulas with the exact
     * beam contest rules from the manual.
     */

    const opposedRoll =
        rollDice(
            1,
            20,
            characterState.calculatedStats
                .kiAttackBonus
        ).total;

    const damageRoll =
        rollDice(
            kiDiceUsed,
            4
        );

    return {
        valid: true,
        opposedRoll,
        damage: damageRoll.total,
        damageRolls: damageRoll.rolls
    };
}

function resolveSuperBeamContest(attack) {
    // TODO:
    // Get selected Ki Dice.
    // Apply Super Beam Attack rules.
    // Call shared beam contest helpers.
    // Fill attack.logOutputTemplate.
}

function resolveExtraEffortBeamContest(attack) {
    // TODO:
    // Apply Extra Effort cost/modifier.
    // Calculate opposed roll.
    // Calculate beam damage.
    // Print combat log.
}

function resolveExtraEffortSuperBeamContest(
    attack
) {
    // TODO:
    // Combine Super Beam Attack
    // and Extra Effort rules.
}

//#endregion

// ======================================================
// 12. RENDERING
// ======================================================
// renderAttributes()
// renderCalculatedStats()
// updateCharacterSheet()

//#region Rendering


// *** Rewrite most of this, eventually goes in renderAllStats
function renderAttributes() {
    const charisma =
        calculateActualCharisma();

    const charismaField =
        document.getElementById("chaActual");

    const charismaMod =
        document.getElementById("chaMod");

    if (charismaField) {
        charismaField.value = charisma;
    }

    if (charismaMod) {
        const modifier =
            Math.floor((charisma - 10) / 2);

        charismaMod.textContent =
            modifier >= 0
                ? `(+${modifier})`
                : `(${modifier})`;
    }
}

function renderSkills() {
    const skillList = document.getElementById("skillList");

    if (!skillList || !Array.isArray(window.skills)) {
        console.error("Could not load the skill list.");
        return;
    }

    skillList.innerHTML = "";

    window.skills.forEach(function (skill) {
        const entry = createSkillEntry(skill);
        skillList.appendChild(entry);
    });

    updateSkillCounts();
    }



    function idModName(id) {
        return `${id}Mod`;
    }

    document.addEventListener("DOMContentLoaded", function () {

    // =============================
    // Ability Score Listeners
    // =============================

    const levelInput = document.getElementById("level");

    if (levelInput) {
        levelInput.addEventListener("input", updateSheet);
    }

    // =============================
    // Ability Tabs
    // =============================

    const abilityTabs =
        document.querySelectorAll(".ability-tab");

    const abilityPanels =
        document.querySelectorAll(".ability-panel");

    function openAbilityTab(tabId) {
        abilityPanels.forEach(function (panel) {
            panel.classList.remove("active");
        });

        abilityTabs.forEach(function (tab) {
            tab.classList.remove("active");
        });

        const selectedPanel =
            document.getElementById(tabId);

        const selectedTab =
            document.querySelector(
                `.ability-tab[data-tab="${tabId}"]`
            );

        if (selectedPanel) {
            selectedPanel.classList.add("active");
        }

        if (selectedTab) {
            selectedTab.classList.add("active");
        }
    }

    abilityTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            openAbilityTab(tab.dataset.tab);
        });
    });

    if (document.getElementById("class-features")) {
        openAbilityTab("class-features");
    }

    // =============================
    // Portrait
    // =============================

    const portraitInput =
        document.getElementById("portraitInput");

    const portrait =
        document.getElementById("characterPortrait");

    const placeholder =
        document.getElementById("portraitPlaceholder");

    if (portraitInput && portrait && placeholder) {
        portraitInput.addEventListener(
            "change",
            function () {
                const file = portraitInput.files[0];

                if (!file) {
                    return;
                }

                const reader = new FileReader();

                reader.onload = function (event) {
                    portrait.src = event.target.result;
                    portrait.hidden = false;
                    placeholder.hidden = true;
                };

                reader.readAsDataURL(file);
            }
        );
    }

    // transform and revert buttons

populateTransformationSelect();

document
    .getElementById("transformButton")
    ?.addEventListener(
        "click",
        handleTransform
    );

document
    .getElementById("revertButton")
    ?.addEventListener(
        "click",
        handleRevert
    );
});

//#endregion


// ======================================================
// 13. COMBAT LOG
// ======================================================
// printCombatLog()
// clearCombatLog()

// ************************************************************************
// This section is probably fine - only one function so far, but it works
// ************************************************************************

//#region Combat Log

function printCombatLog(message) {
    const combatLog =
        document.getElementById("combatLog");

    if (!combatLog) {
        return;
    }

    const entry =
        document.createElement("div");

    entry.textContent = message;
    entry.classList.add("combat-log-entry");

    combatLog.appendChild(entry);

    combatLog.scrollTop =
        combatLog.scrollHeight;
}


//#endregion

// ======================================================
// 14. INVENTORY/EQUIPMENT
// ======================================================

//#region Inventory and Equipment

function populateItemSelect() {
    const select =
        document.getElementById("itemSelect");

    if (!select) return;

    select.innerHTML = "";

    const placeholder =
        document.createElement("option");

    placeholder.value = "";
    placeholder.textContent = "Choose an item...";

    select.appendChild(placeholder);

    items.forEach(function (item) {
        const option =
            document.createElement("option");

        option.value = item.id;
        option.textContent = item.name;

        select.appendChild(option);
    });
}

function handleAddItem() {
    const select =
        document.getElementById("itemSelect");

    const itemId = select?.value;

    if (!itemId) {
        return;
    }

    addItemToInventory(itemId);

    renderInventory();
}

function addItemToInventory(itemId) {
    const existingItem =
        characterState.inventory.find(
            entry => entry.itemId === itemId
        );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        characterState.inventory.push({
            itemId: itemId,
            quantity: 1
        });
    }
}

function removeItemFromInventory(itemId) {
    const inventoryEntry =
        characterState.inventory.find(
            entry => entry.itemId === itemId
        );

    if (!inventoryEntry) {
        return;
    }

    inventoryEntry.quantity -= 1;

    if (inventoryEntry.quantity <= 0) {
        characterState.inventory =
            characterState.inventory.filter(
                entry =>
                    entry.itemId !== itemId
            );
    }

    renderInventory();
}

// example code: equipmentSlots.mainHand = "steelSword"

function getItemById(itemId) {
    return items.find(
        item => item.id === itemId
    );
}

function equipItem(itemId, slot) {
    characterState.equipmentSlots[slot] =
        itemId;

    calculateEquipmentBonuses();
    calculateAllStats();
    renderAllStats();
}

function unequipItem(slot) {
    characterState.equipmentSlots[slot] =
        null;

    calculateEquipmentBonuses();
    calculateAllStats();
    renderAllStats();
}

function calculateEquipmentBonuses() {
    characterState.bonusesEquipment = {
        armorClass: 0,
        damageResistance: 0,

        strength: 0,
        dexterity: 0,
        constitution: 0,
        intelligence: 0,
        wisdom: 0,
        charisma: 0
    };

    // Look through currently equipped items.
    // Find each item's data.js definition.
    // Add its bonuses.
}

//#endregion

// ======================================================
// 15. SAVE / LOAD
// ======================================================


// function that sets class features in characterState from class and level
