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
        damageResistance: 0, // level and adjusted level (transformation active) and buffs/debuffs and equipment
        maxStepDistance: 0,
        stepCostPer5ft: 0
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
        superBeamAttack: false,
        instantTransmission: false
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

    stats.battlePower =  getBattlePower();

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

function getPowerLevelProgression() {
    const adjustedLevel = characterState.calculatedStats.adjustedLevel;
    let progression = null;

    for (const entry of window.powerLevelProgression) {
        if (adjustedLevel < entry.adjustedLevel) {
            break;
        }

        progression = entry;
    }

    return progression;
}

function getPowerLevel() {
    return getPowerLevelProgression()?.powerLevel ?? 0;
}

function getBattlePower() {
    return getPowerLevelProgression()?.battlePower ?? 0;
}

function calculateDicePools() {
    const level =
        characterState.calculatedStats.level;

    characterState.calculatedStats.maxKiDice = getMaxKiDiceFromLevel(level) 
        + (characterState.transformationBonuses.bonusKiDice || 0);

    characterState.calculatedStats.maxElementalDice = getMaxElementalDiceFromLevel() 
        + (characterState.transformationBonuses.bonusElementalDice || 0);
}

function getMaxKiDiceFromLevel(level)  {

    return (Math.floor(level / 2));

}

// TODO: Resume here
function getMaxElementalDiceFromLevel()  {
    // uses data.js progression, different based on class
    const maxDice = getBaseMaxElementalDice();

    return maxDice;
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
        getBaseAbilityModifier("wisdom");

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

    const baseFlightSpeed = getFlightSpeedFromLevel();

    const transformationBonus =
        calculateTransformationSpeedBonus(
            baseFlightSpeed,
            getActiveTransformation()
        );

    characterState.calculatedStats.flightSpeed =
        baseFlightSpeed +
        transformationBonus;
}

function getFlightSpeedFromLevel() {
    const level = characterState.calculatedStats.level;
    let flightSpeed = 0;

    for (const entry of window.flightSpeedScaling) {
        if (level < entry.minimumLevel) {
            break;
        }

        flightSpeed = entry.flightSpeed;
    }

    return flightSpeed;
}

function calculateLiftingStrengthMultiplier() {
    const level = characterState.calculatedStats.level;
    let strengthMultiplier = 1;

    for (const entry of window.liftingStrengthMultiplierScaling) {
        if (level < entry.level) {
            break;
        }

        strengthMultiplier = entry.strengthMultiplier;
    }

    // Apply transformation multiplier.
    strengthMultiplier *=
        characterState.transformationBonuses.bonusLiftingStrengthMultiplier ?? 1;

    // Store final calculated value.
    characterState.calculatedStats.liftingStrengthMultiplier =
        strengthMultiplier;
}


function calculateDamageResistance() {
    characterState.calculatedStats.damageResistance =
        characterState.calculatedStats.adjustedLevel;
}

function decrementKiPoints(value)  {
    characterState.baseStats.currentQP -= value;
}

function incrementKiPoints(value) {
    characterState.baseStats.currentQP = Math.min(
        characterState.baseStats.currentQP + value,
        characterState.calculatedStats.maxQP
    );
}

function decrementHitPoints(value) {
    characterState.baseStats.currentHP -= value;
}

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

function setupSpecialConditionListeners() {
    for (const condition of Object.keys(characterState.specialConditions)) {
        const checkbox = document.getElementById(condition);

        if (!checkbox) {
            console.warn(`Missing special condition checkbox: ${condition}`);
            continue;
        }

        checkbox.addEventListener("change", function () {
            // Update the character state.
            characterState.specialConditions[condition] =
                checkbox.checked;

            // Homing attack options are mutually exclusive.
            if (checkbox.checked) {
                if (condition === "homingKiBlast") {
                    characterState.specialConditions.improvedHomingAttack =
                        false;
                } else if (condition === "improvedHomingAttack") {
                    characterState.specialConditions.homingKiBlast =
                        false;
                }
            }

            calculateAllStats();
            renderAllStats();
        });
    }
}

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

// Only for calculated attributes, not base ones!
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

function getBaseAbilityModifier(attribute) {
    const score = characterState.baseStats[attribute] ?? 10;

    return Math.floor((score - 10) / 2);
}

function calculateInitiative() {
    characterState.calculatedStats.initiative =
        getAbilityModifier("dexterity") +
        getBaseAbilityModifier("wisdom");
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
    if (!transformation) {
        return 0;
    }

    const flatBonus =
        Number(transformation.bonusSpeed) || 0;

    const percentageBonus =
        preTransformationSpeed *
        ((Number(transformation.bonusSpeedPercentage) || 0) / 100);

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

    bonuses.bonusStepDistance =
        transformation.bonusStepDistance ?? 0;    

    // Actions and reactions
    bonuses.extraActions =
        transformation.bonusActionsPerRound ?? 0;

    bonuses.extraReactions =
        transformation.bonusReactionsPerRound ?? 0;

    // Special abilities and penalties
    bonuses.bonusKiRegenPerAction =
        transformation.bonusKiRegenPerAction ?? 0;

    bonuses.bonusKiRegenPerRound =
        transformation.bonusKiRegenPerRound ?? 0;
 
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

        bonusKiRegenPerAction: 0,
        bonusKiRegenPerRound: 0,

        bonusStepDistance: 0,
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
        case "flames":
            resolveFlamesLine(attack);
            break;

        case "flamesCone":
            resolveFlamesCone(attack);
            break;

        case "fireball":
            resolveFireball(attack);
            break;

        case "plasmaBall":
            resolvePlasmaBall(attack);
            break;    

        case "lightningBolt":
            resolveLightningBolt(attack);
            break;

        case "lightningStormAvatar":
            resolveStormAvatarLightning(attack);
            break;

        case "shockCone":
            resolveShock(attack);
            break;

        case "stunTouchAttack":
            resolveElementalStun(attack);
            break;

        case "quake":
            resolveQuake(attack);
            break;

        case "pothole":
            resolvePothole(attack);
            break;

        case "sinkholeDirtCone":
            resolveSinkhole(attack);
            break;
        
        case "sinkholeSandCone":
            resolveSinkholeSand(attack);
            break;

        case "iceSpear":
            resolveIceSpear(attack);
            break;

        case "iceShardsCone":
            resolveIceShards(attack);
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

        case "freezingWindCone":
            resolveFreezingWind(attack);
            break;

        case "poisonKinesis":
            resolvePoisonKinesis(attack);
            break;    

        default:
            console.error(
                `Unknown elemental attack resolver: ${attack.resolver}`
            );
    }
}

function getSelectedElementalDice()  {
     return Number(
        document.getElementById("rangedElementalDice").value
    );
}

function rollElementalDamage(attack, numElemDice, dieSides)  {

        // TO DO: Resume here, *COME BACK LATER* have to check to make sure calculated combat PB actually has all the bonuses added to it

        let attackModifier = characterState.calculatedStats.combatProficiencyBonus + getAbilityModifier("dexterity");

        if (characterState.characterClass !== "Sage")  {
            attackModifier -= Math.floor(characterState.calculatedStats.combatProficiencyBonus / 2);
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
        const actualWisMod = getAbilityModifier("wisdom");

        const actualChaMod = getAbilityModifier("charisma");    

        const damageRoll = rollDice(
            numElemDice,
            dieSides,
            actualWisMod + actualChaMod
        );

        let damageMultiplier = 1;

        switch (characterState.characterClass) {
            case "ZFighter":
                damageMultiplier = 1;
                break;

            case "ArcaneMystic":
                damageMultiplier = 1.5;
                break;

            case "Sage":
                damageMultiplier = 2;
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
            criticalDamage: damageRoll.total * (attack.criticalMultiplier - 1),
            lineRange: getElementalAttackRanges().lineRange,
            coneAOE: getElementalAttackRanges().coneAOE,
            radiusAOE: getElementalAttackRanges().radiusAOE
        };

}

function getElementalProgression() {
    const level = characterState.calculatedStats.level;

    let progression = null;

    for (const entry of window.elementalProgression) {
        if (level < entry.minimumLevel) {
            break;
        }

        progression = entry;
    }

    return progression;
}

function getBaseMaxElementalDice() {
    const progression = getElementalProgression();

    return progression?.maxDice ?? 0;
}

function getElementalAttackRanges() {
    const progression = getElementalProgression();

    if (!progression) {
        return {
            lineRange: 0,
            coneAOE: 0,
            radiusAOE: 0
        };
    }

    const isSage = characterState.characterClass === "Sage";

    return {
        lineRange: progression.lineRange * (isSage ? 2 : 1),
        coneAOE: progression.coneAOE * (isSage ? 1.5 : 1),
        radiusAOE: progression.radiusAOE * (isSage ? 1.5 : 1)
    };
}



// Sages and Healers use their full proficiency bonus instead of half for Z Fighters, and they have a bigger aoe
    // Should make sure this is in data.js
// Flames (Line), requires only fire element
function resolveFlamesLine(attack) {

    // Flames: {name} channels their power into magical fire to attack their foe with: {attack} to attack for {damage} fire damage. The cost is a single action or a reaction used for an opportunity attack. {criticalhittext}

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    //const maxDice = getBaseMaxElementalDice();

    const kiCost = numElemDice * 2;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 8
    );

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll,
                damage: result.damageRoll.total,
                criticalhittext: criticalHit
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// TO DO: Finish Elemental Resolvers!

// Flames (Cone), requires only fire element
function resolveFlamesCone(attack) {

    // Flames (Cone)": "{name} channels their power into magical fire to burn all targets within a {coneaoe} cone area of effect: DC {reflexdc} Dexterity Saving Throw or a reaction with enhanced movement to avoid or else they take {damage} points of fire damage. The cost is a single action.",

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 5;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 8
    );

    const baseChaMod = getBaseAbilityModifier("charisma");

    const reflex = 10 + numElemDice + baseChaMod;   // Should probably use base charisma, otherwise the DC becomes ridiculously high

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
                attack: result.attackRoll,
                damage: result.damageRoll.total,
                coneaoe: getElementalAttackRanges().coneAOE,
                reflexdc: reflex,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Fireball, requires fire element and evocation proficiency
function resolveFireball(attack) {

    // Fireball: {name} forms an energized ball of Elemental Fire and launches it at their foe; the resulting fiery explosion does {damageCenter} points of fire and sonic damage at its center and has an area of effect radius of {aoeRadius} squares from the center square. It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. This spell benefits from the Sage's 2x elemental damage bonus, and their fireballs have a larger blast radius; Arcane Mystics get 1.5x damage and a slightly larger blast radius, and Z Fighters do regular damage with a default blast radius.

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 4; // Fireballs rely on elemental and evocation magic and are less efficient than ki blasts

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 8
    );

    let radiusMultiplier = 1;

    switch (characterState.characterClass) {
        case "ZFighter":
            radiusMultiplier = 1;
            break;

        case "ArcaneMystic":
            radiusMultiplier = 1.5;
            break;

        case "Sage":
            radiusMultiplier = 2;
            break;
    }

    let radiusDetonation = numElemDice * 5 * radiusMultiplier;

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
                attack: result.attackRoll,
                damageCenter: result.damage.total,
                aoeRadius: radiusDetonation
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Plasma Ball, requires fire and air elements
function resolvePlasmaBall(attack) {

    // Plasma Ball: {name} compresses and heats air into a ball of plasma, then launches it at at their target: {attack} to attack for {damage} damage. The damage type can count as either fire or energy. The cost of this attack is either a full round action or one action to charge the plasma ball plus a second action to launch it. {criticalhittext}

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    //const maxDice = getBaseMaxElementalDice();

    const kiCost = numElemDice * 3;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 12
    );

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll,
                damage: result.damageRoll.total,
                criticalhittext: criticalHit
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Lightning Bolt
function resolveLightningBolt(attack) {

    // lightning bolt: {name} fires a bolt of lightning at their target: {attack} to attack for {damage} points of shock damage. The target must make a DC {shockstundc} Constitution Saving Throw or else be stunned for 1 round ({stunduration} rounds for non-supers). Shock does double damage to mechs or robots that lack a built in defense against it; a small amount of shock damage can disable un-shielded electronics. The cost of this attack is a single action. {criticalhittext}

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    //const maxDice = getBaseMaxElementalDice();

    const kiCost = numElemDice * 3.5;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 8
    );

    const baseWisMod = getBaseAbilityModifier("wisdom");

    const constitution = 10 + numElemDice + baseWisMod;

    const stunDuration_nonSupers = rollDice(1, 4, 1);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";
    }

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
                attack: result.attackRoll,
                damage: result.damageRoll.total,
                shockstundc: constitution,
                stunduration: stunDuration_nonSupers,
                criticalhittext: criticalHit
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Storm Avatar Lightning
function resolveStormAvatarLightning(attack) {

    // lightning bolt (storm avatar): {name} fires a bolt of lighting at their target: {attack} to attack for {damage} points of shock damage. The lightning branches out and hits up to {threeplusint} additional targets of your choosing, provided they are within {linerangeHalved} ft of the original target. You can roll attack separately for each additional target if you choose, but the additional lightning bolts don't cost more ki points. Targets must make a DC {shockstundc} Constitution Saving Throw or else be stunned for {stunduration} rounds (1 round for supers). Shock does double damage to mechs or robots that lack a built in defense against it; a small amount of shock damage can disable un-shielded electronics. The cost of this attack is a single action. {criticalhittext}

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    //const maxDice = getBaseMaxElementalDice();

    const kiCost = numElemDice * 4.5;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 8
    );

    const baseWisMod = getBaseAbilityModifier("wisdom");

    const constitution = 10 + numElemDice + baseWisMod;

    const stunDuration_nonSupers = rollDice(1, 4, 1);

    let criticalHit = "";

    const chainMultiplier = 3 + getAbilityModifier("intelligence");

    const branchDistance = characterState.characterClass === "Sage" ? 80 : 40;

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit (affecting the initial target only) if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";
    }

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
                attack: result.attackRoll,
                damage: result.damageRoll.total,
                threeplusint: chainMultiplier,
                linerangeHalved: branchDistance,
                shockstundc: constitution,
                stunduration: stunDuration_nonSupers,
                criticalhittext: criticalHit
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Shock (Cone)
function resolveShock(attack) {

    // Shock (cone): {name} lashes out at foes in a {coneaoe} cone area of effect with crackling tendrils of electricity: targets take {damage} points of shock damage and are stunned for {stunduration} rounds if they fail a DC {stundc} Constitution Saving Throw. Supers only risk being stunned for one round and have the option to use a reaction to evade the shock with step or enhanced movement plus a Dexterity Saving Throw. The cost of this attack is a single action."

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 6;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 8
    );

    const baseWisMod = getBaseAbilityModifier("wisdom");

    const constitution = 10 + numElemDice + baseWisMod;   

    const stunDuration_nonSupers = rollDice(1, 4, 1);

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
                attack: result.attackRoll,
                damage: result.damageRoll.total,
                coneaoe: getElementalAttackRanges().coneAOE,
                stundc: constitution,
                stunduration: stunDuration_nonSupers
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Elemental Stun (Touch Attack)
function resolveElementalStun(attack) {

    // stun (melee touch attack): {name} attacks their foe with an electric discharge that branches and arcs from their fingers: a target is affected if their touch AC is equal to or lower than {attack}. The target must make a DC {shockstundc} Constitution Saving Throw or else be stunned for {roundsstunned} rounds; the stun duration is only one round for supers. You can *optionally* choose to do {damage} points of electricity damage with this attack, but you are free to inflict only the stun effect if you don't want to do damage. The cost of this attack is a single action.


    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 1.5;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 4
    );

    const baseWisMod = getBaseAbilityModifier("wisdom");

    const constitution = 10 + numElemDice + baseWisMod;   

    const stunDuration_nonSupers = rollDice(1, 4, 1);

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
                attack: result.attackRoll,
                damage: result.damageRoll.total,
                stundc: constitution,
                roundsstunned: stunDuration_nonSupers
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
}

// Quake
function resolveQuake(attack) {

    // quake (radius): {name} channels power into the Earth and causes it to quake violently in a {radius} ft radius around them. Buildings and structures take {structuraldamage} points of damage - the Game Master must decide what this means. Generally a structure can keep doing what it was built to do as long as it still has HP (for instance, a bridge doesn't collapse until it has 0 hp), while a building that has taken damage might lose some utilities but still stay upright and remain inhabitable as long as it still has hp. Mechs caught in the area of effect are at risk of falling over if their pilot doesn't make a DC {mechpilotdc} piloting check. The cost of this power is two consecutive actions or a full round action.

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 8;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 20
    );

    // mech pilot dc to not fall over

    const pilotDC = 10 + numElemDice + getBaseAbilityModifier("wisdom");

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
                radius: getElementalAttackRanges().radiusAOE,
                structuraldamage: result.damageRoll.total,
                mechpilotdc: pilotDC
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Pothole
function resolvePothole(attack) {

    // pothole (line): {name} channels their power into the ground. They shape Earth with their will to form a {potholedepth} foot deep hole in the Earth (range limit is within {rangelimit} ft of their hand). The pilot of a targeted mech must make a DC {mechpilotdc} piloting check to avoid falling over; the pilot of a four-wheeled vehicle (but not a tank) must make a DC {vehiclepilotdc} piloting check to avoid getting stuck. The cost of this power is two consecutive actions or a full round action.

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 3.5;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // depth of pothole

    const potholeDepth = numElemDice * 1.5;

    // mech pilot dc to not fall over

    const pilotDC = 10 + numElemDice + getBaseAbilityModifier("wisdom");

    // vehicle pilot dc to not get stuck in pothole

    const vehicleDC = 10 + numElemDice + getBaseAbilityModifier("wisdom");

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
                potholedepth: potholeDepth,
                rangelimit: getElementalAttackRanges().lineRange,
                mechpilotdc: pilotDC,
                vehiclepilotdc: vehicleDC
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Sinkhole (Dirt Cone)
function resolveSinkhole(attack) {

    // sinkhole (dirt, cone): {name} channels their power into the Earth and creates a {sinkholedepth} foot deep sinkhole within a {coneaoe} ft area of effect in front of them. Vehicles, mechs, and units are stuck but can still take actions if the depth is greater than their height; otherwise they can free themselves with a full round action but are at -6 dexterity until they do so. Buried vehicles and mechs are trapped unless they have jump jets or powered flight, in which case they can make a DC {pilotingdc} piloting check to escape. Fully buried units can try to climb their way out with a DC {climbdc} athletics check; units with powered flight are not affected, while those with jump jets can escape by making the piloting check. The cost of this power is two consecutive actions or a full round action.

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 6;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // mech pilot dc to not fall over

    const pilotDC = 10 + numElemDice + getBaseAbilityModifier("wisdom");

    // depth of sinkhole

    const sinkholeDepth = numElemDice * 1.5;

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
                sinkholedepth: sinkholeDepth,
                coneaoe: getElementalAttackRanges().coneAOE,
                pilotingdc: pilotDC,
                climbdc: climbDC
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Sinkhole (Sand Cone)
function resolveSinkholeSand(attack) {

    // sinkhole (sand, cone): {name} manipulates the surrounding sand with their power, opening up a {sinkholedepth} foot hole within a {coneaoe} foot cone in front of them. Vehicles, mechs, and units are buried underneath sand if the depth is greater than their height; otherwise if at least buried up to their waist they still are paralyzed (-6 dexterity, can't move but may still be able to use their hands) until someone digs them out. Buried vehicles and mechs are trapped unless they have jump jets or powered flight, in which case they can make a DC {pilotingdc} piloting check to escape. Fully submerged units will suffocate in 1d4-1 minutes if they can't escape; units with powered flight are not affected, while those with jump jets can escape by making the piloting check. The cost of this power is two consecutive actions or a full round action.

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 5;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // piloting dc to escape (requires jump jets or powered flight)

    const pilotDC = 10 + numElemDice + getBaseAbilityModifier("wisdom");

    // depth of sinkhole

    const sinkholeDepth = numElemDice * 1.5;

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
                sinkholedepth: sinkholeDepth,
                coneaoe: getElementalAttackRanges().coneAOE,
                pilotingdc: pilotDC
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Ice Spear
function resolveIceSpear(attack) {

    // ice spear (line): {name} concentrates water vapor into a magically hardened, impossibly cold spear of ice: {attack} to attack for {damagepiercing} points of piercing damage and {damagecold} points of cold damage. If it does damage, this attack has a secondary effect of -{secondaryicespear} to dexterity for {onedfour} rounds. The cost of this attack is a single action. {criticalhittext}
    
    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 3;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 8
    );

    const debuffDuration = rollDice(1, 4, 0);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";
    }

    // secondary effects
    const secondaryFrigid = 1 + Math.floor(numElemDice / 3)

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
                attack: result.attackRoll,
                damagepiercing: Math.floor(result.damageRoll.total / 2),
                damagecold: Math.ceil(result.damageRoll.total / 2),
                secondaryicespear: secondaryFrigid,
                onedfour: debuffDuration,
                criticalhittext: criticalHit
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
}

// Ice Shards (Cone)
function resolveIceShards(attack) {

    // ice shards (cone): {name} fires hardened shards of ice in a {coneaoe} ft cone area of effect: DC {reflexdc} Dexterity Saving Throw or a reaction with enhanced movement to avoid or else they take {damagepiercing} points of piercing damage and {damagecold} points of cold damage. Targets hit with this attack must make a Constitution Saving Throw or else take -2 combat proficiency bonus, -2 dodge ac, and -20% movement speed for {iceduration} rounds. The cost is one full round action or two consecutive actions.

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 4;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 4
    );

    const debuffDuration = rollDice(1, 4, getBaseAbilityModifier("wisdom"));

    // reflex dc
    const reflex = 10 + numElemDice + getBaseAbilityModifier("wisdom"); 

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
                coneaoe: getElementalAttackRanges().coneAOE,
                reflexdc: reflex,
                damagepiercing: Math.floor(result.damageRoll.total / 2),
                damagecold: Math.ceil(result.damageRoll.total / 2),
                iceduration: debuffDuration
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Acid Splash
function resolveAcidSplash(attack) {

    // acid splash (line, Earth and Water): {name} transmutes Earth and Water into bubbling Elemental Acid and attacks their foe with it: {attack} to attack for {damage} acid damage. Mundane clothing or armor may take half damage (they use the character's Dexterity ST). The target must make a DC {acidDC} Dexterity saving throw or use their power to neutralize the acid to avoid the blinding effect, which can only be removed with healing or a cure poison effect. Blinded supers have psychic perception so they only take a -2 penalty to their proficiency bonus and dodge ac bonus instead of the normal penalties - they can sense energy but can't actually see to read or make out details like color or texture. The cost of this attack is either a full round action or one action to create the Elemental Acid plus a second action to attack with it. {criticalhittext}
        // critical hit is probably automatically blind them if they don't have eye coverage

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    //const maxDice = getBaseMaxElementalDice();

    const kiCost = numElemDice * 4;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 6
    );

    const reflex = 10 + numElemDice + getBaseAbilityModifier("wisdom");

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. On a critical hit, the target is automatically blinded until they receive magical or high tech healing - unless they have eye protection.";
    }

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
                attack: result.attackRoll,
                damage: result.damageRoll.total,
                acidDC: reflex,
                criticalhittext: criticalHit
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Burning Sand
function resolveBurningSand(attack) {

    // burning sand (line, Fire and Earth): {name} channels heat into the flowing sands and attacks their opponent's face with it: {attack} to attack for {damage} fire damage. The target must make a DC {burningsandDC} Dexterity saving throw or else be blinded - supers are blinded for {blindingduration} rounds while non-supers are blinded permanently until they receive high tech or magical healing. Proper head gear or eyewear can grant immunity to the blinding effect or else grant a bonus to the Dexterity saving throw. The cost of this attack is a single action. {criticalhittext}

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    //const maxDice = getBaseMaxElementalDice();

    const kiCost = numElemDice * 3.5;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 4
    );

    const reflex = 10 + numElemDice + getBaseAbilityModifier("wisdom");

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. On a critical hit, the target is automatically blinded until they receive magical or high tech healing - unless they have eye protection.";
    }

    // If blinded
    const debuffDuration = rollDice(1, 4, getBaseAbilityModifier("wisdom"));
    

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
                attack: result.attackRoll,
                damage: result.damageRoll.total,
                burningsandDC: reflex,
                blindingduration: debuffDuration,
                criticalhittext: criticalHit
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Dust Cloud
function resolveDustCloud(attack) {

    // dust cloud (radius, Earth and Air): {name} channels their power into the Earth and atmosphere to create a dust cloud with a radius of {dustcloudradius} ft: the dust cloud obscures vision and ground units take -{numberofdice} to combat proficiency bonus and lose dexterity to ac. The cost is two consecutive actions or a full round action.

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    //const maxDice = getBaseMaxElementalDice();

    const kiCost = numElemDice * 8;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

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
                dustcloudradius: getElementalAttackRanges().radiusAOE,
                numberofdice: numElemDice
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Freezing Wind (Cone)
function resolveFreezingWind(attack) {

    // freezing wind (cone, Water and Air): {name} channels their power into the surrounding air, infusing it with Elemental Cold and unleashing a freezing wind at their foe(s): targets in the {coneaoe} ft cone area of effect must make a DC {dexsavingthrow} Dexterity Saving Throw or use a reaction plus enhanced movement or else they take {damage} points of cold damage and are slowed (-6 dexterity and halved ground speed) for {slowduration} rounds. Supers can use ki points to warm their body and negate the slowed condition by spending an action and 10 qp. The cost of this attack is a full round action or two consecutive actions.

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    const kiCost = numElemDice * 4.5;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 4
    );

    // duration of slow effect
    const debuffDuration = rollDice(1, 6, getBaseAbilityModifier("wisdom"));

    // dexterity st dc
    const dexST = 10 + numElemDice + getBaseAbilityModifier("wisdom"); 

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
                coneaoe: getElementalAttackRanges().coneAOE,
                dexsavingthrow: dexST,
                damage: result.damageRoll.total,
                slowduration: debuffDuration
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

// Poison Kinesis
function resolvePoisonKinesis(attack) {

    // poison kinesis (line, special technique): {name} spends an action to turn a bit of water into Elemental Poison (choose one attribute for your poison to affect): first make a DC {concentrationDC} concentration check. If they are successful, they can use another action or complete a full round action to attack their foe with this potent poison: {attack} to attack for {damage} necrotic damage. For each round the foe can't make a DC {poisondc} Constitution saving throw they take 2 points of attribute damage; the poison becomes inert after {onedfour} rounds. Healing magic can restore attribute damage. If an attribute reaches 0, the character dies. The cost of this attack is a full round action or two consecutive actions (one to make the poison and the second to attack with it). {criticalhittext}

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numElemDice = getSelectedElementalDice();

    //const maxDice = getBaseMaxElementalDice();

    const kiCost = numElemDice * 5.5;

    if (numElemDice > characterState.calculatedStats.maxElementalDice)  {
        printCombatLog("That's more elemental dice than you are able to use on one attack!");
        return;
    }    

    if (!Number.isInteger(numElemDice) || numElemDice < 1) {
        printCombatLog("Choose a valid number of elemental dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for elemental spell!");
        return;
    }

    // Roll damage.
    const result = rollElementalDamage(
        attack, numElemDice, 6
    );

    // constitution saving throw dc to not take attribute damage each round
        // number of rounds it lasts (1d4)
    const constitution = 10 + numElemDice + getBaseAbilityModifier("wisdom");

    // on critical hit
        // on critical hit they are either permanently blinded or it does double initial necrotic damage
    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. On a critical hit, the target is automatically blinded until they receive magical or high tech healing - unless they have eye protection.";
    }

    // duration of attribute damage per round
    const debuffDuration = rollDice(1, 4, getBaseAbilityModifier("intelligence"));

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
                concentrationDC: 15,
                attack: result.attackRoll,
                damage: result.damage.total,
                poisondc: constitution,
                onedfour: debuffDuration,
                criticalhittext: criticalHit
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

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
// TO DO: Resume here, write this probably?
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

        case "supervolley3":
            resolveSuperKiBlastVolleyX3(attack);
            break;

        case "supervolley6":
            resolveSuperKiBlastVolleyX6(attack);
            break;    

        case "supervolley9":
            resolveSuperKiBlastVolleyX9(attack);
            break;    

        case "supervolley12":
            resolveSuperKiBlastVolleyX12(attack);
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

    // Ki Wave: {name} releases a wave of energy from their palm, inflicting {damage} damage. Supers can avoid taking damage if they use a reaction to evade using step (roll opposed *proficiency + wis*) or make a DC {reflexDC} dexterity saving throw. If a super takes more than 10% their maximum hp in damage, they must make a DC 18 constitution saving throw or be stunned for 1 round (if stunned, they are also knocked prone until their next turn or if in the air they start to fall until their next turn). Mundane foes who take *any* damage are stunned for {stunduration} rounds unless they make a DC {constitutionDC} constitution saving throw, and they are also knocked prone if they cannot make a DC {strengthordexterityDC} strength or dexterity saving throw. {criticalhittext}

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();
    const kiCost = numKiDice * 2;

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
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
    const actualWisMod = getAbilityModifier("wisdom");

    const actualChaMod = getAbilityModifier("charisma");

    // Only base attributes contribute to saving throw DCs.
    const baseWisMod = getBaseAbilityModifier("wisdom");

    const baseChaMod = getBaseAbilityModifier("charisma");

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
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

function rollKiBlast(attack, numKiDice, dieSides)  {

        // TO DO: Resume here, *COME BACK LATER* have to check to make sure calculated combat PB actually has all the bonuses added to it

        let attackModifier = characterState.calculatedStats.combatProficiencyBonus + getAbilityModifier("dexterity");

        if (hasAbility(martialArtsI))  attackModifier +=1;
        if (hasAbility(martialArtsII))  attackModifier +=1;
        if (hasAbility(martialArtsIII))  attackModifier +=1;

        if (hasAbility("homingKiBlast") && characterState.specialConditions.homingKiBlast) 
        {
          // Apply Homing Ki Blast mechanics (add base form wis and cha to attack)
          attackModifier += (getBaseAbilityModifier("wisdom") + getBaseAbilityModifier("charisma"));
          characterState.calculatedStats.currentQP -= (5 + 2 * numKiDice);
          
        }
        else if (hasAbility("improvedHomingAttack") && characterState.specialConditions.improvedHomingAttack)  {
            attackModifier += (getAbilityModifier("intelligence"));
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
        const actualWisMod = getAbilityModifier("wisdom");

        const actualChaMod = getAbilityModifier("charisma");    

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
            criticalDamage: damageRoll.total * (attack.criticalMultiplier - 1)
        };

}

function detonateKiBlast(numKiDice, isSuperBeamAttack, diameter)  {

    let dice = 6;

    if (isSuperBeamAttack)  {
        dice = 8;
    }

    damageCenter = rollDice(numKiDice, dice, attributeModifier(characterState.calculatedStats.actualWisdom) + attributeModifier(characterState.calculatedStats.actualCharisma)); 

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

    damageCenter *= damageMultiplier;

    // Forki blasts with a diameter of at least 1 ft, each dice is equivalent to 5 ft of aoe radius (10 ft for Z Fighters). Then add (15 ft or 20 ft for Z Fighters) * (number of ft diameter minus one) at the end to get the total aoe radius. To determine the aoe radius for 0.5 ft diameter blasts, use half the dice rounded down.

    let sizeMultiplier = 1;
    if (diameter === 0.5)  sizeMultiplier = 0.5;

    let classMultiplier = 10;
    if (damageMultiplier === 1.5)  classMultiplier = 15;
    if (damageMultiplier === 2)  classMultiplier = 20;

    let diameterMultiplier = diameter - 1;
    if (diameter === 0.5)  diameterMultiplier = 0;

    let radiusDetonation = numKiDice * 5 * damageMultiplier * sizeMultiplier + classMultiplier * diameterMultiplier;

    return {
        damageCenterFire: Math.ceil(damageCenter / 2),
        damageCenterSonic: Math.floor(damageCenter / 2),
        damageCenterTotal: damageCenter, 
        radius: radiusDetonation
    }
}

function resolveSmallOrbKiBlast(attack)  {

    // Small Orb Ki Blast: {name} fires a small ki blast: {attack} to attack for {damage} energy damage. The cost is a single action or a reaction used for an opportunity attack. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for small orb ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 6);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

function resolveSmallOrbHalfDetonate(attack)  {

    // Small Orb Ki Blast (Half Detonate): {name} fires a small ki blast: {attack} to attack for {damage} energy damage. Then while the ki blast is still burning their foe, {name} detonates it: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. The cost is a single action or reaction used for an opportunity attack. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for small orb ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, Math.ceil(numKiDice / 2), 6);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

    // Calculate detonation
    const resultDetonation = 
        detonateKiBlast(Math.floor(numKiDice / 2), false, 0.5);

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit,
                radius: resultDetonation.radius,
                explosionDamageCenter: resultDetonation.damageCenterTotal,
                fireDamageCenter: resultDetonation.damageCenterFire,
                sonicDamageCenter: resultDetonation.damageCenterSonic 

            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

function resolveSmallOrbDetonate(attack)  {

    // Small Orb Ki Blast (Detonate): {name} fires a small ki blast then detonates it: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. The cost is a single action or reaction used for an opportunity attack.

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for small orb ki blast!");
        return;
    }

    // Calculate detonation
    const resultDetonation = 
        detonateKiBlast(numKiDice, false, 0.5)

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
                radius: resultDetonation.radius,
                explosionDamageCenter: resultDetonation.damageCenterTotal,
                fireDamageCenter: resultDetonation.damageCenterFire,
                sonicDamageCenter: resultDetonation.damageCenterSonic 

            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
}

function resolveOrbKiBlast(attack)  {

    // Orb Ki Blast: {name} launches a spherical ki blast: {attack} to attack for {damage} energy damage. The cost is two consecutive actions or a full round action. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 2;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for orb ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 8);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveOrbHalfDetonate(attack)  {

    // Orb Ki Blast (Half Detonate): {name} launches an orb of burning ki: {attack} to attack, {damage} energy damage; then while the ki blast is still burning their foe or close to them, {name} detonates it: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. The cost is two consecutive actions or a full round action. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 2;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for orb ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, Math.ceil(numKiDice / 2), 8);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

    // Calculate detonation
    const resultDetonation = 
        detonateKiBlast(Math.floor(numKiDice / 2), false, 1);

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit,
                radius: resultDetonation.radius,
                explosionDamageCenter: resultDetonation.damageCenterTotal,
                fireDamageCenter: resultDetonation.damageCenterFire,
                sonicDamageCenter: resultDetonation.damageCenterSonic 

            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveOrbDetonate(attack)  {

    // Orb Ki Blast (Detonate): {name} launches an orb of burning ki, then detonates it: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. The cost is two consecutive actions or a full round action.
    
    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 2;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for orb ki blast!");
        return;
    }

    // Calculate detonation
    const resultDetonation = 
        detonateKiBlast(numKiDice, false, 1);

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
                radius: resultDetonation.radius,
                explosionDamageCenter: resultDetonation.damageCenterTotal,
                fireDamageCenter: resultDetonation.damageCenterFire,
                sonicDamageCenter: resultDetonation.damageCenterSonic 

            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);

}

function resolveOverchargedKiOrb(attack)  {

    // swollen orb (enter diameter for ki dice): {name} spends {rounds} charging a very large orb of burning ki. If charging takes multiple rounds, your character takes -6 to ac while charging the orb; they can only use evade and step as reactions, and if they take damage they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged blast (causing it to dissipate harmlessly). Once the blast is charged, they use an action to launch and then detonate the {diameter} ft orb of burning ki: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack.

    const numKiDice = getSelectedRangedKiDice();

    if (numKiDice > characterState.maximumKiDice)  printCombatLog("You are not able to use create a ki orb of that size! The maximum diameter in feet for a swollen ki orb is up to your normal maximum ki dice.");
    
    const maxKiDice = characterState.calculatedStats.maxKiDice;
    const desiredDiameter = numKiDice;

    // Validate desired diameter.
    if (!Number.isInteger(desiredDiameter) ||
        desiredDiameter < 1 ||
        desiredDiameter > maxKiDice) {

        printCombatLog("Choose a valid diameter for Swollen Orb.");
        return;
    }

    // Calculate ki cost and swelling time.
    const costPerRound = 2 * maxKiDice;

    let kiCost = costPerRound;
    let currentDiameter = 1;
    let swellingRounds = 0;

    while (currentDiameter < desiredDiameter) {
        currentDiameter = Math.min(
            currentDiameter * 2,
            desiredDiameter
        );

        kiCost += costPerRound;
        swellingRounds++;
    }

    // Validate available ki points.
    if (characterState.calculatedStats.currentQP < kiCost) {
        printCombatLog("Not enough ki points for swollen orb ki blast!");
        return;
    }

    // Calculate detonation
    const resultDetonation = 
        detonateKiBlast(numKiDice, false, numKiDice); 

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
                rounds: swellingRounds,
                diameter: numKiDice,
                radius: resultDetonation.radius,
                explosionDamageCenter: resultDetonation.explosionDamageCenter,
                fireDamageCenter: resultDetonation.damageCenterFire,
                sonicDamageCenter: resultDetonation.damageCenterSonic 
            }
        );

    decrementKiPoints(kiCost);    

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveMeleeOrbKiBlast(attack)  {

    // orb ki blast (melee): {name} uses an action to charge a ball of burning ki and then uses a second action (or completes a full round action) to attack their foe with it in melee, pushing it against them: {attack} to attack for {damage} energy damage. The orb explodes in a cone affecting only this foe, doing {damage2} fire and sonic damage and inflicting {knockback} ft of knockback. The cost is an action to charge the blast and another action to attack with it. A single full round action can also be used. {criticalhittext}
        // attack uses your strength (unless finesse based character?) and does bonus damage equal to your str + bonus melee damage. this uses half the damage dice. the remaining damage dice are used for the target-only detonation cone which additionally inflicts knockback.

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 2;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for melee orb ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, Math.ceil(numKiDice / 2), 8);

    let attackRoll = result.attackRoll.total;

    if (attributeModifier(characterState.calculatedStats.actualStrength) > attributeModifier(characterState.calculatedStats.actualDexterity))
    {

        attackRoll -= attributeModifier(characterState.calculatedStats.actualDexterity);
    
        attackRoll += attributeModifier(characterState.calculatedStats.actualStrength);

    }  
    
    let damageRoll = result.damageRoll.total + characterState.calculatedStats.bonusMeleeDamage; 

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.damageRoll.total + "!";

    }

    // Calculate detonation
    const resultDetonation = 
        detonateKiBlast(Math.floor(numKiDice / 2), false, 1);

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    let classMultiplier = 1;

    switch (characterState.characterClass) {
        case "ZFighter":
            classMultiplier = 2;
            break;

        case "ArcaneMystic":
            classMultiplier = 1.5;
            break;

        case "Sage":
            classMultiplier = 1;
            break;
    }

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attack: attackRoll,
                damage: damageRoll,
                damage2: resultDetonation.damageCenterTotal,
                knockback: resultDetonation.radius * classMultiplier * 5,
                criticalhittext: criticalHit
            }
        );
    
    decrementKiPoints(kiCost);   

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveDoubleKiBlast(attack)  {

    // double ki blast (rapid shot): {name} rapidly fires two small ki blasts: {attack1} to attack for {damage1} damage and {attack2} to attack for {damage2} energy damage. The cost is a single action or a reaction used for an opportunity attack. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for double ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, Math.ceil(numKiDice / 2), 6);

    const result2 =
        rollKiBlast(attack, Math.floor(numKiDice / 2), 6);    

    let criticalHit = "";

    if (result.isCritical === 1 && result2.isCritical != 1)  {
        criticalHit = "The first attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }
    else if (result2.isCritical === 1 && result.isCritical != 1)  {
        criticalHit = "The second attack is a critical hit if the confirmation roll of " + result2.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result2.criticalDamage + "!";

    }
    else if (result.isCritical === 1 && result2.isCritical === 1)  {
        criticalHit = "The first attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "! The second attack is also a critical hit if the confirmation roll of " + result2.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result2.criticalDamage + "!";

    }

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
                attack1: result.attackRoll.total,
                damage1: result.totalDamage,
                attack2: result2.attackRoll.total,
                damage2: result2.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveCometBlast(attack)  {

    // comet blast: {name} charges a large, dense ball of burning ki which they launch at their foe with so much speed it resembles a comet with a tail: {attack} to attack for {damage} energy damage. The cost is two consecutive actions or one full round action. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 3;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for comet ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 10);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveRayKiBlast(attack)  {

    // -- note: ray attacks can be overcharged up to 1.5x maximum ki dice; with special beam cannon, it's up to 2x and also special beam cannon is better at penetrating force fields and DR. Both regular ray attacks and the SBC have better criticals than most other ki blasts.

    // ray ki blast: {name} fires a beam of concentrated energy from their fingertip: {attack} to attack for {damage} energy damage. The cost is a single action. {criticalhittext}
        // overcharged ray attack: {name} spends {rounds} concentrating their ki into their fingertips. If charging takes multiple rounds, your character takes -6 to ac while charging the orb; they can only use evade and step as reactions, and if struck they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged ki blast (causing it to dissipate harmlessly). If charging is successful, {name} fires the beam of energy: {attack} to attack for {damage} energy damage. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for ray ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 4);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveSlashingRayKiBlast_twoSquares(attack)  {

    // slashing ray ki blast (two squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in two adjacent squares. It does {attack} to attack for {damage} points of energy damage to units in the first square and does {attack2} to attack for {damage2} points of energy damage to units in the second square. The cost is a full round action or one action to charge and a second action to attack. 
        // decided no critical hit ... which sort of makes sense, since this attack is meant more for multiple weaker units and can't easily target vital areas. i did round up when dividing the damage dice though to represent that the slashing ray is an effective type of ki blast attack.

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for slashing ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, Math.ceil(numKiDice / 2), 4);

    const result2 =
        rollKiBlast(attack, Math.ceil(numKiDice / 2), 4);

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                attack2: result2.attackRoll.total,
                damage2: result2.totalDamage
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveSlashingRayKiBlast_threeSquares(attack)  {

    // slashing ray ki blast (three squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in three adjacent squares. It does {attack} to attack for {damage} points of energy damage to units in the first square; it does {attack2} to attack for {damage2} points of energy damage to units in the second square; and it does {attack3} to attack for {damage3} points of energy damage to units in the third square. The cost is a full round action or one action to charge and a second action to attack.
        // decided no critical hit ... which sort of makes sense, since this attack is meant more for multiple weaker units and can't easily target vital areas. i did round up when dividing the damage dice though to represent that the slashing ray is an effective type of ki blast attack.

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for slashing ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, Math.ceil(numKiDice / 3), 4);

    const result2 =
        rollKiBlast(attack, Math.ceil(numKiDice / 3), 4);

    const result3 =
        rollKiBlast(attack, Math.ceil(numKiDice / 3), 4);    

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                attack2: result2.attackRoll.total,
                damage2: result2.totalDamage,
                attack3: result3.attackRoll.total,
                damage3: result3.totalDamage
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveSlashingRayKiBlast_fourSquares(attack)  {

    // slashing ray ki blast (four squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in two adjacent squares. It does {attack} to attack for {damage} points of energy damage to units in the first square; it does {attack2} to attack for {damage2} points of energy damage to units in the second square; it does {attack3} to attack for {damage3} points of energy damage to units in the third square; and it does {attack4} to attack for {damage4} points of energy damage to units in the fourth square. The cost is a full round action or one action to charge and a second action to attack. 
        // decided no critical hit ... which sort of makes sense, since this attack is meant more for multiple weaker units and can't easily target vital areas. i did round up when dividing the damage dice though to represent that the slashing ray is an effective type of ki blast attack.

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for slashing ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, Math.ceil(numKiDice / 4), 4);

    const result2 =
        rollKiBlast(attack, Math.ceil(numKiDice / 4), 4);

    const result3 =
        rollKiBlast(attack, Math.ceil(numKiDice / 4), 4);
    
    const result4 =
        rollKiBlast(attack, Math.ceil(numKiDice / 4), 4);    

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                attack2: result2.attackRoll.total,
                damage2: result2.totalDamage,
                attack3: result3.attackRoll.total,
                damage3: result3.totalDamage,
                attack4: result4.attackRoll.total,
                damage4: result4.totalDamage
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveOverchargedRayKiblast(attack)  {

    // charged ray attack: {name} spends {rounds} concentrating their ki into their fingertips. Your character takes -6 to ac while charging the ray attack; they can only use evade and step as reactions, and if they take damage they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged ki blast (causing it to dissipate harmlessly). If charging is successful, {name} fires the beam of energy: {attack} to attack for {damage} energy damage. {criticalhittext}
        // From manual: "Overcharging costs 2 qp per dice, and you can charge 2 dice per action plus 1 additional dice if you use a full round action. You take -6 to ac while overcharging, but you can use step or evade. If you take damage, you must make a DC 15 concentration check or constitution saving throw (see pg 17 footnote) or else lose the ki blast."

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice < (characterState.calculatedStats.maxKiDice + 1))  {
        printCombatLog("You must use at least " + (characterState.calculatedStats.maxKiDice + 1) + " dice for a charged ray attack.");
        return;
    } 

    if (numKiDice > characterState.calculatedStats.maxKiDice * 1.5)  {
        printCombatLog("You can only use up to 1.5X your maximum ki dice for a charged ray attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5; // TO DO: past max ki dice, it technically costs 2 qp per dice ... implement that or leave it? 

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for charged ray ki blast!");
        return;
    }

    // Calculate number of rounds it takes to charge the ki blast
    const maxKiDice = characterState.calculatedStats.maxKiDice;
    const actionsPerRound = characterState.calculatedStats.actionsPerRound;

    // Calculate charging capacity.
    const firstRoundDice = maxKiDice + 1;
    const fullRoundDice = actionsPerRound * 2 + 1;

    // Calculate remaining dice after the initial round.
    const remainingDice = Math.max(0, numKiDice - firstRoundDice);

    // Calculate additional full rounds.
    let chargingRounds = 1 + Math.floor(remainingDice / fullRoundDice);

    // Calculate remaining individual charging actions.
    const leftoverDice = remainingDice % fullRoundDice;
    let chargingActions = Math.ceil(leftoverDice / 2);

    // Convert a full round's worth of actions into a round.
    if (chargingActions >= actionsPerRound) {
        chargingRounds++;
        chargingActions = 0;
    }
    
    const chargingTime =
        chargingRounds + " full round(s)" +
        (chargingActions > 0
            ? " and " + chargingActions + " additional action(s)"
            : "");

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 4);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                rounds: chargingTime,
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveSpecialBeamCannon(attack)  {

    // special beam cannon (special technique filter): {name} brings their middle and index fingers to a point in between their eyes and focuses intently for {rounds} while they concentrate ki into their fingertips. Your character takes -6 to ac while charging the special beam cannon; they can only use evade and step as reactions, and if they take damage they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged ki blast (causing it to dissipate harmlessly). If charging is successful, {name} fires the hyper-concentrated beam of energy: {attack} to attack for {damage} energy damage. The special beam cannon is doubly effective at penetrating force fields and DR compared to a normal ray attack. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice < (characterState.calculatedStats.maxKiDice * 1.5))  {
        printCombatLog("You must use at least " + (characterState.calculatedStats.maxKiDice * 1.5) + " dice for a special beam cannon.");
        return;
    } 

    if (numKiDice > characterState.calculatedStats.maxKiDice * 2)  {
        printCombatLog("You can only use up to double your maximum ki dice for a special beam cannon!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for special beam cannon!");
        return;
    }

    // Calculate number of rounds it takes to charge the ki blast
    const maxKiDice = characterState.calculatedStats.maxKiDice;
    const actionsPerRound = characterState.calculatedStats.actionsPerRound;

    // Calculate charging capacity.
    const firstRoundDice = maxKiDice + 1;
    const fullRoundDice = actionsPerRound * 2 + 1;

    // Calculate remaining dice after the initial round.
    const remainingDice = Math.max(0, numKiDice - firstRoundDice);

    // Calculate additional full rounds.
    let chargingRounds = 1 + Math.floor(remainingDice / fullRoundDice);

    // Calculate remaining individual charging actions.
    const leftoverDice = remainingDice % fullRoundDice;
    let chargingActions = Math.ceil(leftoverDice / 2);

    // Convert a full round's worth of actions into a round.
    if (chargingActions >= actionsPerRound) {
        chargingRounds++;
        chargingActions = 0;
    }
    
    const chargingTime =
        chargingRounds + " full round(s)" +
        (chargingActions > 0
            ? " and " + chargingActions + " additional action(s)"
            : "");



    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 4);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                rounds: chargingTime, 
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}


function resolveBeamAttack(attack)  {

    // beam attack: {name} charges a ball of energy and then launches a beam ki blast from it: {attack} to attack for {damage} energy damage. The beam attack can be sustained over multiple actions or rounds (continuing to do damage each time you spend an action), but you are vulnerable while doing so - you take -6 to ac and can't move, but you may be able to drift a little if flying. The cost is a full round action or one action to charge the beam ki blast and another to launch it. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.maximumKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }

    if (characterState.baseStats.currentQP < numKiDice * 3)  {
        printCombatLog("Not enough ki points for beam attack!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 10);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total - Math.floor(characterState.calculatedStats.combatProficiencyBonus / 2),
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    decrementKiPoints(numKiDice * 3);    

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveBeamSustain(attack)  {

    // beam attack (sustain): {name} continues to channel energy into their beam attack, dealing an additional {damage} points of energy damage. The cost is 1 action.

    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.maximumKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }

    if (characterState.baseStats.currentQP < numKiDice * 2)  {
        printCombatLog("Not enough ki points for beam attack!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 10);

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
                damage: result.totalDamage
            }
        );

    decrementKiPoints(numKiDice * 2);    

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveBeamDetonate(attack)  {

    // beam attack (detonate): Instead of sustaining the beam attack, {name} channels their energy into the front of the beam to detonate it in a cone AoE affecting the current target: the directed detonation deals {damage} points of fire and sonic damage and {knockback} feet of knockback. The cost is a single action.

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 2;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for beam ki blast!");
        return;
    }

    // Calculate detonation
    const resultDetonation = 
        detonateKiBlast(numKiDice, false, 1); 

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
                damage: resultDetonation.damageCenterTotal,
                knockback: resultDetonation.radius + (resultDetonation.radius / 5) * 10

            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveImmediateBeamBlast(attack)  {

    // beam attack (immediate blast): {name} launches a short beam attack from their palm: {attack} to attack for {damage} energy damage. This version of a beam attack is cut off quickly and so cannot be sustained. The cost is one action or a reaction used for an opportunity attack. {criticalhittext} 

    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > Math.ceil(characterState.maximumKiDice / 2))  {
        printCombatLog("An immediate blast can only use up to half your maximum ki dice!");
        return;
    }

    if (characterState.baseStats.currentQP < numKiDice * 3)  {
        printCombatLog("Not enough ki points for beam attack!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 10);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    decrementKiPoints(numKiDice * 3);    

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveSuperBeamAttack(attack)  {

    // super beam attack (special technique filter): {name} charges a large, bright ball of energy and then launches a huge radiant beam ki blast from it: {attack} to attack for {damage} energy damage. The beam attack can be sustained over multiple actions or rounds (continuing to do damage each time you spend an action), but you are vulnerable while doing so - you take -6 to ac and can't move, but you may be able to drift a little if flying. The cost is a full round action or one action to charge the beam ki blast and another to launch it. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.maximumKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }

    if (characterState.baseStats.currentQP < numKiDice * 3)  {
        printCombatLog("Not enough ki points for beam attack!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 12);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total - Math.floor(characterState.calculatedStats.combatProficiencyBonus / 2),
                damage: result.totalDamage,
                criticalhittext: criticalHit
            }
        );

    decrementKiPoints(numKiDice * 4);    

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

// *****************************************************************************************
// Costs less if rooted to the Earth (1.5 instead of 2.5)
// *****************************************************************************************
function resolveSuperBeamSustain(attack)  {

    // super beam attack (sustain) (special technique filter): {name} continues to channel energy into their super beam attack, dealing an additional {damage} points of energy damage. The cost is 1 action.

    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.maximumKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }

    let kiCost = 2.5;
    if (characterState.specialConditions.rootedToEarth)  {
        kiCost = 1.5;
    }

    if (characterState.baseStats.currentQP < numKiDice * kiCost)  {
        printCombatLog("Not enough ki points for beam attack!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 12);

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
                damage: result.totalDamage
            }
        );

    decrementKiPoints(numKiDice * kiCost);    

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

// *****************************************************************************************
// Costs less if rooted to the Earth (1.5 instead of 2.5) 
// *****************************************************************************************
function resolveSuperBeamDetonate(attack)  {

    // super beam attack (detonate) (special technique filter): Instead of sustaining the super beam attack, {name} channels their energy into the front of the beam to detonate it in a cone AoE affecting the current target: the directed detonation deals {damage} points of fire and sonic damage and {knockback} feet of knockback. The cost is a single action. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    let kiCost = 2.5;
    if (characterState.specialConditions.rootedToEarth)  {
        kiCost = 1.5;
    }

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for beam ki blast!");
        return;
    }

    // Calculate detonation
    const resultDetonation = 
        detonateKiBlast(numKiDice, true, 1); 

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
                damage: resultDetonation.damageCenterTotal,
                knockback: resultDetonation.radius * 2 + ((resultDetonation.radius * 2) / 5) * 10

            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveDiskKiBlast(attack)  {

    // disk ki blast (special technique filter): {name} shapes their ki into a spinning disk of energy and then launches it at their target: {attack} to attack for {damage} slashing and/or energy damage. The cost is a full round action or one action to shape the disk and a second one to launch it. {criticalhittext}

     if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    if (characterState.calculatedStats.currentQP < numKiDice * 3)  {
        printCombatLog("Not enough ki points for disk ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 8);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";
    }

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
                attack: result.attackRoll.total,
                damage: totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(numKiDice * 3);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

// These four go under "other". Maybe also they should only show up in the drop down if your max ki dice is high enough?
function resolveSuperKiBlastVolleyX3(attack)  {

    // super ki blast volley (special technique filter): {name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with three ki blasts: {attack}, {attack2}, and {attack3} to attack and {damage}, {damage2}, and {damage3} to damage. The cost is a full round action or two consecutive actions. {criticalhittext}

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 3) {
        printCombatLog("Choose a valid number of Ki Dice (must be a positive number and at least 3).");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for super ki blast volley!");
        return;
    }

    // Roll damage

    let remainderKiDice = Math.floor(numKiDice / 3);

    if (numKiDice % 3 != 0)  {
        remainderKiDice = numKiDice % remainderKiDice;
    }

    const result =
        rollKiBlast(attack, Math.floor(numKiDice / 3), 6);

    const result2 =
        rollKiBlast(attack, Math.floor(numKiDice / 3), 6);

    const result3 =
        rollKiBlast(attack, remainderKiDice, 6);   
        
    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit += "The first ki blast is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "! ";
    }    

    if (result2.isCritical === 1)  {
        criticalHit += "The second ki blast is a critical hit if the confirmation roll of " + result2.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result2.criticalDamage + "! ";
    }   

    if (result3.isCritical === 1)  {
        criticalHit += "The third ki blast is a critical hit if the confirmation roll of " + result3.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result3.criticalDamage + "! ";
    }   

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                attack2: result2.attackRoll.total,
                damage2: result2.totalDamage,
                attack3: result3.attackRoll.total,
                damage3: result3.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);  
    
}

function resolveSuperKiBlastVolleyX6(attack)  {

    // super ki blast volley (special technique filter): {name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with six ki blasts: {attack}, {attack2}, {attack3}, {attack4}, {attack5}, and {attack6} to attack and {damage}, {damage2}, {damage3}, {damage4}, {damage5}, and {damage6} to damage. The cost is a full round action or two consecutive actions. {criticalhittext}

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 6) {
        printCombatLog("Choose a valid number of Ki Dice (must be a positive number and at least 6).");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for super ki blast volley!");
        return;
    }

    // Roll damage

    let remainderKiDice = Math.floor(numKiDice / 6);

    if (numKiDice % 6 != 0)  {
        remainderKiDice = numKiDice % remainderKiDice;
    }

    const result =
        rollKiBlast(attack, Math.floor(numKiDice / 6), 6);

    const result2 =
        rollKiBlast(attack, Math.floor(numKiDice / 6), 6);

    const result3 =
        rollKiBlast(attack, Math.floor(numKiDice / 6), 6);
        
    const result4 =
        rollKiBlast(attack, Math.floor(numKiDice / 6), 6);
        
    const result5 =
        rollKiBlast(attack, Math.floor(numKiDice / 6), 6);    

    const result6 =
        rollKiBlast(attack, remainderKiDice, 6);   
        
    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit += "The first ki blast is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "! ";
    }    

    if (result2.isCritical === 1)  {
        criticalHit += "The second ki blast is a critical hit if the confirmation roll of " + result2.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result2.criticalDamage + "! ";
    }   

    if (result3.isCritical === 1)  {
        criticalHit += "The third ki blast is a critical hit if the confirmation roll of " + result3.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result3.criticalDamage + "! ";
    }   

    if (result4.isCritical === 1)  {
        criticalHit += "The fourth ki blast is a critical hit if the confirmation roll of " + result4.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result4.criticalDamage + "! ";
    }   

    if (result5.isCritical === 1)  {
        criticalHit += "The fifth ki blast is a critical hit if the confirmation roll of " + result5.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result5.criticalDamage + "! ";
    }   

    if (result6.isCritical === 1)  {
        criticalHit += "The sixth ki blast is a critical hit if the confirmation roll of " + result6.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result6.criticalDamage + "! ";
    }   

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                attack2: result2.attackRoll.total,
                damage2: result2.totalDamage,
                attack3: result3.attackRoll.total,
                damage3: result3.totalDamage,
                attack4: result4.attackRoll.total,
                damage4: result4.totalDamage,
                attack5: result5.attackRoll.total,
                damage5: result5.totalDamage,
                attack6: result6.attackRoll.total,
                damage6: result6.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);  
    
}

function resolveSuperKiBlastVolleyX9(attack)  {

    // super ki blast volley (special technique filter): {name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with nine ki blasts: {attack}, {attack2}, {attack3}, {attack4}, {attack5}, {attack6}, {attack7}, {attack8}, and {attack9} to attack and {damage}, {damage2}, {damage3}, {damage4}, {damage5}, {damage6}, {damage7}, {damage8}, and {damage9} to damage. The cost is a full round action or two consecutive actions. {criticalhittext}

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 9) {
        printCombatLog("Choose a valid number of Ki Dice (must be a positive number and at least 9).");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for super ki blast volley!");
        return;
    }

    // Roll damage

    let remainderKiDice = Math.floor(numKiDice / 9);

    if (numKiDice % 9 != 0)  {
        remainderKiDice = numKiDice % remainderKiDice;
    }

    const result =
        rollKiBlast(attack, Math.floor(numKiDice / 9), 6);

    const result2 =
        rollKiBlast(attack, Math.floor(numKiDice / 9), 6);

    const result3 =
        rollKiBlast(attack, Math.floor(numKiDice / 9), 6);
        
    const result4 =
        rollKiBlast(attack, Math.floor(numKiDice / 9), 6);
        
    const result5 =
        rollKiBlast(attack, Math.floor(numKiDice / 9), 6);   
        
    const result6 =
        rollKiBlast(attack, Math.floor(numKiDice / 9), 6); 
        
    const result7 =
        rollKiBlast(attack, Math.floor(numKiDice / 9), 6); 
        
    const result8 =
        rollKiBlast(attack, Math.floor(numKiDice / 9), 6);     

    const result9 =
        rollKiBlast(attack, remainderKiDice, 6);   
        
    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit += "The first ki blast is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "! ";
    }    

    if (result2.isCritical === 1)  {
        criticalHit += "The second ki blast is a critical hit if the confirmation roll of " + result2.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result2.criticalDamage + "! ";
    }   

    if (result3.isCritical === 1)  {
        criticalHit += "The third ki blast is a critical hit if the confirmation roll of " + result3.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result3.criticalDamage + "! ";
    }   

    if (result4.isCritical === 1)  {
        criticalHit += "The fourth ki blast is a critical hit if the confirmation roll of " + result4.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result4.criticalDamage + "! ";
    }   

    if (result5.isCritical === 1)  {
        criticalHit += "The fifth ki blast is a critical hit if the confirmation roll of " + result5.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result5.criticalDamage + "! ";
    }   

    if (result6.isCritical === 1)  {
        criticalHit += "The sixth ki blast is a critical hit if the confirmation roll of " + result6.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result6.criticalDamage + "! ";
    }   

    if (result7.isCritical === 1)  {
        criticalHit += "The seventh ki blast is a critical hit if the confirmation roll of " + result7.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result7.criticalDamage + "! ";
    } 

    if (result8.isCritical === 1)  {
        criticalHit += "The eighth ki blast is a critical hit if the confirmation roll of " + result8.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result8.criticalDamage + "! ";
    } 

    if (result9.isCritical === 1)  {
        criticalHit += "The ninth ki blast is a critical hit if the confirmation roll of " + result9.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result9.criticalDamage + "! ";
    } 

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                attack2: result2.attackRoll.total,
                damage2: result2.totalDamage,
                attack3: result3.attackRoll.total,
                damage3: result3.totalDamage,
                attack4: result4.attackRoll.total,
                damage4: result4.totalDamage,
                attack5: result5.attackRoll.total,
                damage5: result5.totalDamage,
                attack6: result6.attackRoll.total,
                damage6: result6.totalDamage,
                attack7: result7.attackRoll.total,
                damage7: result7.totalDamage,
                attack8: result8.attackRoll.total,
                damage8: result8.totalDamage,
                attack9: result9.attackRoll.total,
                damage9: result9.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);  
    
}

function resolveSuperKiBlastVolleyX12(attack)  {

    // super ki blast volley (special technique filter): {name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with twelve ki blasts: {attack}, {attack2}, {attack3}, {attack4}, {attack5}, {attack6}, {attack7}, {attack8}, {attack9}, {attack10}, {attack11}, and {attack12} to attack and {damage}, {damage2}, {damage3}, {damage4}, {damage5}, {damage6}, {damage7}, {damage8}, {damage9}, {damage10}, {damage11}, and {damage12} to damage. The cost is a full round action or two consecutive actions. {criticalhittext}

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 12) {
        printCombatLog("Choose a valid number of Ki Dice (must be a positive number and at least 12).");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for super ki blast volley!");
        return;
    }

    // Roll damage

    let remainderKiDice = Math.floor(numKiDice / 12);

    if (numKiDice % 12 != 0)  {
        remainderKiDice = numKiDice % remainderKiDice;
    }

    const result =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6);

    const result2 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6);

    const result3 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6);
        
    const result4 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6);
        
    const result5 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6);   
        
    const result6 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6); 
        
    const result7 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6); 
        
    const result8 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6);     

    const result9 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6);     

    const result10 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6); 
        
    const result11 =
        rollKiBlast(attack, Math.floor(numKiDice / 12), 6);     

    const result12 =
        rollKiBlast(attack, remainderKiDice, 6);   
        
    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit += "The first ki blast is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "! ";
    }    

    if (result2.isCritical === 1)  {
        criticalHit += "The second ki blast is a critical hit if the confirmation roll of " + result2.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result2.criticalDamage + "! ";
    }   

    if (result3.isCritical === 1)  {
        criticalHit += "The third ki blast is a critical hit if the confirmation roll of " + result3.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result3.criticalDamage + "! ";
    }   

    if (result4.isCritical === 1)  {
        criticalHit += "The fourth ki blast is a critical hit if the confirmation roll of " + result4.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result4.criticalDamage + "! ";
    }   

    if (result5.isCritical === 1)  {
        criticalHit += "The fifth ki blast is a critical hit if the confirmation roll of " + result5.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result5.criticalDamage + "! ";
    }   

    if (result6.isCritical === 1)  {
        criticalHit += "The sixth ki blast is a critical hit if the confirmation roll of " + result6.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result6.criticalDamage + "! ";
    }   

    if (result7.isCritical === 1)  {
        criticalHit += "The seventh ki blast is a critical hit if the confirmation roll of " + result7.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result7.criticalDamage + "! ";
    } 

    if (result8.isCritical === 1)  {
        criticalHit += "The eighth ki blast is a critical hit if the confirmation roll of " + result8.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result8.criticalDamage + "! ";
    } 

    if (result9.isCritical === 1)  {
        criticalHit += "The ninth ki blast is a critical hit if the confirmation roll of " + result9.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result9.criticalDamage + "! ";
    } 

    if (result10.isCritical === 1)  {
        criticalHit += "The tenth ki blast is a critical hit if the confirmation roll of " + result10.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result10.criticalDamage + "! ";
    } 

    if (result11.isCritical === 1)  {
        criticalHit += "The eleventh ki blast is a critical hit if the confirmation roll of " + result11.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result11.criticalDamage + "! ";
    } 

    if (result12.isCritical === 1)  {
        criticalHit += "The twelth ki blast is a critical hit if the confirmation roll of " + result12.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result12.criticalDamage + "! ";
    } 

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                attack2: result2.attackRoll.total,
                damage2: result2.totalDamage,
                attack3: result3.attackRoll.total,
                damage3: result3.totalDamage,
                attack4: result4.attackRoll.total,
                damage4: result4.totalDamage,
                attack5: result5.attackRoll.total,
                damage5: result5.totalDamage,
                attack6: result6.attackRoll.total,
                damage6: result6.totalDamage,
                attack7: result7.attackRoll.total,
                damage7: result7.totalDamage,
                attack8: result8.attackRoll.total,
                damage8: result8.totalDamage,
                attack9: result9.attackRoll.total,
                damage9: result9.totalDamage,
                attack10: result10.attackRoll.total,
                damage10: result10.totalDamage,
                attack11: result11.attackRoll.total,
                damage11: result11.totalDamage,
                attack12: result12.attackRoll.total,
                damage12: result12.totalDamage,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);  
    
}

function resolveRadiantKiBlast_Orb(attack)  {

    // is actually radiant ki blast (orb)

    // radiant ki blast (orb) (special technique filter): {name} charges an orb of radiant holy energy and hurls it at their target: {attack} to attack for {damageDemonsorUndead} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}
        // +1 qp per dice, Z Fighters multiply by 3 instead of 2, and Sages/Healers multiply by 3. Arcane Mystics multiply by 3?

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 2;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for orb ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 8);

    let damageMultiplier = 1;

        switch (characterState.characterClass) {
            case "ZFighter":
                damageMultiplier = 1.5;
                break;

            case "ArcaneMystic":
                damageMultiplier = 2;
                break;

            case "Sage":
                damageMultiplier = 3;
                break;
        }    

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                damageDemonsorUndead: result.totalDamage * damageMultiplier,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveRadiantKiBlast_Ray(attack)  {

    // is actually radiant ki blast (ray)

    // radiant ki blast (ray) (special technique filter): {name} charges a ray of radiant holy energy and fires it at their target: {attack} to attack for {damageDemonsorUndead} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 1.5;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for ray ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 4);

    let damageMultiplier = 1;

        switch (characterState.characterClass) {
            case "ZFighter":
                damageMultiplier = 1.5;
                break;

            case "ArcaneMystic":
                damageMultiplier = 2;
                break;

            case "Sage":
                damageMultiplier = 3;
                break;
        }    
    

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                damageDemonsorUndead: result.totalDamage * damageMultiplier,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveRadiantKiBlast_Beam(attack)  {

    // is actually radiant ki blast (beam)

    // radiant ki blast (beam) (special technique filter): {name} charges a ball of radiant holy energy and uses it to fire a beam of radiant energy at their target: {attack} to attack for {damageDemonsorUndead} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}

    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.maximumKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }

    if (characterState.baseStats.currentQP < numKiDice * 3)  {
        printCombatLog("Not enough ki points for beam attack!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 10);

    let damageMultiplier = 1;

        switch (characterState.characterClass) {
            case "ZFighter":
                damageMultiplier = 1.5;
                break;

            case "ArcaneMystic":
                damageMultiplier = 2;
                break;

            case "Sage":
                damageMultiplier = 3;
                break;
        }     

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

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
                attack: result.attackRoll.total - Math.floor(characterState.calculatedStats.combatProficiencyBonus / 2),
                damage: result.totalDamage,
                damageDemonsorUndead: result.totalDamage * damageMultiplier,
                criticalhittext: criticalHit
            }
        );

    decrementKiPoints(numKiDice * 3);    

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveRadiantKiBlast_SustainBeam(attack)  {

    // is actually radiant ki blast (beam: sustain). 

    // radiant ki blast (beam: sustain) (special technique filter): {name} continues to channel holy energy into their radiant beam blast, dealing an additional {damageDemonsorUndead} points of energy damage to Demons, Undead, or possessed beings. They do {damage} points of energy damage otherwise. The cost is 1 action.

    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.maximumKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }

    if (characterState.baseStats.currentQP < numKiDice * 2)  {
        printCombatLog("Not enough ki points for beam attack!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 10);

    let damageMultiplier = 1;

        switch (characterState.characterClass) {
            case "ZFighter":
                damageMultiplier = 1.5;
                break;

            case "ArcaneMystic":
                damageMultiplier = 2;
                break;

            case "Sage":
                damageMultiplier = 3;
                break;
        }     
    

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
                damage: result.totalDamage,
                damageDemonsorUndead: result.totalDamage * damageMultiplier
            }
        );

    decrementKiPoints(numKiDice * 2);    

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveDeathBall(attack)  {

    // death ball (special technique filter): {name} charges an orb of black crackling necrotic energy and launches it at their target: {attack} to attack for {damage} points of necrotic damage. This attack can be dodged or deflected but not blocked with the ki force field (unless the target has Divine Magic proficiency).If hit by it, the target must make a DC 15 constitution or wisdom saving throw or become demoralized and take a -4 penalty to their proficiency bonus (which can become negative) and ac for {demoralizedduration} rounds. You must wait {cooldownrounds} rounds before using this attack again. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}

    // console.log(attack);     // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 4;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for orb ki blast!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 8);

    let criticalHit = "";

    if (result.isCritical === 1)  {
        criticalHit = "The attack is a critical hit if the confirmation roll of " + result.criticalThreat + " hits. The bonus damage due to a critical hit is: " + result.criticalDamage + "!";

    }

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    let cooldown = rollDice(1, 4, 0);
    let debuffDuration = rollDice(1, 4, 0);

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                cooldownrounds: cooldown,
                demoralizeduration: debuffDuration,
                criticalhittext: criticalHit
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

function resolveSolarFlare(attack)  {

    // solar flare (special technique filter): {name} generates a flash of bright light that can temporarily blind all opponents within a {coneaoe} ft cone AoE unless they hide their eyes or have special optical protection. Roll insight against deception when using this (+6 to deception if the opponent has never seen this technique before). If the foe loses the opposed roll, they are blinded for 1d4 + {wis} rounds (-6 ac and proficiency bonus, can't see). If a target has psychic perception, this only applies a penalty of -3 to proficiency bonus and ac for 1d4 + {wis} rounds. If you have used this against your foe before, they gain a +6 bonus to their insight check. Only useable {onePlusWis} times per day.

    //console.log(attack);  // This line is just for debugging

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();
    const kiCost = numKiDice * 2;

    if (numKiDice > characterState.maximumKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one technique!");
        return;
    }    

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (characterState.baseStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for Solar Flare!");
        return;
    }

    // Need base form wis.
    const baseWisMod = getBaseAbilityModifier("wisdom");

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
                coneaoe: 10 + 5 * numKiDice,
                wis: baseWisMod,
                onePlusWis: baseWisMod + 1
            }
        );
    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

    // Send the completed message to the combat log.
    printCombatLog(logMessage);
    
}

// tri-beam cannon
function resolveTriBeamCannon(attack)  {

    // tri beam cannon (special technique filter): {name} screams as they channel a portion of their life force into an incredible energy blast: {attack} to attack for {damage} energy damage. The strain costs {name} {lifeforcecost} hit points! This attack can target a foe or a roughly square area containing terrain, structures, or other objects (not more than 5 ft per dice used on a side and within 125 feet). The Tri Beam Cannon uses two consecutive actions or a single full round action. {ifdiesorknockedunconscious}

    // Get ki dice, set cost of ki per dice, validate ki dice input
    const numKiDice = getSelectedRangedKiDice();

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of Ki Dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice)  {
        printCombatLog("That's more ki dice than you are able to use on one attack!");
        return;
    }    

    const kiCost = numKiDice * 4;
    const hpCost = numKiDice * 10;

    if (characterState.calculatedStats.currentQP < kiCost)  {
        printCombatLog("Not enough ki points for Tribeam Cannon!");
        return;
    }

    // Roll damage
    const result =
        rollKiBlast(attack, numKiDice, 20);

    // Get the character's displayed name.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    let ifhpzeroorbelow = "";

    if ((characterState.calculatedStats.currentHP - hpCost) > -10 && (characterState.calculatedStats.currentHP - hpCost) <= 0)  {
        ifhpzeroorbelow = characterName + " falls unconscious from the effort of using the Tri-Beam cannon.";

    }    
    else if ((characterState.calculatedStats.currentHP - hpCost) <= -10)  {
         ifhpzeroorbelow = "The effort of this attack was too much for " + characterName + "! The hero has fallen, and can only be brought back to life using the Dragon Balls or other powerful relics.";

    }

    // Fill the placeholders in the attack's log template.
    const logMessage =
        fillLogTemplate(
            attack.logOutputTemplate,
            {
                name: characterName,
                attack: result.attackRoll.total,
                damage: result.totalDamage,
                lifeforcecost: hpCost,
                ifdiesorknockedunconscious: ifhpzeroorbelow
            }
        );

    // Decrement ki points by total cost
    decrementKiPoints(kiCost);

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
    const incomingDamage = Number(
        document.getElementById("damageAmount").value
    );

    const damageSelect =
        document.getElementById("damagetypeList");

    const damageType = damageSelect.value;

    const qpLimitInput =
        document.getElementById("defenseQPLimit").value;

    // An empty QP limit means automatic maximum absorption.
    const qpLimit = qpLimitInput.trim() === ""
        ? null
        : Number(qpLimitInput);

    // Resolve Ki Defense.
    const result = resolveKiDefense(
        incomingDamage,
        damageType,
        qpLimit
    );

    if (!result.valid) {
        printCombatLog(result.message);
        return;
    }

    // Apply HP and QP costs.
    decrementKiPoints(result.kiCost);
    decrementHitPoints(result.damageRemaining);

    calculateAllStats();
    renderAllStats();

    // Generate combat log output.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    const damageTypeName =
        damageSelect.options[damageSelect.selectedIndex].text;

    printCombatLog(
        `${characterName} defends against ` +
        `${incomingDamage} points of ${damageTypeName} damage. ` +
        `Damage resistance negates ${result.damageResisted} damage. ` +
        `Ki Defense absorbs ${result.damageAbsorbed} damage ` +
        `at a cost of ${result.kiCost} QP. ` +
        `${characterName} loses ${result.damageRemaining} HP.`
    );
}


function resolveKiDefense(
    incomingDamage,
    damageType,
    qpLimit = null
) {
    // Validate incoming damage.
    if (!Number.isInteger(incomingDamage) || incomingDamage < 0) {
        return {
            valid: false,
            message: "Invalid incoming damage amount."
        };
    }

    // Determine QP cost per point of damage absorbed.
    const costRate = calculateKiDefenseCostRate(damageType);

    if (!Number.isFinite(costRate) || costRate <= 0) {
        return {
            valid: false,
            message: "Invalid damage type or defense cost rate."
        };
    }

    // Determine available QP.
    let availableQP = Math.max(
        0,
        characterState.baseStats.currentQP
    );

    // Apply optional QP expenditure limit.
    if (qpLimit !== null) {
        if (!Number.isInteger(qpLimit) || qpLimit < 0) {
            return {
                valid: false,
                message: "Invalid QP expenditure limit."
            };
        }

        availableQP = Math.min(availableQP, qpLimit);
    }

    // Apply passive damage resistance first.
    const applicableDR = calculateApplicableDR(damageType);

    const damageResisted = Math.min(
        incomingDamage,
        applicableDR
    );

    const damageAfterDR = incomingDamage - damageResisted;

    // Determine how much remaining damage ki can absorb.
    const maxAbsorbableDamage = Math.floor(
        availableQP / costRate
    );

    const damageAbsorbed = Math.min(
        damageAfterDR,
        maxAbsorbableDamage
    );

    const kiCost = Math.floor(
        damageAbsorbed * costRate
    );

    const damageRemaining =
        damageAfterDR - damageAbsorbed;

    return {
        valid: true,
        incomingDamage,
        damageType,
        costRate,
        damageResisted,
        damageAbsorbed,
        damageBlocked: damageResisted + damageAbsorbed,
        kiCost,
        damageRemaining
    };
}

// ======================================================
// ENHANCED MOVEMENT
// ======================================================

function handleEnhancedMovement() {
    const movementType =
        document.getElementById("enhmoveList").value;

    const distance = Number(
        document.getElementById("enhmoveAmount").value
    );

    // Recovery does not require a distance input.
    if (movementType !== "recovery") {
        if (!Number.isInteger(distance) ||
            distance < 5 ||
            distance % 5 !== 0) {

            printCombatLog(
                "Choose a valid movement distance in increments of 5 feet."
            );
            return;
        }
    }

    switch (movementType) {
        case "boost":
            resolveBoost(distance);
            break;

        case "stepAction":
            resolveStep(distance, false);
            break;

        case "stepReaction":
            resolveStep(distance, true);
            break;

        case "evadeGround":
            resolveEvade(distance, false);
            break;

        case "evadeFlight":
            resolveEvade(distance, true);
            break;

        case "recovery":
            resolveRecovery();
            break;

        case "instantTransmission":
            resolveInstantTransmission(distance, false);
            break;

        case "instantTransmissionFullRound":
            resolveInstantTransmission(distance, true);
            break;

        default:
            printCombatLog("Choose a valid movement type.");
    }
}

function resolveStep(distance, isReaction) {
    // Validate access to Step.
    if (characterState.calculatedStats.level < 5) {
        printCombatLog("Step requires a minimum level of 5!");
        return;
    }

    // Validate movement distance.
    if (distance > characterState.calculatedStats.maxStepDistance) {
        printCombatLog(
            "Your maximum Step distance is " +
            characterState.calculatedStats.maxStepDistance + " feet!"
        );
        return;
    }

    // Calculate and validate ki cost.
    const kiCost = calculateStepCost(distance);

    if (characterState.baseStats.currentQP < kiCost) {
        printCombatLog("Not enough ki points to Step!");
        return;
    }

    // Roll psychic perception.
    const perceptionRoll = rollPsychicPerception();

    // Expend ki points.
    decrementKiPoints(kiCost);
    calculateAllStats();
    renderAllStats();

    // Generate combat log output.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    const actionText = isReaction
        ? "a reaction"
        : "an action";

    printCombatLog(
        characterName + " uses " + actionText +
        " to Step " + distance + " feet, expending " +
        kiCost + " ki points. Psychic perception roll: " +
        perceptionRoll + "."
    );
}

function resolveEvade(distance, isFlying) {
    const speed = isFlying
        ? characterState.calculatedStats.flightSpeed
        : characterState.calculatedStats.groundSpeed;

    const maxDistance = Math.min(speed / 2, 50);

    // Validate movement distance.
    if (distance < 10) {
        printCombatLog(
            "You must move at least 10 feet to Evade!"
        );
        return;
    }

    if (distance > maxDistance) {
        printCombatLog(
            "Your maximum Evade distance is " +
            maxDistance + " feet!"
        );
        return;
    }

    // Calculate and validate ki cost.
    const kiCost = distance / 10 * 2;

    if (characterState.baseStats.currentQP < kiCost) {
        printCombatLog("Not enough ki points to Evade!");
        return;
    }

    // Expend ki points.
    decrementKiPoints(kiCost);
    calculateAllStats();
    renderAllStats();

    // Generate combat log output.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    const movementText = isFlying
        ? "using flight"
        : "using enhanced ground movement";

    printCombatLog(
        characterName + " uses a reaction to Evade " +
        distance + " feet " + movementText +
        ", expending " + kiCost +
        " ki points. The incoming attack has disadvantage."
    );
}

function resolveRecovery() {
    const maxDistance = Math.min(
        characterState.calculatedStats.flightSpeed / 2,
        50
    );

    const kiCost = 5;

    // Validate available ki points.
    if (characterState.baseStats.currentQP < kiCost) {
        printCombatLog(
            "Not enough ki points to use Recovery!"
        );
        return;
    }

    // Expend ki points.
    decrementKiPoints(kiCost);
    calculateAllStats();
    renderAllStats();

    // Generate combat log output.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    printCombatLog(
        characterName + " uses a reaction and expends " +
        kiCost + " ki points to cancel up to " +
        maxDistance + " feet of aerial knockback."
    );
}

document.getElementById("enhMoveButton")
    .addEventListener("click", handleEnhancedMovement);

document.getElementById("enhmoveList")
    .addEventListener("change", function () {
        document.getElementById("enhmoveAmount").disabled =
            this.value === "recovery";
    });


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

function calculateKiRegenerationRates() {
    let actionRate = 15;
    let fullRoundRate = 75;

    // Rooted to the Earth with Earth magic proficiency.
    if (characterState.specialConditions.rootedToEarth &&
        characterState.selectedAbilities.techniqueEarthMagic) {

        actionRate += 5;
        fullRoundRate += 15;
    }

    // Transformation regeneration bonuses.
    actionRate +=
        characterState.transformationBonuses.bonusKiRegenPerAction || 0;

    fullRoundRate +=
        characterState.transformationBonuses.bonusKiRegenPerRound || 0;

    return { actionRate, fullRoundRate };
}

function calculateKiRecovery(selection) {
    const rates = calculateKiRegenerationRates();

    let recoveryRate;

    if (selection === "fullRound") {
        recoveryRate = rates.fullRoundRate;
    } else {
        const numActions = Number(selection);

        if (!Number.isInteger(numActions) || numActions < 1) {
            return 0;
        }

        recoveryRate = rates.actionRate * numActions;
    }

    return Math.floor(characterState.calculatedStats.maxQP * recoveryRate);
}

function handleChargeKi() {
    const selection = document.getElementById("powerupList").value;
    const baseActions = calculateBaseActionsPerRound();
    const rates = calculateKiRegenerationRates();

    let recoveryRate;
    let actionText;

    // Determine regeneration rate and validate action expenditure.
    if (selection === "fullRound") {
        recoveryRate = rates.fullRoundRate;
        actionText = "a full round";
    } else {
        const numActions = Number(selection);

        if (!Number.isInteger(numActions) || numActions < 1) {
            printCombatLog("Choose a valid number of actions.");
            return;
        }

        if (numActions > baseActions) {
            printCombatLog(
                "You cannot use that many actions to charge ki!"
            );
            return;
        }

        recoveryRate = rates.actionRate * numActions;

        actionText = numActions === 1
            ? "1 action"
            : numActions + " actions";
    }

    // Calculate potential ki recovery.
    const potentialRecovery = Math.floor(
        characterState.calculatedStats.maxQP * recoveryRate / 100
    );

    // Determine how much ki can actually be restored.
    const missingQP = Math.max(
        0,
        characterState.calculatedStats.maxQP - characterState.baseStats.currentQP
    );

    if (missingQP === 0) {
        printCombatLog("Your ki points are already full!");
        return;
    }

    const actualRecovery = Math.min(
        potentialRecovery,
        missingQP
    );

    // Restore ki points and update displayed stats.
    incrementKiPoints(actualRecovery);
    calculateAllStats();
    renderAllStats();

    // Generate combat log output.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    printCombatLog(
        characterName + " powers up using " + actionText +
        ", recovering " + actualRecovery + " ki points."
    );
}

function calculateBaseActionsPerRound() {
    const level = characterState.calculatedStats.level;

    let actions = 1;

    if (level >= 7) {
        actions++;
    }

    if (level >= 18) {
        actions++;
    }

    return actions;
}

document.getElementById("chargeKiButton")
    .addEventListener("click", handleChargeKi);


const beamContestTypes = {
    beam: {
        superBeam: false,
        extraEffort: 0
    },
    beamEE1: {
        superBeam: false,
        extraEffort: 1
    },
    beamEE2: {
        superBeam: false,
        extraEffort: 2
    },
    beamEE3: {
        superBeam: false,
        extraEffort: 3
    },
    superBeam: {
        superBeam: true,
        extraEffort: 0
    },
    superBeamEE: {
        superBeam: true,
        extraEffort: 1
    }
};

function handleBeamContest() {
    // Retrieve the selected beam type and number of ki dice.
    const beamType =
        document.getElementById("beamcontestList").value;

    const numKiDice = Number(
        document.getElementById("beamContestKiDice").value
    );

    const config = beamContestTypes[beamType];

    // Validate inputs.
    if (!config) {
        printCombatLog("Choose a valid beam attack type.");
        return;
    }

    if (!Number.isInteger(numKiDice) || numKiDice < 1) {
        printCombatLog("Choose a valid number of ki dice.");
        return;
    }

    if (numKiDice > characterState.calculatedStats.maxKiDice) {
        printCombatLog(
            "That's more ki dice than you are able to use in a beam contest!"
        );
        return;
    }

    // Validate required abilities.
    if (config.superBeam &&
        !characterState.selectedAbilities.superBeamAttack) {

        printCombatLog(
            "You have not learned Super Beam Attack!"
        );
        return;
    }

    if (config.extraEffort > 0 &&
        !characterState.selectedAbilities.featExtraEffort) {

        printCombatLog(
            "You do not have the Extra Effort feat!"
        );
        return;
    }

    // Determine the ki cost per die.
    let kiCostPerDie = 2;

    if (config.superBeam) {
    kiCostPerDie = (
        characterState.specialConditions.rootedToEarth &&
        characterState.selectedAbilities.techniqueEarthMagic
    ) ? 1.5 : 2.5;
}

    const kiCost = Math.floor(numKiDice * kiCostPerDie);

    // Validate available ki points.
    if (characterState.baseStats.currentQP < kiCost) {
        printCombatLog(
            "Not enough ki points for this beam contest!"
        );
        return;
    }

    // Determine the initial special bonus.
    let specialBonus = config.superBeam ? 2 : 0;
    let extraEffortText = "";

    // Resolve Extra Effort, if applicable.
    if (config.extraEffort > 0) {
        const extraEffortDCs = {
            1: 10,
            2: 12,
            3: 15
        };

        const dc = extraEffortDCs[config.extraEffort];
        const hpCost = config.extraEffort * 4;

        // Automatically use the higher saving throw.
        const useConstitution =
            characterState.calculatedStats.ConstitutionST >=
            characterState.calculatedStats.WisdomST;

        const saveModifier = useConstitution
            ? characterState.calculatedStats.ConstitutionST
            : characterState.calculatedStats.WisdomST;

        const saveName = useConstitution
            ? "Constitution"
            : "Will";

        const saveRoll = rollD20 + saveModifier;

        // HP is expended regardless of success.
        decrementHitPoints(hpCost);

        if (saveRoll >= dc) {
            specialBonus += config.extraEffort;

            extraEffortText =
                " Extra Effort succeeds (" +
                saveName + " save: " + saveRoll +
                " vs. DC " + dc + "), granting +" +
                config.extraEffort +
                " at a cost of " + hpCost + " HP.";
        } else {
            extraEffortText =
                " Extra Effort fails (" +
                saveName + " save: " + saveRoll +
                " vs. DC " + dc + "). The character loses " +
                hpCost + " HP without gaining the bonus.";
        }
    }

    // Cap the combined special bonus at +3.
    specialBonus = Math.min(specialBonus, 3);

    // Calculate the beam contest roll.
    const contestRoll =
        rollD20() +
        numKiDice +
        getAbilityModifier("constitution") +
        getBaseAbilityModifier("wisdom") +
        getBaseAbilityModifier("charisma") +    // Use base wis and cha because transformation already gives extra dice and more qp
        specialBonus;

    // Expend ki points.
    decrementKiPoints(kiCost);

    // Update calculated and displayed stats.
    calculateAllStats();
    renderAllStats();

    let beamDamage = rollDice(numKiDice, 10, getAbilityModifier("wisdom") + getAbilityModifier("charisma")); // These should use transformed wis and cha though
    
    if (config.superBeam)  {
        beamDamage = rollDice(numKiDice, 12, getAbilityModifier("wisdom") + getAbilityModifier("charisma"));
    }

    // Generate combat log output.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    const attackName = config.superBeam
        ? "Super Beam Attack"
        : "Beam Attack";

    printCombatLog(
        characterName + " participates in a beam contest using " +
        attackName + " with " + numKiDice + " ki dice, rolling " +
        contestRoll + " and expending " + kiCost + " ki points." +
        extraEffortText + 
        " If this roll is the third consecutive win, it does " + 
        beamDamage + " points of energy damage."
    );
}

document.getElementById("beamAttackContestButton")
    .addEventListener("click", handleBeamContest);


function calculateStepStats() {
    const level = characterState.calculatedStats.level;

    characterState.calculatedStats.maxStepDistance = 0;
    characterState.calculatedStats.stepCostPer5ft = 0;

    // Step becomes available at level 5.
    if (level < 5) {
        return;
    }

    // Determine base Step progression.
    for (const entry of window.stepProgression) {
        if (level >= entry.minimumLevel) {
            characterState.calculatedStats.maxStepDistance =
                entry.maxDistance;

            characterState.calculatedStats.stepCostPer5ft =
                entry.qpCostper5ft;
        } else {
            break;
        }
    }

    // Apply transformation bonuses.
    characterState.calculatedStats.maxStepDistance +=
        characterState.transformationBonuses.bonusStepDistance || 0;

}

function calculateStepCost(distance) {
    return Math.ceil(distance / 5) *
        characterState.calculatedStats.stepCostPer5ft;
}

function calculateMaxEvadeDistance(speed) {
    return Math.min(speed / 2, 50);
}

function calculateMaxRecoveryDistance() {
    return Math.min(characterState.calculatedStats.flightSpeed / 2, 50);
}

function getUntransformedAbilityModifier(attribute) {
    const actualAttribute = {
        strength: characterState.calculatedStats.actualStrength,
        dexterity: characterState.calculatedStats.actualDexterity,
        constitution: characterState.calculatedStats.actualConstitution,
        intelligence: characterState.calculatedStats.actualIntelligence,
        wisdom: characterState.calculatedStats.actualWisdom,
        charisma: characterState.calculatedStats.actualCharisma
    };

    const score = actualAttribute[attribute] -
        (characterState.transformationBonuses[attribute] || 0);

    return Math.floor((score - 10) / 2);
}

function rollPsychicPerception() {
    return rollD20() +
        characterState.calculatedStats.combatProficiencyBonus +
        getUntransformedAbilityModifier("wisdom");
}

function resolveBoost(distance) {
    // Determine maximum additional flight distance.
    const flightSpeed = characterState.calculatedStats.flightSpeed;
    const maxBoostDistance = flightSpeed;

    // Validate movement distance.
    if (distance > maxBoostDistance) {
        printCombatLog(
            "Your maximum additional Boost distance is " +
            maxBoostDistance + " feet!"
        );
        return;
    }

    // Calculate and validate ki cost.
    const kiCost = Math.ceil(distance / 50);

    if (characterState.baseStats.currentQP < kiCost) {
        printCombatLog("Not enough ki points to Boost!");
        return;
    }

    // Expend ki points.
    decrementKiPoints(kiCost);
    calculateAllStats();
    renderAllStats();

    // Generate combat log output.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    printCombatLog(
        characterName + " boosts an additional " +
        distance + " feet, expending " + kiCost +
        " ki points for a total flight distance of " +
        (flightSpeed + distance) + " feet."
    );
}

function resolveInstantTransmission(distance, isFullRound) {
    // Validate access to Instant Transmission.
    if (!characterState.selectedAbilities.instantTransmission) {
        printCombatLog(
            "You have not learned Instant Transmission!"
        );
        return;
    }

    // Validate action expenditure.
    if (!isFullRound &&
        characterState.calculatedStats.actionsPerRound < 2) {

        printCombatLog(
            "You must use a full round action for Instant Transmission!"
        );
        return;
    }

    // Determine maximum teleportation distance.
    const maxDistance =
       characterState.calculatedStats.maxStepDistance * 3;

    if (distance > maxDistance) {
        printCombatLog(
            "Your maximum Instant Transmission distance is " +
            maxDistance + " feet!"
        );
        return;
    }

    // Calculate and validate ki cost.
    const kiCost = calculateStepCost(distance);

    if (characterState.baseStats.currentQP < kiCost) {
        printCombatLog(
            "Not enough ki points to use Instant Transmission!"
        );
        return;
    }

    // Resolve concentration check.
    const concentrationDC = 15;
    const concentrationRoll = rollConcentrationCheck();
    const success = concentrationRoll >= concentrationDC;

    // Expend ki points regardless of success.
    decrementKiPoints(kiCost);
    calculateAllStats();
    renderAllStats();

    // Generate combat log output.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    const actionText = isFullRound
        ? "a full round"
        : "two actions";

    let logMessage =
        characterName + " uses " + actionText +
        " to attempt Instant Transmission over a distance of " +
        distance + " feet, expending " +
        kiCost + " ki points. Concentration check: " +
        concentrationRoll + " vs. DC " + concentrationDC + ". ";

    if (success) {
        logMessage += "Instant Transmission succeeds!";
    } else {
        logMessage +=
            "Instant Transmission fails, but the ki points are still expended.";
    }

    printCombatLog(logMessage);
}

function rollConcentrationCheck(extraEffortBonus = 0) {
    const rank =
        characterState.skillProficiencies.concentration || 0;

    const proficiencyMultipliers = [0, 1, 1.5, 2];

    const proficiencyBonus = Math.floor(
        characterState.calculatedStats.proficiencyBonus *
        proficiencyMultipliers[rank]
    );

    return rollD20() +
        proficiencyBonus +
        getUntransformedAbilityModifier("wisdom") +
        extraEffortBonus;
}

document.getElementById("defendButton")
    .addEventListener("click", handleKiDefense);


function resolveKiDefense(
    incomingDamage,
    damageType,
    qpLimit = null
) {
    // Validate incoming damage.
    if (!Number.isInteger(incomingDamage) || incomingDamage < 0) {
        return {
            valid: false,
            message: "Invalid incoming damage amount."
        };
    }

    // Determine QP cost per point of damage absorbed.
    const costRate = calculateKiDefenseCostRate(damageType);

    if (!Number.isFinite(costRate) || costRate <= 0) {
        return {
            valid: false,
            message: "Invalid damage type or defense cost rate."
        };
    }

    // Determine available QP.
    let availableQP = Math.max(
        0,
        characterState.baseStats.currentQP
    );

    // Apply optional QP expenditure limit.
    if (qpLimit !== null) {
        if (!Number.isInteger(qpLimit) || qpLimit < 0) {
            return {
                valid: false,
                message: "Invalid QP expenditure limit."
            };
        }

        availableQP = Math.min(availableQP, qpLimit);
    }

    // Apply passive damage resistance first.
    const applicableDR = calculateApplicableDR(damageType);

    const damageResisted = Math.min(
        incomingDamage,
        applicableDR
    );

    const damageAfterDR = incomingDamage - damageResisted;

    // Determine how much remaining damage ki can absorb.
    const maxAbsorbableDamage = Math.floor(
        availableQP / costRate
    );

    const damageAbsorbed = Math.min(
        damageAfterDR,
        maxAbsorbableDamage
    );

    const kiCost = Math.floor(
        damageAbsorbed * costRate
    );

    const damageRemaining =
        damageAfterDR - damageAbsorbed;

    return {
        valid: true,
        incomingDamage,
        damageType,
        costRate,
        damageResisted,
        damageAbsorbed,
        damageBlocked: damageResisted + damageAbsorbed,
        kiCost,
        damageRemaining
    };
}

function calculateApplicableDR(damageType) {
    const physicalDamageTypes = [
        "bludgeoning",
        "piercing",
        "slashing",
        "ballistic",
        "unarmedDRPenetration"
    ];

    if (!physicalDamageTypes.includes(damageType)) {
        return 0;
    }

    let dr = characterState.calculatedStats.damageResistance;

    if (damageType === "unarmedDRPenetration") {
        dr = Math.floor(dr / 2);
    }

    return dr;
}

function calculateKiDefenseCostRate(damageType) {
    const abilities = characterState.selectedAbilities;

    switch (damageType) {
        case "bludgeoning":
        case "slashing":
        case "ballistic":
        case "sonic":
        case "cold":
        case "unarmedDRPenetration":
            return 1;

        case "piercing":
        case "energy":
            return 2;

        case "fire":
            return abilities.techniqueFireMagic ? 0.2 : 1;

        case "laser":
            return abilities.techniqueAirMagic &&
                   abilities.techniqueFireMagic
                ? 0.5
                : 4;

        case "acid":
            return abilities.techniqueEarthMagic ? 0.5 : 4;

        case "electricity":
            return abilities.techniqueAirMagic ? 0.5 : 4;

        case "specialBeamCannon":
            return 4;

        default:
            return null;
    }
}

function calculateApplicableDR(damageType) {
    const physicalDamageTypes = [
        "bludgeoning",
        "piercing",
        "slashing",
        "ballistic",
        "unarmedDRPenetration"
    ];

    if (!physicalDamageTypes.includes(damageType)) {
        return 0;
    }

    let dr = characterState.calculatedStats.damageResistance;

    if (damageType === "unarmedDRPenetration") {
        dr = Math.floor(dr / 2);
    }

    return dr;
}

document.getElementById("defendButton")
    .addEventListener("click", handleKiDefense);

function calculateSavingThrowModifier(saveType) {
    const pb = characterState.calculatedStats.proficiencyBonus;
    const al = characterState.calculatedStats.adjustedLevel;
    const dodge = characterState.calculatedStats.dodgeACBonus;

    switch (saveType) {
        case "strength":
            return pb +
                getAbilityModifier("strength") + al;

        case "dexterity":
            return pb +
                getAbilityModifier("dexterity") + dodge;

        case "dexterityWis":
            return pb +
                getAbilityModifier("dexterity") + dodge +
                getAbilityModifier("wisdom");

        case "constitution":
            return pb +
                getAbilityModifier("constitution");

        case "constitutionHalfAL":
            return pb +
                getAbilityModifier("constitution") +
                Math.floor(al / 2);

        case "constitutionAL":
            return pb +
                getAbilityModifier("constitution") + al;

        case "intelligence":
            return pb +
                getAbilityModifier("intelligence");

        case "wisdom":
            return pb +
                getAbilityModifier("wisdom");

        case "charisma":
            return pb +
                getAbilityModifier("charisma");

        default:
            return null;
    }
}

function handleCommonRoll() {
    // Retrieve selected roll type.
    const rollSelect =
        document.getElementById("commonRollsList");

    const rollType = rollSelect.value;

    const rollName =
        rollSelect.options[rollSelect.selectedIndex].text;

    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    let result;

    // Resolve psychic perception separately.
    if (rollType === "psychicPerception") {
        result = rollPsychicPerception();
    } else {
        // Determine applicable saving throw modifier.
        const modifier =
            calculateSavingThrowModifier(rollType);

        if (modifier === null) {
            printCombatLog("Choose a valid roll type.");
            return;
        }

        // Roll saving throw.
        result = rollD20() + modifier;

        // TODO: Apply Extra Effort where applicable.
    }

    // Generate combat log output.
    printCombatLog(
        characterName + " rolls " + result +
        " for " + rollName + "."
    );
}

document.getElementById("commonRollsButton")
    .addEventListener("click", handleCommonRoll);
    
function handleDetonation() {
    // Retrieve detonation statistics.
    const radius = Number(
        document.getElementById("detonationRadius").value
    );

    const centerDamage = Number(
        document.getElementById("detonationDamage").value
    );

    const targetDistance = Number(
        document.getElementById("detonationTargetDistance").value
    );

    // Validate inputs.
    if (!Number.isInteger(radius) || radius <= 0) {
        printCombatLog("Choose a valid blast radius.");
        return;
    }

    if (!Number.isInteger(centerDamage) || centerDamage < 0) {
        printCombatLog("Choose a valid detonation damage amount.");
        return;
    }

    if (!Number.isInteger(targetDistance) || targetDistance < 0) {
        printCombatLog("Choose a valid target distance.");
        return;
    }

    // Determine whether the target is within the blast.
    if (targetDistance >= radius) {
        printCombatLog(
            "The target sustains no damage or knockback " +
            "from the detonation."
        );
        return;
    }

    // Calculate damage based on distance from center.
    const distanceToEdge = radius - targetDistance;

    const damage = Math.floor(
        centerDamage * distanceToEdge / radius
    );

    // Calculate knockback distance.
    const knockback = distanceToEdge * 3;

    // Generate combat log output.
    printCombatLog(
        "A ki blast detonates with a radius of " +
        radius + " feet and " + centerDamage +
        " damage at its center. A target " +
        targetDistance + " feet from the center sustains " +
        damage + " points of damage and " +
        knockback + " feet of knockback."
    );
}

document.getElementById("detonationButton")
    .addEventListener("click", handleDetonation);


function handleKnockbackDamage() {
    // Retrieve knockback distance and collision surface.
    const distance = Number(
        document.getElementById("knockbackDistance").value
    );

    const surfaceSelect =
        document.getElementById("knockbackSurface");

    const surface = surfaceSelect.value;

    // Validate knockback distance.
    if (!Number.isInteger(distance) || distance < 0) {
        printCombatLog("Choose a valid knockback distance.");
        return;
    }

    // Determine damage dice type.
    const damageDiceTypes = {
        rockSteelStone: 12,
        dirt: 8,
        other: 10
    };

    const dieSize = damageDiceTypes[surface];

    if (!dieSize) {
        printCombatLog("Choose a valid collision surface.");
        return;
    }

    // Determine number of damage dice.
    const numDamageDice = Math.floor(distance / 10);

    if (numDamageDice < 1) {
        printCombatLog(
            "The collision causes no knockback damage."
        );
        return;
    }

    // Roll collision damage.
    const damage = rollDice(numDamageDice, dieSize);

    // Determine constitution saving throw DC.
    const saveDC = 15 + numDamageDice;

    // Roll constitution saving throw with half adjusted level.
    const saveRoll = rollD20() +
        calculateSavingThrowModifier("constitutionHalfAL");

    // Determine potential stun duration.
    const saveSuccess = saveRoll >= saveDC;

    let stunText = "";

    if (saveSuccess) {
        stunText =
            " The constitution saving throw succeeds.";
    } else {
        const stunDuration = Math.max(
            1,
            rollDice(1, 4) - 1
        );

        stunText =
            " If the character sustains damage, they are " +
            "stunned for " + stunDuration +
            (stunDuration === 1 ? " round." : " rounds.");
    }

    // Generate combat log output.
    const characterName =
        document.getElementById("characterName")?.value ||
        "The character";

    const surfaceName =
        surfaceSelect.options[
            surfaceSelect.selectedIndex
        ].text;

    printCombatLog(
        characterName + " is knocked back " +
        distance + " feet into " + surfaceName +
        ", taking " + damage + " points of collision damage (" +
        numDamageDice + "d" + dieSize + "). " +
        "Constitution saving throw: " +
        saveRoll + " vs. DC " + saveDC + "." +
        stunText
    );
}    

document.getElementById("knockbackButton")
    .addEventListener("click", handleKnockbackDamage);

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
