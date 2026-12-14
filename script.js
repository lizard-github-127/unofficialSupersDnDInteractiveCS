/*
I mark where I left off with *TO DO: Resume here*
I mark places where I might need to return later with *COME BACK LATER*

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
    characterClass: "ZFighter", // for version 1.0, drop-down select with "Z Fighter", "Sage", or "Arcane Mystic"; Z Fighter is the default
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
        currentQP: 400, // a derived stat but one you can edit yourself (not readonly)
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

    inventory: [],
    /*{
        itemId: "steelSword",
        quantity: 1
    },
    {
        itemId: "battleStimulant",
        quantity: 3
    }*/
    
    equipmentSlots: {
        body: null,
        armor: null,
        mainHand: null,
        offHand: null,
        belt: null,
        "implant type 1": null
    },

    // reminds me - I need to list the other traits races have, maybe in my rulesref.html
    transformationBonuses: getEmptyTransformationBonuses(),

    specialConditions: {
        rootedToEarth: false,
        homingKiBlast: false,
        improvedHomingAttack: false,
        advantage: false,
        disadvantage: false,
        extraEffort: false
    },

    grantedClassFeatures: [],

    availableBonusSlots: [],

    abilitySlots: {

    },

    // class features, backgrounds, feats and upgrades, techniques, transformations, and skills
    selectedAbilities: {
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
        martialArtsI: false,
        martialArtsII: false,
        martialArtsIII: false,
        featExtraEffort: false,
        homingKiBlast: false,
        improvedHomingAttack: false,
    },

    skillSelections: {},

    skillProficiencies: {},

    skillBonuses: {},

};

function hasAbility(abilityId) {
    return characterState.selectedAbilities[abilityId] === true;
}

function getUpgradeCount(upgradeId) {
    return characterState.selectedAbilities[upgradeId] ?? 0;
}

const strengthUpgrades = getUpgradeCount("upgradesStrength");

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

    document.getElementById("characterLevel").addEventListener("change", event => {
    if (event.target.value === "") return;

    characterState.calculatedStats.level = Number(event.target.value);

    console.log("Character level updated:", characterState.calculatedStats.level);

    calculateAllStats();
    renderAllStats();
});
}

function calculateAllStats() {
    console.log("calculateAllStats started");

    resetSkillState();
    calculateGrantedClassFeatures();
    validateAbilitySlots();
    calculateSelectedAbilities();
    validateSpecialConditions();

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

    console.log("calculateAllStats completed");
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

    stats.battlePower = 1250;
        // getBattlePower(stats.level); TO DO: Resume here, have to actually write the getBattlePower function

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

    characterState.calculatedStats.maxKiDice = 5;   // TO DO: Resume here, write getMaxKiDiceFromLevel and do whatever else I have to do
        //getMaxKiDiceFromLevel(level) +
        //(characterState.transformationBonuses.bonusKiDice || 0);

    characterState.calculatedStats.maxElementalDice = 5; // TO DO: Resume here, write getMaxKiDiceFromLevel and do whatever else I have to do
        //getMaxElementalDiceFromLevel(level) +
        //(characterState.transformationBonuses.bonusElementalDice || 0);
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

    const baseFlightSpeed = 1000;   // TO DO: Resume here, write getFlightSpeedFromLevel
        //getFlightSpeedFromLevel(level);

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
    const baseMultiplier = 2;   // TO DO: Resume here, fill it out properly
        //getLiftingStrengthMultiplierFromLevel(
            //characterState.calculatedStats.level
        //);

    const transformationMultiplier = 1;     // TO DO: Resume here, fill it out properly
        //characterState.transformationBonuses
            //.bonusLiftingStrengthMultiplier || 1;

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
    console.log("renderAllStats called");

    renderBaseStats();
    renderActualAttributes();
    renderAttributeModifiers();
    renderResources();
    renderCombatStats();
    renderMovementStats();
    renderActiveTransformation();
    renderEquipment();
    renderInventory();

    renderAbilityPanels();

    updateAllSkillBonuses();

    renderSpecialConditions();
}

function renderBaseStats() {
    document.getElementById("characterName").value =
        characterState.name;

    document.getElementById("characterClass").value =
        characterState.characterClass;

    document.getElementById("characterLevel").value =
        characterState.calculatedStats.level;

    // TODO: Render race.

    // TODO: Render XP.

    // TODO: Render base attribute scores.
    document.getElementById("strength").value =
        characterState.baseStats.strength;

    // TODO: Render other player-controlled values.
}

function renderMovementStats() {
    const stats = characterState.calculatedStats;

    document.getElementById("groundSpeed").value =
        stats.groundSpeed;

    document.getElementById("flightSpeed").value =
        stats.flightSpeed;

    document.getElementById("liftingStrengthMultiplier").value =
        stats.liftingStrengthMultiplier;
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

// TO DO: Render calculated combat statistics.
function renderCombatStats() {
    const stats = characterState.calculatedStats;

    // Actions and reactions
    document.getElementById("actionsPerRound").value =
        stats.actionsPerRound;

    document.getElementById("reactionsPerRound").value =
        stats.reactionsPerRound;

    // Initiative
    document.getElementById("initiative").value =
        stats.initiative;

    // Saving throws
    document.getElementById("StrengthST").value =
        stats.StrengthST;

    document.getElementById("DexterityST").value =
        stats.DexterityST;

    document.getElementById("ConstitutionST").value =
        stats.ConstitutionST;

    document.getElementById("IntelligenceST").value =
        stats.IntelligenceST;

    document.getElementById("WisdomST").value =
        stats.WisdomST;

    document.getElementById("CharismaST").value =
        stats.CharismaST;

    // Armor class
    document.getElementById("totalAC").value =
        stats.totalAC;

    document.getElementById("touchAC").value =
        stats.touchAC;

    document.getElementById("dodgeACBonus").value =
        stats.dodgeACBonus;

    // Proficiency bonuses
    document.getElementById("proficiencyBonus").value =
        stats.proficiencyBonus;

    document.getElementById("combatProficiencyBonus").value =
        stats.combatProficiencyBonus;

    // Attack and damage bonuses
    //document.getElementById("attackBonusMelee").value =
    //    stats.attackBonusMelee;

    //document.getElementById("attackBonusRanged").value =
    //    stats.attackBonusRanged;

    document.getElementById("bonusMeleeDamage").value =
        stats.bonusMeleeDamage;

    // Damage resistance
    document.getElementById("damageResistance").value =
        stats.damageResistance;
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

document.getElementById("characterClass")
    .addEventListener("change", function () {
        characterState.characterClass = this.value;

        calculateAllStats();
        renderAllStats();
    });

//#endregion


// ======================================================
// 2. INITIALIZATION / DOMCONTENTLOADED
// ======================================================

//#region Initialization / DOMContentLoaded

document.addEventListener("DOMContentLoaded", function () {
    initializeAbilitySlots();
    setupSpecialConditionListeners();
    setupStatListeners();
    setupInventoryListeners();
    renderSkills();

    populateItemSelect();

    calculateAllStats();
    renderAllStats();
});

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

function setupInventoryListeners() {
    document.getElementById("addItemButton")
        .addEventListener("click", handleAddItem);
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
    const flatBonus = 0;    // TO DO: Resume here, fill this out properly
        //Number(transformation.bonusSpeed) || 0;

    const percentageBonus = 0;  // TO DO: Resume here, fill this out properly
        //preTransformationSpeed *
        //((Number(
            //transformation.bonusSpeedPercentage
        //) || 0) / 100);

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

// TO DO: Resume here. Me to Chat: Okay, here's some very concrete thinking! For the selected abilities system, I can add all the variables to characterState to get started. Then the update function should call when you click the button to add, remove, or change an ability. And that function has to get the id of the ability being selected, and then use it as an input for the ability selection/deselection function. Not actually that complicated.
    // TO DO: Resume here. Me to me: I also have to make it so when you set or change the character level, it automatically adds the appropriate class features for that class.

// javascript for abilities section

let normalSlotTemplate = null;

function initializeAbilitySlots() {
    const abilityList =
        document.querySelector("#abilities .ability-list");

    if (!abilityList) {
        console.error("Could not find the ability list.");
        return;
    }

    normalSlotTemplate = Array.from(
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

    normalSlotTemplate.remove();
}

function createAbilitySlots() {
    console.log("createAbilitySlots called");
    console.log("Slot template:", normalSlotTemplate);
    console.log("Level:", characterState.calculatedStats.level);

    const abilityList =
        document.querySelector("#abilities .ability-list");

    if (!abilityList || !normalSlotTemplate) {
        console.error("General ability slots not initialized.");
        return;
    }

    const characterLevel =
        characterState.calculatedStats.level;

    // Remove previously generated general slots.
    abilityList
        .querySelectorAll(".ability-entry[data-general-slot='true']")
        .forEach(function (entry) {
            entry.remove();
        });

    // Generate slots for levels 3, 5, 7, 9, etc.
    for (let slotLevel = 3; slotLevel <= characterLevel; slotLevel += 2) {
        const slot = normalSlotTemplate.cloneNode(true);

        slot.dataset.generalSlot = "true";
        slot.dataset.slotLevel = String(slotLevel);

        prepareEmptySlot(slot, slotLevel);

        const firstBonusSlot = findFirstBonusSlot(abilityList);

        if (firstBonusSlot) {
            abilityList.insertBefore(slot, firstBonusSlot);
        } else {
            abilityList.appendChild(slot);
        }
    }
}

// things i took out of the DOM

function prepareEmptySlot(slot, slotLevel) {
    const heading = slot.querySelector("h4");
    const levelBadge = slot.querySelector(".ability-level");
    const select = slot.querySelector("select");

    // NEW: Identify the button and the unique slot.
    const changeButton = slot.querySelector(".change-ability");
    const slotId = `general-${slotLevel}`;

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

    // NEW: Restore the previously committed selection.
    if (select) {
        select.value =
            characterState.abilitySlots[slotId] ?? "";

        previewSelectedAbility(slot);
    }

    // NEW: Commit the selection when Change is clicked.
    if (changeButton && select) {
        changeButton.addEventListener("click", function () {
            const abilityId = select.value;

            if (abilityId) {
                selectAbility(slotId, abilityId);
            } else {
                deselectAbility(slotId);
            }
        });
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

    characterState.selectedAbilities.backgroundId =
        background.id;

    calculateAllStats();
    renderAllStats();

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
            characterState.selectedAbilities.backgroundId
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

function removeAbilityState(ability) {
    const key = ability.stateKey;
    const value = ability.stateValue;

    if (!key) return;

    if (typeof value === "boolean") {
        characterState.selectedAbilities[key] = false;
    } else if (typeof value === "number") {
        characterState.selectedAbilities[key] -= value;
    }
}


function calculateClassFeatures(characterClass, level) {
    const classCategoryMap = {
        ZFighter: "Z Fighters",
        Sage: "Sages",
        ArcaneMystic: "Arcane Mystics"
    };

    const category = classCategoryMap[characterClass];

    return classFeatures.filter(function (feature) {
        return (
            feature.levelgranted <= level &&
            (
                feature.category === category ||
                feature.category === "All Supers"
            )
        );
    });
}

function renderClassFeatures(grantedFeatures) {
    const abilityList = document.querySelector(
        "#class-features .ability-list"
    );

    const template = document.getElementById(
        "classFeatureTemplate"
    );

    if (!abilityList || !template) {
        console.error("Class feature elements not found.");
        return;
    }

    // Remove previously rendered class features.
    abilityList.querySelectorAll(".automatic-entry")
        .forEach(function (entry) {
            entry.remove();
        });

    // Generate an entry for each granted class feature.
    grantedFeatures.forEach(function (feature) {
        const entry = template.content
            .firstElementChild.cloneNode(true);

        const heading = entry.querySelector("h4");
        const levelBadge = entry.querySelector(".ability-level");
        const textInputs = entry.querySelectorAll("input");
        const description = entry.querySelector("textarea");

        heading.textContent = feature.name;
        levelBadge.textContent = `Level ${feature.levelgranted}`;

        textInputs[0].value = "Class Feature";
        textInputs[1].value = feature.category;

        description.value = feature.description;

        abilityList.appendChild(entry);
    });
}

function selectAbility(slotId, abilityId) {
    characterState.abilitySlots[slotId] = abilityId;

    calculateAllStats();
    renderAllStats();
}

function deselectAbility(slotId) {
    delete characterState.abilitySlots[slotId];

    calculateAllStats();
    renderAllStats();
}
function applyAbilityState(ability) {
    const key = ability.stateKey;
    const value = ability.stateValue;
    const selected = characterState.selectedAbilities;

    if (!key) return;

    if (!Object.hasOwn(selected, key)) {
        console.warn(`Unknown ability state key: ${key}`);
        return;
    }

    if (typeof value !== typeof selected[key]) {
        console.warn(`Incorrect state value type for: ${key}`);
        return;
    }

    if (typeof value === "boolean") {
        selected[key] = value;
    } else if (typeof value === "number") {
        selected[key] += value;
    }
}

function applyAbilityEffects(ability) {
    for (const effect of ability.effects ?? []) {
        switch (effect.type) {

            case "attributeBonus":
                characterState.bonusesAbilities[
                    effect.attribute
                ] += effect.value;
                break;

            case "skillProficiency":
              grantSkillProficiency(
              effect.skillId,
              effect.rank ?? 1
            );
            break;

            case "skillBonus":
              characterState.skillBonuses[effect.skillId] =
              (characterState.skillBonuses[effect.skillId] ?? 0)
              + effect.value;
            break;

            default:
                console.warn(
                    `Unknown effect type: ${effect.type}`
                );
                break;
        }
    }
}

function calculateSelectedAbilities() {

    resetAbilityState();

    // Apply the selected background.
    const background = getBackgroundById(
        characterState.selectedAbilities.backgroundId
    );

    if (background) {
        applyAbilityState(background);
        applyAbilityEffects(background);
    }

    // Apply abilities assigned to slots.
    for (const abilityId of Object.values(
        characterState.abilitySlots
    )) {
        if (!abilityId) continue;

        const ability = window.abilities.find(
            ability => ability.id === abilityId
        );

        if (!ability) {
            console.warn(`Unknown ability ID: ${abilityId}`);
            continue;
        }

        applyAbilityState(ability);
        applyAbilityEffects(ability);
    }
}

function resetAbilityState() {
    const selected = characterState.selectedAbilities;

    for (const key of Object.keys(selected)) {
        if (typeof selected[key] === "boolean") {
            selected[key] = false;
        } else if (typeof selected[key] === "number") {
            selected[key] = 0;
        }
    }

    const attributes = [
        "strength",
        "dexterity",
        "constitution",
        "intelligence",
        "wisdom",
        "charisma"
    ];

    for (const attribute of attributes) {
        characterState.bonusesAbilities[attribute] = 0;
    }
}

function calculateBonusSlots(grantedFeatures) {
    const bonusSlots = [];

    grantedFeatures.forEach(function (feature) {
        if (!feature.bonusSlots) {
            return;
        }

        feature.bonusSlots.forEach(function (slot, index) {
            bonusSlots.push({
                slotId: `bonus-${feature.id}-${index}`,
                source: feature.name,
                slotLevel: feature.levelgranted,
                allowedAbilityIds: slot.allowedAbilityIds
            });
        });
    });

    return bonusSlots;
}

function previewBonusAbility(slot) {
    const select = slot.querySelector("select");
    const description = slot.querySelector("textarea");

    const ability = window.abilities.find(function (ability) {
        return ability.id === select.value;
    });

    if (ability) {
        description.value = ability.description;
    } else {
        description.value =
            "Select one of the abilities permitted by this class feature.";
    }
}

function renderBonusSlots(bonusSlots) {
    const abilityList = document.querySelector(
        "#abilities .ability-list"
    );

    const template = document.getElementById(
        "bonusSlotTemplate"
    );

    if (!abilityList || !template) {
        console.error("Bonus slot elements not found.");
        return;
    }

    // Remove previously generated bonus slots.
    abilityList.querySelectorAll("[data-bonus-slot='true']")
        .forEach(function (entry) {
            entry.remove();
        });

    bonusSlots.forEach(function (bonusSlot) {
        const slot = template.content
            .firstElementChild.cloneNode(true);

        slot.dataset.bonusSlot = "true";
        slot.dataset.slotId = bonusSlot.slotId;

        const heading = slot.querySelector("h4");
        const levelBadge = slot.querySelector(".ability-level");
        const select = slot.querySelector("select");
        const addButton = slot.querySelector(".add-ability");
        const viewButton = slot.querySelector(".view-ability");

        heading.textContent = bonusSlot.source;
        levelBadge.textContent = `Level ${bonusSlot.slotLevel}`;

        // Populate only the permitted abilities.
        populateAbilitySelect(select, function (ability) {
            return bonusSlot.allowedAbilityIds.includes(ability.id);
        });

        // Restore any previously committed selection.
        select.value =
            characterState.abilitySlots[bonusSlot.slotId] ?? "";

        previewBonusAbility(slot);

        // Preview the currently selected ability.
        select.addEventListener("change", function () {
            previewBonusAbility(slot);
        });

        viewButton.addEventListener("click", function () {
            previewBonusAbility(slot);
        });

        // Commit or remove the selection.
        addButton.addEventListener("click", function () {
            const abilityId = select.value;

            if (abilityId) {
                selectAbility(bonusSlot.slotId, abilityId);
            } else {
                deselectAbility(bonusSlot.slotId);
            }
        });

        abilityList.appendChild(slot);
    });
}

function calculateGrantedClassFeatures() {
    characterState.grantedClassFeatures =
        calculateClassFeatures(
            characterState.characterClass,
            characterState.calculatedStats.level
        );

    characterState.availableBonusSlots =
        calculateBonusSlots(
            characterState.grantedClassFeatures
        );
}

function validateAbilitySlots() {
    const level = characterState.calculatedStats.level;
    const validSlots = new Map();

    // Register available general ability slots.
    for (let slotLevel = 3; slotLevel <= level; slotLevel += 2) {
        validSlots.set(`general-${slotLevel}`, null);
    }

    // Register available restricted bonus slots.
    characterState.availableBonusSlots.forEach(function (slot) {
        validSlots.set(slot.slotId, slot.allowedAbilityIds);
    });

    // Validate existing selections.
    for (const [slotId, abilityId] of Object.entries(
        characterState.abilitySlots
    )) {
        const ability = window.abilities.find(function (ability) {
            return ability.id === abilityId;
        });

        // Remove unavailable slots or nonexistent abilities.
        if (!validSlots.has(slotId) || !ability) {
            delete characterState.abilitySlots[slotId];
            continue;
        }

        const allowedIds = validSlots.get(slotId);

        // Validate restricted bonus slot selections.
        if (allowedIds !== null) {
            if (!allowedIds.includes(abilityId)) {
                delete characterState.abilitySlots[slotId];
            }
        } else {
            // Backgrounds cannot occupy general ability slots.
            if (ability.category === "Backgrounds") {
                delete characterState.abilitySlots[slotId];
            }
        }
    }
}

let lastRenderedLevel = null;
let lastRenderedClass = null;

function renderAbilityPanels() {

    console.log("renderAbilityPanels called");

    const level = characterState.calculatedStats.level;
    const characterClass = characterState.characterClass;

    // Only regenerate panels when necessary.
    if (
        level === lastRenderedLevel &&
        characterClass === lastRenderedClass
    ) {
        return;
    }

    createAbilitySlots();

    renderClassFeatures(
        characterState.grantedClassFeatures
    );

    renderBonusSlots(
        characterState.availableBonusSlots
    );

    lastRenderedLevel = level;
    lastRenderedClass = characterClass;
}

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

        <label>
            <input
                type="checkbox"
                class="skill-double-expertise"
            >
            Double Expertise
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

    const doubleExpertiseCheckbox =
        entry.querySelector(".skill-double-expertise");    

    proficientCheckbox.addEventListener("change", function () {
        const rank = proficientCheckbox.checked ? 1 : 0;

        setSkillSelection(skill.id, rank);
    });

    expertiseCheckbox.addEventListener("change", function () {
        const rank = expertiseCheckbox.checked ? 2 : 1;

        setSkillSelection(skill.id, rank);
    });

    doubleExpertiseCheckbox.addEventListener("change", function () {
        const rank = doubleExpertiseCheckbox.checked ? 3 : 2;

        setSkillSelection(skill.id, rank);
    });

    updateSkillEntry(entry, skill);

    return entry;
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function updateSkillEntry(entry, skill) {
    const rank =
        characterState.skillProficiencies[skill.id] ?? 0;

    const proficientCheckbox =
        entry.querySelector(".skill-proficient");

    const expertiseCheckbox =
        entry.querySelector(".skill-expertise");

    const doubleExpertiseCheckbox =
        entry.querySelector(".skill-double-expertise");

    proficientCheckbox.checked = rank >= 1;
    expertiseCheckbox.checked = rank >= 2;
    doubleExpertiseCheckbox.checked = rank >= 3;

    const bonus = calculateSkillModifier(skill);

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

    updateSkillCounts();    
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

// skills

function resetSkillState() {
    characterState.skillProficiencies = {
        ...characterState.skillSelections
    };

    characterState.skillBonuses = {};
}

function grantSkillProficiency(skillId, rank = 1) {
    const currentRank =
        characterState.skillProficiencies[skillId] ?? 0;

    characterState.skillProficiencies[skillId] =
        Math.max(currentRank, rank);
}

function calculateSkillModifier(skill) {
    const stats = characterState.calculatedStats;

    const attributeModifier =
        getAbilityModifier(skill.attribute);

    const rank =
        characterState.skillProficiencies[skill.id] ?? 0;

    const multiplier =
        skillProficiencyMultipliers[rank] ?? 0;

    const additionalBonus =
        characterState.skillBonuses[skill.id] ?? 0;

    return attributeModifier +
        Math.floor(stats.proficiencyBonus * multiplier) +
        additionalBonus;
}

/*
function renderSkills() {
    const skillList = document.getElementById("skillList");
    const template = document.getElementById("skillTemplate");

    if (!skillList || !template) {
        console.error("Skill elements not found.");
        return;
    }

    // Remove previously generated skill entries.
    skillList.querySelectorAll(".skill-entry")
        .forEach(function (entry) {
            entry.remove();
        });

    window.skills.forEach(function (skill) {
        const entry = template.content
            .firstElementChild.cloneNode(true);

        entry.dataset.skillId = skill.id;

        const name = entry.querySelector(".skill-name");
        const attribute = entry.querySelector(".skill-attribute");
        const bonus = entry.querySelector(".skill-bonus");
        const description = entry.querySelector(".skill-description");

        const proficient = entry.querySelector(".skill-proficient");
        const expertise = entry.querySelector(".skill-expertise");
        const doubleExpertise = entry.querySelector(
            ".skill-double-expertise"
        );

        const rank =
            characterState.skillProficiencies[skill.id] ?? 0;

        const modifier = calculateSkillModifier(skill);

        name.textContent = skill.name;

        attribute.textContent =
            skill.attribute.charAt(0).toUpperCase() +
            skill.attribute.slice(1);

        description.textContent = skill.description;

        bonus.textContent =
            modifier >= 0 ? `+${modifier}` : `${modifier}`;

        proficient.checked = rank >= 1;
        expertise.checked = rank >= 2;

        if (doubleExpertise) {
            doubleExpertise.checked = rank >= 3;
        }

        skillList.appendChild(entry);
    });
}
*/

function setSkillSelection(skillId, rank) {
    if (rank === 0) {
        delete characterState.skillSelections[skillId];
    } else {
        characterState.skillSelections[skillId] = rank;
    }

    calculateAllStats();
    renderAllStats();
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

    if (characterState.calculatedStats.currentQP < qpCost) {
        printCombatLog(
            `${transformation.name} requires ${qpCost} QP.`
        );
        return;
    }

    characterState.calculatedStats.currentQP -= qpCost;

    characterState.activeTransformationId =
        transformation.id;

    applyTransformationBonuses(transformation);

    calculateAllStats();
    renderAllStats();

    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    printCombatLog(
        transformation.logOutput.replaceAll("[name]", characterName)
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


function applyTransformationBonuses(transformation) {
    characterState.transformationBonuses =
        getEmptyTransformationBonuses();

    const bonuses = characterState.transformationBonuses;

    // Attribute bonuses
    bonuses.strength = transformation.bonusStrength ?? 0;
    bonuses.dexterity = transformation.bonusDexterity ?? 0;
    bonuses.constitution = transformation.bonusConstitution ?? 0;
    bonuses.intelligence = transformation.bonusIntelligence ?? 0;
    bonuses.wisdom = transformation.bonusWisdom ?? 0;
    bonuses.charisma = transformation.bonusCharisma ?? 0;

    // Resource bonuses
    bonuses.bonusHPperlevel = transformation.bonusHpPerLevel ?? 0;
    bonuses.bonusQPperlevel = transformation.bonusQpPerLevel ?? 0;
    bonuses.bonusKiDice = transformation.bonusKiDice ?? 0;
    bonuses.bonusElementalDice = transformation.bonusElementalDice ?? 0;

    // Adjusted level
    bonuses.adjustedLevelIncrease =
        transformation.adjustedLevelIncrease ?? 0;

    // Combat bonuses
    bonuses.dodgeACBonus = transformation.dodgeAcBonus ?? 0;
    bonuses.bonusMeleeDamage = transformation.bonusMeleeDamage ?? 0;
    bonuses.bonusCombatPB = transformation.bonusCombatPb ?? 0;

    bonuses.unarmedDiceProgressionBonus =
        transformation.unarmedDiceProgressionBonus ?? 0;

    // Lifting strength
    bonuses.bonusLiftingStrengthMultiplier =
        transformation.bonusLiftingStr ?? 1;

    // Movement bonuses
    bonuses.bonusFlightSpeed = transformation.bonusSpeed ?? 0;

    bonuses.bonusFlightPercentage =
        1 + (transformation.bonusSpeedPercentage ?? 0) / 100;

    bonuses.bonusGroundSpeed =
        transformation.bonusGroundSpeed ?? 0;

    // Actions and reactions
    bonuses.extraActions =
        transformation.bonusActionsPerRound ?? 0;

    bonuses.extraReactions =
        transformation.bonusReactionsPerRound ?? 0;

    // Special abilities and penalties
    bonuses.special = transformation.special ?? "";

    console.log("Applied transformation bonuses:", {
    ...characterState.transformationBonuses
});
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

        bonusKiDice: 0,
        bonusElementalDice: 0,

        adjustedLevelIncrease: 0,

        dodgeACBonus: 0,
        bonusMeleeDamage: 0,
        bonusCombatPB: 0,

        bonusLiftingStrengthMultiplier: 1,

        bonusFlightSpeed: 0,
        bonusFlightPercentage: 1,
        bonusGroundSpeed: 0,

        extraActions: 0,
        extraReactions: 0,

        unarmedDiceProgressionBonus: 0,

        special: ""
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

// TO DO: Resume here, leftover code I might need to use somewhere
/**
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
*/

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
    // A palm heel technique using up to your max ki dice for ki wave can be used up to once per round, but it uses half your proficiency bonus and only does half bonus melee damage. Even supers or iron body users hit with this must roll a constitution saving throw equal to 10 + (the damage from ki wave) or be stunned for 1 round (still 2d4 rounds for non-supers), but supers can add their adjusted level. DR from hardened body or iron body is only applied once against the damage from an unarmed strike + melee ki wave. Also, you must pay the qp for the ki wave dice before making your attack roll.

    const meleeKiDamage =
        calculateMeleeKiDamage();

    if (characterState.baseStats.currentQP < 12 + meleeKiDamage.numberOfDice)  printCombatLog("Not enough ki points for smite!");
    else  decrementKiPoints(12 + meleeKiDamage.numberOfDice);
    
    const result =
        rollUnarmedAttack(attack);

    // Calculate any optional Ki enhancement.

    // Stop if the player selected too many Ki Dice.
    const maxkidice = characterState.baseStats.maximumKiDice;
   
    if (meleeKiDamage.numberOfDice > maxkidice) {
        printCombatLog("You can use at most {maxkidice} ki dice for the Palm-Heel with Ki Wave technique.");
        return;
    }
    
    // Add the physical and Ki damage together.
    const totalDamage =
        result.damageRoll.total +
        meleeKiDamage.total;
        
    // calculate stun duration and dc; is higher if you roll a crit
    const stunDC = 10 + meleeKiDamage.total;
    const stunDuration_nonsupers = rollDice(2, 4, 0);

    if (result.attackRoll = 20) {
        totalDamage *= 2;
    }

    const rounds = "rounds";

    // combat log output

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    const attackPenalty = Math.floor(characterState.calculatedStats.combatProficiencyBonus / 2);    
    const damagePenalty = Math.floor(characterState.calculatedStats.bonusMeleeDamage / 2);

    // "{name} focuses their ki into a palm heel attack and releases a wave of energy from the center of their palm as they strike: {attackRoll} to hit, dealing {damage} damage; if they take damage, the target must make a {stunDC} Constitution saving throw or else be stunned for {numRounds} {roundOrRounds}. Supers can add their Adjusted Level to their constitution saving throw and only risk being stunned for 1 round."

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attackRoll: result.attackRoll.total - attackPenalty,
                damage: totalDamage - damagePenalty,
                stunDC: stunDC,
                numRounds: stunDuration_nonsupers, 
                roundOrRounds: rounds
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Throw and Disarm: Landing a grab requires a successful unarmed touch attack using half your poficiency bonus against your opponent's touch ac. They get an opportunity attack against you, but if you succeed you can do a judo style throw or attempt to disarm them of their weapon. The throw requires winning an opposed attack roll and does 1d6 + str damage (or double that for supers because of super strength). Disarming requires winning an opposed attack roll at -4. If you win by 5 or more points, you gain control over the weapon. If you lose by 5 or more points, your opponent gets a free attack against you with it. You can also use a reaction to grab without provoking an opportunity attack if your opponent attacks and misses your touch ac by 5 or more points.

function resolveDisarmAction(attack)  {

    const result =
        rollUnarmedAttack(attack);

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";


    // "{name} attempts to grab their opponent's weapon, and triggers an opportunity attack. If the grab or maneuver exceeds the target's touch AC they can attempt to disarm their opponent: {name}'s attack roll is {attackminus4}, and the disarm maneuver is successful if it exceeds the target's opposed attack roll. If {name} wins by 5 or more they get control of the weapon, while if their foe wins by 5 or more they get a free attack against {name}. The cost is one action."

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attackRoll: result.attackRoll.total - 4
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

function resolveThrowAction(attack)  {

    const strengthCheck = rollDice(1, 20, 0) + characterState.calculatedStats.StrengthST;

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    // "{name} attempts to grab their opponent, and triggers an opportunity attack. If the grab exceeds the target's touch AC they can attempt to grab their opponent: {name}'s strength check is {strengthcheck}, and the throw is successful if it exceeds the target's opposed strength check. You can throw your opponent for 10 ft per point you exceed their strength check by, and they may take damage if thrown into terrain or other solid objects. The cost is one action."

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                strengthcheck: strengthCheck
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Aerial Throw or Disarm: If your foe attempts a melee attack and misses your touch ac by 5 or more points, you can grab and attempt a throw or disarm maneuver. Unlike normal, this doesn't trigger an opportunity attack. It doesn't work against flurry of blows. 
        // Disarm: This requires winning an opposed attack roll at -4 after you land the grab.
            
function resolveDisarmReaction(attack)  {
    
    // "{name} attempts to grab their opponent's weapon in response to a sloppy attack (attacker rolled {touchacminus5} or lower). If the grab or maneuver exceeds the target's touch AC they can attempt to disarm their opponent: {name}'s attack roll is {attackminus4}, and the disarm maneuver is successful if it exceeds the target's opposed attack roll. If {name} wins by 5 or more they get control of the weapon, while if their foe wins by 5 or more they get a free attack against {name}. The cost is one reaction."

    const result =
        rollUnarmedAttack(attack);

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
                touchacminus5: characterState.touchAC - 5,
                attackrollminus4: result.attackRoll.total - 4
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

function resolveThrowReaction(attack)  {

    // "{name} attempts to grab their opponent in response to a sloppy attack (attacker rolled {touchacminus5} or lower), as long as it wasn't part of a flurry. If the grab exceeds the target's touch AC they can attempt to grab their opponent: {name}'s strength check is {strengthcheck}, and the throw is successful if it exceeds the target's opposed strength check. You can throw your opponent for 10 ft per point you exceed their strength check by, and they may take damage if thrown into terrain or other solid objects. The cost is one reaction."

    const result =
        rollDice(1, 20, characterState.calculatedStats.StrengthST);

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
                touchacminus5: characterState.touchAC - 5,
                strengthcheck: result.total
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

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

        case "slashingray_two":
            resolveSlashingRayKiBlast_twoSquares(attack);
            break;

        case "slashingray_three":
            resolveSlashingRayKiBlast_threeSquares(attack);
            break;

        case "slashingray_four":
            resolveSlashingRayKiBlast_fourSquares(attack);
            break;    

        case "overchargedRay":
            resolveOverchargedRayKiblast(attack);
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
            resolveSuperKiBlastVolley_oneDice(attack);
            break;

         case "supervolley2":
            resolveSuperKiBlastVolley_twoDice(attack);
            break;    

         case "supervolley3":
            resolveSuperKiBlastVolley_threeDice(attack);
            break;    

        case "radiant":
            resolveRadiantKiBlast_Orb(attack);
            break;

        case "radiantRay":
            resolveRadiantKiBlast_Ray(attack);
            break;    

        case "radiantBeam":
            resolveRadiantKiBlast_Beam(attack);
            break;

        case "radiantBeamSustain":
            resolveRadiantKiBlast_SustainBeam(attack);
            break;    

        case "deathball":
            resolveDeathBall(attack);
            break;

        case "solarflare":
            resolveSolarFlare(attack);
            break;

        case "tribeam":
            resolveTriBeamCannon(attack);
            break;

        default:
            console.error(
                `Unknown Ki attack resolver: ${attack.resolver}`
            );
    }
}

function getSelectedRangedKiDice() {
    return Number(
        document.getElementById("rangedKiDice").value
    );
}

function resolveKiWave(attack)  {

    // {name} releases a wave of energy from their palm, inflicting {damage} damage. Supers can avoid taking damage if they use a reaction to evade using step (roll opposed *proficiency + wis*) or make a DC {reflexDC} dexterity saving throw. If a super takes more than 10% their maximum hp in damage, they must make a DC 18 constitution saving throw or be stunned for 1 round (if stunned, they are also knocked prone until their next turn or if in the air they start to fall until their next turn). Mundane foes who take *any* damage are stunned for {stunduration} rounds unless they make a DC {constitutionDC} constitution saving throw, and they are also knocked prone if they cannot make a DC {strengthordexterityDC} strength or dexterity saving throw. {criticalhittext}

    console.log(attack);

    const numKiDice = getSelectedRangedKiDice();
    const kiCost = numKiDice * 2;

    if (numKiDice > characterState.maximumKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for ki wave!");
        return;
    }

    // Transformed attributes contribute to damage.
    const actualWisMod = getAbilityModifier(
        characterState.calculatedStats.actualWisdom
    );

    const actualChaMod = getAbilityModifier(
        characterState.calculatedStats.actualCharisma
    );

    // Only base attributes contribute to saving throw DCs.
    const baseWisMod = getAbilityModifier(
        characterState.baseStats.wisdom
    );

    const baseChaMod = getAbilityModifier(
        characterState.baseStats.charisma
    );

    // Roll damage.
    const result = rollDice(
        numKiDice, 4, actualWisMod + actualChaMod
    );

    // Intentionally excludes transformation bonuses for balance.
    const saveDC = 10 + numKiDice + baseWisMod + baseChaMod;

    const stunDuration_nonsupers =  rollDice(1, 4, 1).total;    // * Shouldn't this not need .total if i write .total under logMessage?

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
                damage: result.total,

                reflexDC: saveDC,
                
                stunDuration: stunDuration_nonsupers.total,
                
                constitutionDC: saveDC,
                
                strengthordexterityDC: saveDC
            }
        );

    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}


function resolveSmallOrbKiBlast(attack)  {

    // small orb ki blast: {name} fires a small ki blast: {attack} to attack for {damage} energy damage. The cost is a single action or a reaction used for an opportunity attack. {criticalhittext}

    console.log(attack);

    const numKiDice = getSelectedRangedKiDice();
    const kiCost = numKiDice * 2;

    if (numKiDice > characterState.maximumKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for small orb ki blast!");
        return;
    }
    
    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";
    
    const result =
        rollKiBlast(attack);

    let criticalHit = "";

    if (result.isCritical == 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!"

    }

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attackRoll: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// *TO DO: Resume here* need to write rollKiBlast function
    // attack roll: d20, pb (after transformations and other bonuses), dex (or sometimes wis? i forget, have to look up), also z fighters get the bonus from "martial arts i/ii/iii"
        // also, bonuses from homing attack or the arcane mystic version of homing ki blasts? leave this up to the players ... this is why i have the eventual possible html rules reference document
    // damage roll: number of dice, sides of dice, calculated cha and wis (after transformations), z fighters do double, arcane mystics do 1.5x
function rollKiBlast(attack, numKiDice, dieSides)  {

        // TO DO: Resume here, *COME BACK LATER* have to check to make sure calculated combat PB actually has all the bonuses added to it

        let attackModifier = characterState.calculatedStats.combatProficiencyBonus + getAbilityModifier(characterState.calculatedStats.actualDexterity);

        if (hasAbility(martialArtsI))  attackModifier +=1;
        if (hasAbility(martialArtsII))  attackModifier +=1;
        if (hasAbility(martialArtsIII))  attackModifier +=1;

        if (hasAbility("homingKiBlast") && characterState.specialConditions.homingKiBlast) 
        {
          // Apply Homing Ki Blast mechanics (add base form wis and cha to attack)
          attackModifier += (getAbilityModifier(characterState.baseStats.wisdom) + getAbilityModifier(characterState.baseStats.charisma));
          characterState.calculatedStats.currentQP -= (5 + 2 * numKiDice);
          
        }
        else if (hasAbility("improvedHomingAttack") && characterState.specialConditions.improvedHomingAttack)  {
            attackModifier += (getAbilityModifier(characterState.calculatedStats.actualIntelligence));
        }

        const attackRoll = rollDice(
            1,
            20,
            attackModifier
        );

        const threatConfirm = rollDice(1, 20, attackModifier);

        const criticalThreatened = 0;

        if (attackRoll.rolls >= attack.criticalThreat)  {
            criticalThreatened = 1;
        }

        // Transformed attributes contribute to damage.
        const actualWisMod = getAbilityModifier(
            characterState.calculatedStats.actualWisdom
        );

        const actualChaMod = getAbilityModifier(
            characterState.calculatedStats.actualCharisma
        );    

        const damageRoll = rollDice(
            numKiDice,
            dieSides,
            actualWisMod + actualChaMod
        );

        let damageMultiplier = 1;

        switch (characterState.characterClass) {
            case "ZFighter":
                damageMultiplier = 2;
                break;

            case "ArcaneMystic":
                damageMultiplier = 1.5;
                break;

            case "Sage":
                damageMultiplier = 1;
                break;
        }

        const totalDamage = Math.floor(
            damageRoll.total * damageMultiplier
        );

        return {
            attackRoll: attackRoll,
            damageRoll: damageRoll,
            damageMultiplier: damageMultiplier,
            totalDamage: totalDamage,
            isCritical: criticalThreatened,
            criticalThreat: threatConfirm.total,
            criticalDamage: damageRoll.rolls * (attack.criticalMultiplier - 1)
        };

}


// TO DO: Resume here, finish writing this - it shouldn't be hard
function detonateKiBlast(numKiDice)  {

    // 20 ft per dice for Z Fighters, 15 for Arcane Mystics, 10 ft for Sages?? have to double check

    // what about super beam attacks - do they still do d6 for detonating? TO DO: Resume here, check this in the manual
    /**
    return {
        radius: ,
        damageCenter: ,
        damageMid: ,
        knockbackTotal: 
    }
    */

}

function resolveSmallOrbHalfDetonate(attack)  {

    // {name} fires a small ki blast: {attack} to attack for {damage} energy damage. Then while the ki blast is still burning their foe, {name} detonates it: the explosion has a {radius} ft radius and deals {explosionDamageCenter} damage at the center, {explosionDamageMid} at {radiusHalf} ft from the center, and 0 damage at {radius} ft. Targets caught in the AoE are knocked to the edge of the blast plus {detonationKnockback} ft per 5 ft the detonation pushed them along its radius. The cost is a single action or reaction used for an opportunity attack. {criticalhittext}
        // ***still should consider including that bit about terrain maps at 50 ft or 100 ft grid scale***

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for orb ki blast!");
    else  decrementKiPoints(numKiDice * 2);    

    // TO DO: Resume here. Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attack: result.attackRoll.total,
                damage: totalDamage/**,
                radius: ,
                explosionDamageCenter: ,
                explosionDamageMid: ,
                radiusHalf: ,
                detonationKnockback: ,
                criticalhittext:  */
            }
        );

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

function resolveSmallOrbDetonate(attack)  {

    // small orb ki blast (detonate): {name} fires a small ki blast then detonates it: the explosion has a {radius} ft radius and deals {explosionDamageCenter} fire and sonic damage at the center, {explosionDamageMid} damage at {radius/2} ft from the center, and 0 damage at {radius} ft. Targets caught in the AoE are knocked to the edge of the blast plus {detonationKnockback} ft per 5 ft the detonation pushed them along its radius. The cost is a single action or reaction used for an opportunity attack. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for orb ki blast!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveOrbKiBlast(attack)  {

    // {name} fires a spherical ki blast: {attack} to attack for {damage} energy damage. The cost is two consecutive actions or a full round action. {criticalhittext}
    
}

function resolveOrbHalfDetonate(attack)  {

    // orb ki blast (detonate half): {name} launches an orb of burning ki: {attack} to attack, {damage} energy damage; then while the ki blast is still burning their foe or close to them, {name} detonates it: the explosion has a {radius} ft radius and deals {explosionDamageCenter} fire and sonic damage at the center, {explosionDamageMid} damage at {radius/2} ft from the center, and 0 damage at {radius} ft. Targets caught in the AoE are knocked to the edge of the blast plus {detonationKnockback} ft per 5 ft the detonation pushed them along its radius. The cost is two actions or a full round action. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for orb ki blast!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveOrbDetonate(attack)  {

    // orb ki blast (detonate): {name} launches an orb of burning ki, then detonates it: the explosion has a {radius} ft radius and deals {explosionDamageCenter} fire and sonic damage at the center, {explosionDamageMid} damage at {radius/2} ft from the center, and 0 damage at {radius} ft. Targets caught in the AoE are knocked to the edge of the blast plus {detonationKnockback} ft per 5 ft the detonation pushed them along its radius. The cost is two actions or a full round action. {criticalhittext} 
    
    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for orb ki blast!");
    else  decrementKiPoints(numKiDice * 2);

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

// "Swollen Ki Orb (up to double ki dice)" displays in the actual html document
function resolveOverchargedKiOrb(attack)  {

    // overcharged ki orb (up to double ki dice): {name} spends {rounds} charging a very large orb of burning ki. If charging takes multiple rounds, your character takes -6 to ac while charging the orb; they can only use evade and step as reactions, and if they take damage they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged blast (causing it to dissipate harmlessly). Once the blast is charged, they use an action to launch and then detonate the {diameter} ft orb of burning ki: the explosion has a {radius} ft radius and deals {explosionDamageCenter} fire and sonic damage at the center, {explosionDamageMid} damage at {radius/2} ft from the center, and 0 damage at {radius} ft. Targets caught in the AoE are knocked to the edge of the blast plus {detonationKnockback} ft per 5 ft the detonation pushed them along its radius. -- expect half of the dice are used for damage and the other half for the expanded radius. {criticalhittext} 

    // not sure how to do number of ki dice? should be double normal limit? may need to add code to getSelectedRangedKiDice

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > 2 * characterState.maximumKiDice)  printCombatLog("You are not able to use that many ki dice on this attack! Your maximum ki dice for an overcharged orb are up to double your normal maximum ki dice.");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for overcharged orb ki blast!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveMeleeOrbKiBlast(attack)  {

    // orb ki blast (melee): {name} uses an action to charge a ball of burning ki and then uses a second action (or completes a full round action) to attack their foe with it in melee, pushing it against them: {attack} to attack for {damage} energy damage. The orb explodes in a cone affecting only this foe, doing {damage2} fire and sonic damage and inflicting {knockback} ft of knockback. The cost is an action to charge the blast and another action to attack with it. A single full round action can also be used. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for melee ki blast!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveDoubleKiBlast(attack)  {

    // double ki blast (rapid shot): {name} rapidly fires two small ki blasts: {attack1} to attack for {damage1} damage and {attack2} to attack for {damage2} energy damage. The cost is a single action or a reaction used for an opportunity attack. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for double ki blast!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveCometBlast(attack)  {

    // comet blast: {name} charges a large, dense ball of burning ki which they launch at their foe with so much speed it resembles a comet with a tail: {attack} to attack for {damage} energy damage. The cost is two consecutive actions or one full round action. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 3)  printCombatLog("Not enough ki points for comet blast!");
    else  decrementKiPoints(numKiDice * 3);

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

function resolveRayKiBlast(attack)  {

    // -- note: ray attacks can be overcharged up to 1.5x maximum ki dice; with special beam cannon, it's up to 2x and also special beam cannon is better at penetrating force fields and DR. Both regular ray attacks and the SBC have better criticals than most other ki blasts.

    // ray ki blast: {name} fires a beam of concentrated energy from their fingertip: {attack} to attack for {damage} energy damage. The cost is a single action. {criticalhittext}
        // overcharged ray attack: {name} spends {rounds} concentrating their ki into their fingertips. If charging takes multiple rounds, your character takes -6 to ac while charging the orb; they can only use evade and step as reactions, and if struck they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged ki blast (causing it to dissipate harmlessly). If charging is successful, {name} fires the beam of energy: {attack} to attack for {damage} energy damage. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 1.5)  printCombatLog("Not enough ki points for ray ki blast!");
    else  decrementKiPoints(numKiDice * 1.5);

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

function resolveSlashingRayKiBlast_twoSquares(attack)  {

    // slashing ray ki blast (two squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in two adjacent squares. The cost is a full round action or one action to charge and a second action to attack. {criticalhittext}

    // slashing ray ki blast (three squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in three adjacent squares. The cost is a full round action or one action to charge and a second action to attack. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for slashing ki blast!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveSlashingRayKiBlast_threeSquares(attack)  {

    // slashing ray ki blast (two squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in two adjacent squares. The cost is a full round action or one action to charge and a second action to attack. {criticalhittext}

    // slashing ray ki blast (three squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in three adjacent squares. The cost is a full round action or one action to charge and a second action to attack. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for slashing ki blast!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveSlashingRayKiBlast_fourSquares(attack)  {

    // slashing ray ki blast (two squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in two adjacent squares. The cost is a full round action or one action to charge and a second action to attack. {criticalhittext}

    // slashing ray ki blast (three squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in three adjacent squares. The cost is a full round action or one action to charge and a second action to attack. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for slashing ki blast!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveOverchargedRayKiblast(attack)  {

    // overcharged ray attack: {name} spends {rounds} concentrating their ki into their fingertips. If charging takes multiple rounds, your character takes -6 to ac while charging the orb; they can only use evade and step as reactions, and if they take damage they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged ki blast (causing it to dissipate harmlessly). If charging is successful, {name} fires the beam of energy: {attack} to attack for {damage} energy damage. {criticalhittext}
     
    
}

function resolveSpecialBeamCannon(attack)  {

    // special beam cannon (special technique filter): {name} brings their middle and index fingers to a point in between their eyes and focuses intently for {rounds} while they concentrate ki into their fingertips. If charging takes multiple rounds, your character takes -6 to ac while charging the orb; they can only use evade and step as reactions, and if they take damage they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged ki blast (causing it to dissipate harmlessly). If charging is successful, {name} fires the hyper-concentrated beam of energy: {attack} to attack for {damage} energy damage. The special beam cannon is doubly effective at penetrating force fields and DR compared to a normal ray attack. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 1.5)  printCombatLog("Not enough ki points for beam cannon!");
    else  decrementKiPoints(numKiDice * 1.5);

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

function resolveBeamAttack(attack)  {

    // beam attack: {name} charges a ball of energy and then launches a beam ki blast from it: {attack} to attack for {damage} energy damage. The beam attack can be sustained over multiple actions or rounds (continuing to do damage each time you spend an action), but you are vulnerable while doing so - you take -6 to ac and can't move, but you may be able to drift a little if flying. The cost is a full round action or one action to charge the beam ki blast and another to launch it. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 3)  printCombatLog("Not enough ki points for beam attack!");
    else  decrementKiPoints(numKiDice * 3);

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

function resolveBeamSustain(attack)  {

    // beam attack (sustain): {name} continues to channel energy into their beam attack, dealing an additional {damage} points of energy damage. The cost is 1 action. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for beam attack (sustain)!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveBeamDetonate(attack)  {

    // beam attack (detonate): Instead of sustaining the beam attack, {name} channels their energy into the front of the beam to detonate it in a cone AoE affecting the current target: the directed detonation deals {damage} points of fire and sonic damage and {knockback} feet of knockback. The cost is a single action. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for beam attack (detonate)!");
    else  decrementKiPoints(numKiDice * 2);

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

function resolveImmediateBeamBlast(attack)  {

    // beam attack (immediate blast): {name} launches a short beam attack from their palm: {attack} to attack for {damage} energy damage. This version of a beam attack is cut off quickly and so cannot be sustained. The cost is one action or a reaction used for an opportunity attack. {criticalhittext} 

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 3)  printCombatLog("Not enough ki points for beam attack (immediate)!");
    else  decrementKiPoints(numKiDice * 3);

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

// need add to html a checkbox for "rooted to the Earth", affects super beam attack and recharging ki
function resolveSuperBeamAttack(attack)  {

    // super beam attack (special technique filter): {name} charges a large, bright ball of energy and then launches a huge radiant beam ki blast from it: {attack} to attack for {damage} energy damage. The beam attack can be sustained over multiple actions or rounds (continuing to do damage each time you spend an action), but you are vulnerable while doing so - you take -6 to ac and can't move, but you may be able to drift a little if flying. The cost is a full round action or one action to charge the beam ki blast and another to launch it. {criticalhittext}

    // *COME BACK LATER* - need to implement the "special conditions" checkbox for "rooted to the Earth" for super beam attack and the qp regeneration rate (another button calculates this) 

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 4)  printCombatLog("Not enough ki points for super beam attack!");
    else  decrementKiPoints(numKiDice * 4);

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

// *****************************************************************************************
// Costs less if rooted to the Earth (1.5 instead of 2.5) - not sure how to implement this?
// *****************************************************************************************
function resolveSuperBeamSustain(attack)  {

    // super beam attack (sustain) (special technique filter): {name} continues to channel energy into their super beam attack, dealing an additional {damage} points of energy damage. The cost is 1 action. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    // *** costs 1.5 if rooted to the Earth
    if (characterState.baseStats.currentQP < numKiDice * 2.5)  printCombatLog("Not enough ki points for super beam attack (sustain)!");
    else  decrementKiPoints(numKiDice * 2.5);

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

// *****************************************************************************************
// Costs less if rooted to the Earth (1.5 instead of 2.5) - not sure how to implement this?
// *****************************************************************************************
function resolveSuperBeamDetonate(attack)  {

    // super beam attack (detonate) (special technique filter): Instead of sustaining the super beam attack, {name} channels their energy into the front of the beam to detonate it in a cone AoE affecting the current target: the directed detonation deals {damage} points of fire and sonic damage and {knockback} feet of knockback. The cost is a single action. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    // *** costs 1.5 if rooted to the Earth
    if (characterState.baseStats.currentQP < numKiDice * 2.5)  printCombatLog("Not enough ki points for beam attack (detonate)!");
    else  decrementKiPoints(numKiDice * 2.5);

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

function resolveDiskKiBlast(attack)  {

    // disk ki blast (special technique filter): {name} shapes their ki into a spinning disk of energy and then launches it at their target: {attack} to attack for {damage} slashing and/or energy damage. The cost is a full round action or one action to shape the disk and a second one to launch it. ___________also code for if it's a critical can lose a limb. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 3)  printCombatLog("Not enough ki points for disk ki blast!");
    else  decrementKiPoints(numKiDice * 3);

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

// These three go under "other". Need to add this all three into the main resolver function.
function resolveSuperKiBlastVolley_oneDice(attack)  {

    // super ki blast volley (special technique filter): {name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with {numkiblasts} ki blasts: {attacknumberlist} to attack and {damagenumberlist} to damage. The cost is a full round action or two consecutive actions.___________this one is slightly tricky because it's number of ki blats and the number of individual dice they have. {criticalhittext}

    // TODO: RESUME HERE (2)

    // how to differentiate between number of ki blasts and number of dice per ki blast?
        // 1 dice per blast, 2 dice per blast, or 3 dice per blast versions?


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

function resolveSuperKiBlastVolley_twoDice(attack)  {

    // super ki blast volley (special technique filter): {name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with {numkiblasts} ki blasts: {attacknumberlist} to attack and {damagenumberlist} to damage. The cost is a full round action or two consecutive actions.___________this one is slightly tricky because it's number of ki blats and the number of individual dice they have. {criticalhittext}

    // TODO: RESUME HERE (2)

    // how to differentiate between number of ki blasts and number of dice per ki blast?
        // 1 dice per blast, 2 dice per blast, or 3 dice per blast versions?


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

function resolveSuperKiBlastVolley_threeDice(attack)  {

    // super ki blast volley (special technique filter): {name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with {numkiblasts} ki blasts: {attacknumberlist} to attack and {damagenumberlist} to damage. The cost is a full round action or two consecutive actions.___________this one is slightly tricky because it's number of ki blats and the number of individual dice they have. {criticalhittext}

    // TODO: RESUME HERE (2)

    // how to differentiate between number of ki blasts and number of dice per ki blast?
        // 1 dice per blast, 2 dice per blast, or 3 dice per blast versions?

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

// RESUME: TO DO Need to add all three to resolver functions
function resolveRadiantKiBlast_Orb(attack)  {

    // is actually radiant ki blast (orb)

    // radiant ki blast (orb) (special technique filter): {name} charges an orb of radiant holy energy and hurls it at their target: {attack} to attack for {damage} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 3)  printCombatLog("Not enough ki points for radiant ki blast (orb)!");
    else  decrementKiPoints(numKiDice * 3);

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

function resolveRadiantKiBlast_Ray(attack)  {

    // is actually radiant ki blast (ray)

    // radiant ki blast (ray) (special technique filter): {name} charges a ray of radiant holy energy and fires it at their target: {attack} to attack for {damage} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2.5)  printCombatLog("Not enough ki points for radiant ki blast (ray)!");
    else  decrementKiPoints(numKiDice * 2.5);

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

function resolveRadiantKiBlast_Beam(attack)  {

    // is actually radiant ki blast (beam)

    // radiant ki blast (beam) (special technique filter): {name} charges a ball of radiant holy energy and uses it to fire a beam of radiant energy at their target: {attack} to attack for {damage} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 4)  printCombatLog("Not enough ki points for radiant ki blast (beam)!");
    else  decrementKiPoints(numKiDice * 4);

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

function resolveRadiantKiBlast_SustainBeam(attack)  {

    // is actually radiant ki blast (beam: sustain). 

    // radiant ki blast (beam: sustain) (special technique filter): {name} sustains the beam of radiant holy energy they are trying to damage their target with: {attack} to attack for {damage} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 3)  printCombatLog("Not enough ki points for radiant ki blast (beam: sustain)!");
    else  decrementKiPoints(numKiDice * 3);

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

function resolveDeathBall(attack)  {

    // death ball (special technique filter): {name} charges an orb of black crackling necrotic energy and launches it at their target: {attack} to attack for {damage} points of necrotic damage. This attack can be dodged or deflected but not blocked with the ki force field (unless the target has Divine Magic proficiency).If hit by it, the target must make a DC 15 constitution or wisdom saving throw or become demoralized and take a -4 penalty to their proficiency bonus (which can become negative) and ac for {demoralizedduration} rounds. You must wait {cooldownrounds} rounds before using this attack again. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 4)  printCombatLog("Not enough ki points for death ball!");
    else  decrementKiPoints(numKiDice * 4);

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

function resolveSolarFlare(attack)  {

    // solar flare (special technique filter): {name} generates a flash of bright light that can temporarily blind all opponents within a {coneaoe} ft cone AoE unless they hide their eyes or have special optical protection. Roll insight against deception when using this (+6 to deception if the opponent has never seen this technique before). If the foe loses the opposed roll, they are blinded for 1d4 + {wis} rounds (-6 ac and proficiency bonus, can't see). If a target has psychic perception, this only applies a penalty of -3 to proficiency bonus and ac for 1d4 + {wis} rounds. If you have used this against your foe before, they gain a +6 bonus to their insight check. Only useable {1 + wis} times per day. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 2)  printCombatLog("Not enough ki points for solar flare!");
    else  decrementKiPoints(numKiDice * 2);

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

// TO DO: RESUME HERE
// tri-beam cannon
function resolveTriBeamCannon(attack)  {

    // tri beam cannon (special technique filter): {name} __________________________(fill in both this and the data.js entry). {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("That's more ki dice than you are able to use on one attack!");
    
    if (characterState.baseStats.currentQP < numKiDice * 5)  printCombatLog("Not enough ki points for tri beam cannon!");
    else  decrementKiPoints(numKiDice * 5); // TO DO: Resume here. These numbers and probably the logic is wrong, come back and fix it later.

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

function rollD20() {
    const conditions = characterState.specialConditions;

    const firstRoll = rollDice(1, 20);

    if (conditions.advantage === conditions.disadvantage) {
        return firstRoll;
    }

    const secondRoll = rollDice(1, 20);

    if (conditions.advantage) {
        return Math.max(firstRoll, secondRoll);
    }

    return Math.min(firstRoll, secondRoll);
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
        rollD20() +
            characterState.calculatedStats
                .kiAttackBonus;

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

document.getElementById("chargeKiButton")
    .addEventListener("click", handleRegenerateKi);

function handleRegenerateKi() {

    const selectedAction =
        document.getElementById("kiRegenerationActions").value;

    const maximumQP =
        characterState.calculatedStats.maximumQP;

    const currentQP =
        characterState.baseStats.currentQP;

    let regenerationRate = 0;

    // Determine base regeneration rate.

    switch (selectedAction) {
        case "1":
            regenerationRate = 0.15;
            break;

        case "2":
            regenerationRate = 0.30;
            break;

        case "3":
            regenerationRate = 0.45;
            break;

        case "fullRound":
            regenerationRate = 0.75;
            break;

        default:
            return;
    }

    // Earth magic regeneration bonus.

    if (
        characterState.specialConditions.rootedToEarth &&
        characterState.selectedAbilities.techniqueEarthMagic
    ) {
        // TO DO: Apply Earth magic regeneration bonus.
    }

    // Additional regeneration bonuses can go here.


    // Calculate QP regenerated.

    const regeneratedQP =
        Math.floor(maximumQP * regenerationRate);

    // Prevent regeneration beyond maximum QP.

    const newQP =
        Math.min(maximumQP, currentQP + regeneratedQP);

    const actualRegeneratedQP =
        newQP - currentQP;

    // Update character state.

    characterState.baseStats.currentQP = newQP;

    // Output combat log text.

    printCombatLog(
        `Regenerated ${actualRegeneratedQP} Ki Points.`
    );

    calculateAllStats();
    renderAllStats();
}

document.getElementById("defendButton")
    .addEventListener("click", handleDefend);

function getDamageAbsorptionRate(damageType) {

    const abilities = characterState.selectedAbilities;

    let absorptionRate = 1;

    switch (damageType) {

        case "bludgeoning":
            // TODO: Apply relevant abilities.
            break;

        case "piercing":
            // TODO: Apply relevant abilities.
            break;

        case "slashing":
            // TODO: Apply relevant abilities.
            break;

        case "fire":
            if (abilities.techniqueFireMagic) {
                // TODO: Modify absorptionRate.
            }
            break;

        case "laser":
            // TODO: Apply relevant elemental proficiency.
            break;

        case "energy":
            // TODO: Apply relevant abilities.
            break;

        case "cold":
            // TODO: Apply relevant abilities.
            break;

        case "electricity":
            // TODO: Apply relevant abilities.
            break;
    }

    return absorptionRate;
}

function handleDefend() {

    // TO DO: Resume here. For combat log text, remember to first apply DR and point out how much (if any) it took from the attack

    const incomingDamage = Number(
        document.getElementById("incomingDamage").value
    );

    const damageType =
        document.getElementById("incomingDamageType").value;

    const currentQP =
        characterState.baseStats.currentQP;

    // Validate input.

    if (
        !Number.isInteger(incomingDamage) ||
        incomingDamage <= 0
    ) {
        return;
    }

    // Determine damage absorption rate.

    const absorptionRate =
        getDamageAbsorptionRate(damageType);

    if (
        !Number.isFinite(absorptionRate) ||
        absorptionRate <= 0
    ) {
        return;
    }

    // Calculate QP required to absorb all damage.

    const requiredQP =
        Math.ceil(incomingDamage / absorptionRate);

    // Determine how much QP can actually be spent.

    const spentQP =
        Math.min(requiredQP, currentQP);

    // Calculate damage absorbed.

    const absorbedDamage = Math.min(
        incomingDamage,
        Math.floor(spentQP * absorptionRate)
    );

    const remainingDamage =
        incomingDamage - absorbedDamage;

    // Deduct Ki Points.

    decrementKiPoints(spentQP);

    // Generate combat log text.

    const characterName =
        characterState.baseStats.name;

    let logText =
        `${characterName} absorbs ${absorbedDamage} ` +
        `points of ${damageType} damage with ki, ` +
        `expending ${spentQP} QP.`;

    if (remainingDamage > 0) {
        logText +=
            ` ${remainingDamage} points of damage remain.`;
    }

    printCombatLog(logText);

    calculateAllStats();
    renderAllStats();
}

function setupSpecialConditionListeners() {
    const conditions = Object.keys(
        characterState.specialConditions
    );

    conditions.forEach(function (condition) {
        const checkbox = document.getElementById(condition);

        if (!checkbox) return;

        checkbox.addEventListener("change", function () {
            const specialConditions =
                characterState.specialConditions;

            // Prevent activation of unavailable conditions.
            if (!isSpecialConditionAvailable(condition)) {
                checkbox.checked = false;
                specialConditions[condition] = false;
                return;
            }

            specialConditions[condition] = checkbox.checked;

            // Enforce mutually exclusive homing conditions.
            if (checkbox.checked) {
                if (condition === "homingKiBlast") {
                    specialConditions.improvedHomingAttack = false;
                }

                if (condition === "improvedHomingAttack") {
                    specialConditions.homingKiBlast = false;
                }
            }

            calculateAllStats();
            renderAllStats();
        });
    });
}

function renderSpecialConditions() {
    const conditions = characterState.specialConditions;

    for (const condition of Object.keys(conditions)) {
        const checkbox = document.getElementById(condition);

        if (!checkbox) continue;

        checkbox.checked = conditions[condition];
        checkbox.disabled =
            !isSpecialConditionAvailable(condition);
    }
}

function validateSpecialConditions() {
    const conditions = characterState.specialConditions;

    for (const condition of Object.keys(conditions)) {
        if (!isSpecialConditionAvailable(condition)) {
            conditions[condition] = false;
        }
    }
}

function isSpecialConditionAvailable(condition) {
    const abilities = characterState.selectedAbilities;

    switch (condition) {
        case "extraEffort":
            return abilities.featExtraEffort;

        case "homingKiBlast":
            return abilities.homingKiBlast;

        case "improvedHomingAttack":
            return abilities.improvedHomingAttack ||
                characterState.characterClass === "ArcaneMystic";

        default:
            return true;
    }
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

// TO DO: Resume here, duplicate function?
function renderSkills() {
    const skillList = document.getElementById("skillList");

    if (!skillList || !Array.isArray(window.skills)) {
        console.error("Could not load the skill list.");
        return;
    }

    skillList.querySelectorAll(".skill-entry")
    .forEach(function (entry) {
        entry.remove();
    });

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

document.getElementById("addItemButton")
    .addEventListener("click", handleAddItem);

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
    const index = characterState.inventory.findIndex(
        entry => entry.itemId === itemId
    );

    if (index === -1) return;

    const entry = characterState.inventory[index];

    entry.quantity -= 1;

    if (entry.quantity <= 0) {

        // Remove the inventory entry
        characterState.inventory.splice(index, 1);

        // Clear any equipment slots containing this item
        for (const slot of Object.keys(characterState.equipmentSlots)) {
            if (characterState.equipmentSlots[slot] === itemId) {
                characterState.equipmentSlots[slot] = null;
            }
        }
    }

    calculateEquipmentBonuses();
    calculateAllStats();
    renderAllStats();
}

// example code: equipmentSlots.mainHand = "steelSword"

function getItemById(itemId) {
    return items.find(
        item => item.id === itemId
    );
}

function equipItem(itemId) {
    const item = getItemById(itemId);

    if (!item) return;

    const slot = item.equipmentSlot;

    // Verify that the equipment slot exists
    if (!Object.hasOwn(characterState.equipmentSlots, slot)) {
        console.warn("Invalid equipment slot:", slot);
        return;
    }

    // Verify that the character possesses the item
    const inventoryEntry = characterState.inventory.find(
        entry => entry.itemId === itemId
    );

    if (!inventoryEntry || inventoryEntry.quantity < 1) {
        return;
    }

    characterState.equipmentSlots[slot] = itemId;

    calculateEquipmentBonuses();
    calculateAllStats();
    renderAllStats();
}

function unequipItem(slot) {
    if (!Object.hasOwn(characterState.equipmentSlots, slot)) {
        return;
    }

    characterState.equipmentSlots[slot] = null;

    calculateEquipmentBonuses();
    calculateAllStats();
    renderAllStats();
}

function calculateEquipmentBonuses() {
    characterState.bonusesEquipment = {
        armorClass: 0,
        damageResistance: 0,
        maxDex: null,
        bonusSpeed: 0,

        strength: 0,
        dexterity: 0,
        constitution: 0,
        intelligence: 0,
        wisdom: 0,
        charisma: 0
    };

    const bonuses = characterState.bonusesEquipment;

    for (const itemId of Object.values(
        characterState.equipmentSlots
    )) {
        if (!itemId) continue;

        const item = getItemById(itemId);

        if (!item?.bonuses) continue;

        for (const stat of Object.keys(bonuses)) {
            if (stat === "maxDex") continue;

            bonuses[stat] += item.bonuses[stat] ?? 0;
        }

        // Apply Dexterity restrictions separately.
        const maxDex = item.bonuses.maxDex;

        if (maxDex != null) {
            bonuses.maxDex = bonuses.maxDex === null
                ? maxDex
                : Math.min(bonuses.maxDex, maxDex);
        }
    }
}

function renderInventory() {
    const tableBody =
        document.getElementById("inventoryTableBody");

    tableBody.innerHTML = "";

    for (const entry of characterState.inventory) {

        const item = getItemById(entry.itemId);

        if (!item) continue;

        const row = document.createElement("tr");

        // Item name
        const nameCell = document.createElement("td");
        nameCell.textContent = item.name;
        row.appendChild(nameCell);

        // Item category
        const categoryCell = document.createElement("td");
        categoryCell.textContent = item.category;
        row.appendChild(categoryCell);

        // Quantity
        const quantityCell = document.createElement("td");
        quantityCell.textContent = entry.quantity;
        row.appendChild(quantityCell);

        // Action buttons
        const actionsCell = document.createElement("td");

        if (item.equipmentSlot) {
            const equipButton =
                document.createElement("button");

            equipButton.type = "button";
            equipButton.textContent = "Equip";

            equipButton.addEventListener("click", () => {
                equipItem(entry.itemId);
            });

            actionsCell.appendChild(equipButton);
        }

        const removeButton =
            document.createElement("button");

        removeButton.type = "button";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {
            removeItemFromInventory(entry.itemId);
        });

        actionsCell.appendChild(removeButton);

        row.appendChild(actionsCell);
        tableBody.appendChild(row);
    }
}

function renderEquipment() {

    const slotElements = {
        body: "equippedBody",
        armor: "equippedArmor",
        mainHand: "equippedMainHand",
        offHand: "equippedOffHand",
        belt: "equippedBelt",
        "implant type 1": "equippedImplant"
    };

    for (const [slot, elementId] of
        Object.entries(slotElements)) {

        const element =
            document.getElementById(elementId);

        if (!element) continue;

        const itemId =
            characterState.equipmentSlots[slot];

        const item = getItemById(itemId);

        element.textContent = item?.name ?? "Empty";
    }
}

//#endregion

// ======================================================
// 15. SAVE / LOAD
// ======================================================


// function that sets class features in characterState from class and level
