// #region Abilities 

window.abilities = [
    {
        // TO DO: Resume here, change effects for abilities not including the ones i already did
        id: "chin",
        name: "Chin",
        category: "Feats and Upgrades",
        description: "Thanks to sparring a lot you are more resistant to being knocked out. Get a +2 bonus to strength saving throws to avoid being knocked out but at the cost of -1 to intelligence. You can take this a second time for an additional +1 bonus to the saving throw and -1 to intelligence. After that excessive sparring can still damage your brain but will not help you resist being knocked out.",
        levelRequirement: 3,
        prerequisites: [],
        effects: []
    },
    {
        id: "counterpuncher",
        name: "Counterpuncher",
        category: "Feats and Upgrades",
        description: "Requires at least 13 dexterity and being as tall or taller than your opponent and only applicable for martial artists/monks or those with the brawler feat (or boxers). When you get off a counterattack with an unarmed strike against an unarmed opponent, it has advantage.",
        levelRequirement: 3,
        prerequisites: [],
        effects: []
    },
    {
        id: "brawler",
        name: "Brawler",
        category: "Feats and Upgrades",
        description: "Gain unarmed strike proficiency for non-martial artists and non-monks. Base damage is 1d4-1 and you add str modifier to damage. Only martial arts specialists can use dexterity instead of strength for the attack roll. Without this feat non-supers or non-martial artists/monks do not get their proficiency bonus when using unarmed strikes.",
        levelRequirement: 3,
        prerequisites: [],
        effects: []
    },
    {
        id: "wrestlergrappler",
        name: "Wrestler/Grappler",
        category: "Feats and Upgrades",
        description: "Gain grappling proficiency for non-martial artists and non-monks (uses strength). Your melee touch attack to initiate a grapple benefits from your proficiency bonus and your strength, and grapple checks also benefit from your proficiency bonus. Resisting a grapple is possible with athletics or acrobatics. You can put someone to sleep with three consecutive successful grapple checks. You can do a takedown to initiate a grapple which triggers an opportunity attack, but the opportunity attack has disadvantage if you have this feat.",
        levelRequirement: 3,
        prerequisites: [],
        effects: []
    },
    {
        id: "jiujitsuexpert",
        name: "Jiu Jitsu Expert",
        category: "Feats and Upgrades",
        description: "Requires at least intelligence or dexterity 13. When grappling, you can force an opponent to submit or damage a joint with two consecutive successful grapple checks (see grappling in the martial artist class description for more information). If you grab an opponent as part of a reaction to an attack that misses your touch ac by 5 or more, you can throw them to the ground (requires winning an opposed attack roll) and they take 1d6 + str damage and are rendered prone unless they make a successful DC 15 acrobatics check. If you grab an opponent who attacked you with a melee weapon, you can disarm them (requires winning an opposed attack roll with the defender at -4) or throw them (requires winning an opposed attack roll) and then disable an arm or wrist (requires winning an opposed attack roll at -4). If already proficient in Jiu Jitsu (i.e. martial artist or monk class), this feat gives you a +4 to all Jiu Jitsu related checks.",
        levelRequirement: 3,
        prerequisites: [],
        effects: []
    },
    {
        id: "fortuneteller",
        name: "Fortune Teller",
        category: "Feats and Upgrades",
        description: "Requires witch or channeler class level 3 or higher, divination skill proficiency, and at least wisdom 13 or higher. You can choose to take 10 when using the divination skill.",
        levelRequirement: 3,
        prerequisites: [],
        stateKey: "featFortuneTeller",
        stateValue: true,
        effects: []
    },
    {
        id: "extraeffort",
        name: "Extra Effort",
        category: "Feats and Upgrades",
        description: "Requires at least wisdom 13 and constitution 13. You can get a bonus to any roll involving intense physical or psychic effort, such a strength check or a beam contest. Make a constitution or wisdom saving throw prior to rolling: DC 10 to gain +1 to the roll but lose 2 hp, DC 12 to gain +2 to the roll but lose 4 hp; DC 15 to gain +3 to the roll but lose 6 hp. For supers, the hp damage is doubled since powers don't protect against damage of this type and supers get extra hp per level. If you fail the saving throw, you lose the hit points and don't get any bonus to your roll. You can use this ability once per day plus an additional number of uses equal to the higher of your wisdom and constitution modifiers (before adjusting for active transformations). You can't use this with super beam attack to get more than a +3 to a beam contest roll.",
        levelRequirement: 3,
        prerequisites: [],
        effects: [],
        stateKey: "featExtraEffort",
        stateValue: true,
    },
    {
        id: "strengthupgrade",
        name: "+1 Strength",
        category: "Feats and Upgrades",
        description: "Get a permanent +1 upgrade to your strength attribute.",
        levelRequirement: 3,
        prerequisites: [],   
        stateKey: "upgradesStrength",
        stateValue: 1,
        effects: [
            {
                type: "attributeBonus",
                attribute: "strength",
                value: 1
            }
        ]
    },
    {
        id: "dexterityupgrade",
        name: "+1 Dexterity",
        category: "Feats and Upgrades",
        description: "Get a permanent +1 upgrade to your dexterity attribute.",
        levelRequirement: 3,
        prerequisites: [],
        effects: [
            {
                type: "attributeBonus",
                attribute: "dexterity",
                value: 1
            }
        ]
    },
    {
        id: "constitutionupgrade",
        name: "+1 Constitution",
        category: "Feats and Upgrades",
        description: "Get a permanent +1 upgrade to your constitution attribute.",
        levelRequirement: 3,
        prerequisites: [],
        effects: [
            {
                type: "attributeBonus",
                attribute: "constitution",
                value: 1
            }
        ]
    },
    {
        id: "intelligenceupgrade",
        name: "+1 Intelligence",
        category: "Feats and Upgrades",
        description: "Get a permanent +1 upgrade to your intelligence attribute.",
        levelRequirement: 3,
        prerequisites: [],
        effects: [
            {
                type: "attributeBonus",
                attribute: "intelligence",
                value: 1
            }
        ]    
    },
    {
        id: "wisdomupgrade",
        name: "+1 Wisdom",
        category: "Feats and Upgrades",
        description: "Get a permanent +1 upgrade to your wisdom attribute.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [
            {
                type: "attributeBonus",
                attribute: "wisdom",
                value: 1
            }
        ]
    },
    {
        id: "charismaupgrade",
        name: "+1 Charisma",
        category: "Feats and Upgrades",
        description: "Get a permanent +1 upgrade to your charisma attribute.",
        levelRequirement: 3,
        prerequisites: [],
        effects: [
            {
                type: "attributeBonus",
                attribute: "charisma",
                value: 1
            }
        ]
    },
    {
        id: "learntwoskills",
        name: "Learn Two Skills",
        category: "Feats and Upgrades",
        description: "Gain proficiency in two skills. These are in addition to the proficiencies you gain at level 1 from your class and intelligence modifier",
        levelRequirement: 3,
        prerequisites: [],
        effects: 
        {
            type: "",
            attribute: "",
            value: 0
        }
    },
    {
        id: "athlete_brawler",
        name: "Athlete (Boxer)",
        category: "Backgrounds",
        description: "Get athletics proficiency. You get +1 to a physical attribute and can take an athletics related feat such as brawler or wrestler/ grappler. You can get one attribute bonus and one feat, two feats, or two attribute bonuses. Athlete (Boxer) grants Brawler skill proficiency and a +1 strength bonus.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "athletics"
            },
            {
                type: "bonusFeat",
                skillId: "brawler"
            },
            {
                type: "attributeBonus",
                attribute: "strength",
                value: 1
            }
        ]
    },
    {
        id: "athlete_wreslter",
        name: "Athlete (Wrestler)",
        category: "Backgrounds",
        description: "Get athletics proficiency. You get +1 to a physical attribute and can take an athletics related feat such as brawler or wrestler/ grappler. You can get one attribute bonus and one feat, two feats, or two attribute bonuses. Athlete (Wrestler) grants Wrestler/Grappler skill proficiency and a +1 strength bonus.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "athletics"
            },
            {
                type: "bonusFeat",
                skillId: "wrestler_grappler"
            },
            {
                type: "attributeBonus",
                attribute: "strength",
                value: 1
            }
        ]
    },
    {
        id: "athlete_mma",
        name: "Athlete (MMA)",
        category: "Backgrounds",
        description: "Get athletics proficiency. You get +1 to a physical attribute and can take an athletics related feat such as brawler or wrestler/ grappler. You can get one attribute bonus and one feat, two feats, or two attribute bonuses. Athlete (MMA) grants the Wrestler/Grappler and Brawler skill proficiencies.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [ 
            {
                type: "skillProficiency",
                skillId: "athletics"
            },
            {
                type: "bonusFeat",
                skillId: "wrestler_grappler"
            },
            {
                type: "bonusFeat",
                skillId: "brawler"
            }
        ]
    },
    {
        id: "athlete_strong",
        name: "Athlete (Strong)",
        category: "Backgrounds",
        description: "Get athletics proficiency. You get +1 to a physical attribute and can take an athletics related feat such as brawler or wrestler/ grappler. You can get one attribute bonus and one feat, two feats, or two attribute bonuses. Athlete (Strong) grants +2 strength.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "athletics"
            },
            {
                type: "attributeBonus",
                attribute: "strength",
                value: 2
            }
        ]
    },
    {
        id: "athlete_quick",
        name: "Athlete (Quick)",
        category: "Backgrounds",
        description: "Get athletics proficiency. You get +1 to a physical attribute and can take an athletics related feat such as brawler or wrestler/ grappler. You can get one attribute bonus and one feat, two feats, or two attribute bonuses. Athlete (Quick) grants +2 dexterity.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [ 
            {
                type: "skillProficiency",
                skillId: "athletics"
            },
            {
                type: "attributeBonus",
                attribute: "dexterity",
                value: 2
            }
        ]
    },
    {
        id: "athlete_endurance",
        name: "Athlete (Endurance)",
        category: "Backgrounds",
        description: "Get athletics proficiency. You get +1 to a physical attribute and can take an athletics related feat such as brawler or wrestler/ grappler. You can get one attribute bonus and one feat, two feats, or two attribute bonuses. Athlete (Endurance) grants +2 constitution.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "athletics"
            },
            {
                type: "attributeBonus",
                attribute: "constitution",
                value: 2
            }
        ]
    },
    {
        id: "athlete_tough",
        name: "Athlete (Tough)",
        category: "Backgrounds",
        description: "Get athletics proficiency. You get +1 to a physical attribute and can take an athletics related feat such as brawler or wrestler/ grappler. You can get one attribute bonus and one feat, two feats, or two attribute bonuses. Athlete (Tough) grants +1 strength and +1 constitution.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "athletics"
            },
            {
                type: "attributeBonus",
                attribute: "strength",
                value: 1
            },
            {
                type: "attributeBonus",
                attribute: "constitution",
                value: 1
            }
        ]
    },
    {
        id: "athlete_powerful",
        name: "Athlete (Powerful)",
        category: "Backgrounds",
        description: "Get athletics proficiency. You get +1 to a physical attribute and can take an athletics related feat such as brawler or wrestler/ grappler. You can get one attribute bonus and one feat, two feats, or two attribute bonuses. Athlete (Powerful) grants +1 strength and +1 dexterity.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "athletics"
            },
            {
                type: "attributeBonus",
                attribute: "strength",
                value: 1
            },
            {
                type: "attributeBonus",
                attribute: "dexterity",
                value: 1
            }
        ]
    },
    {
        id: "athlete_balanced",
        name: "Athlete (Fitness Freak)",
        category: "Backgrounds",
        description: "Get athletics proficiency. You get +1 to a physical attribute and can take an athletics related feat such as brawler or wrestler/ grappler. You can get one attribute bonus and one feat, two feats, or two attribute bonuses. Athlete (Fitness Freak) grants +1 constitution and +1 dexterity.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "athletics"
            },
            {
                type: "attributeBonus",
                attribute: "constitution",
                value: 1
            },
            {
                type: "attributeBonus",
                attribute: "dexterity",
                value: 1
            }
        ]
    },
    {
        id: "academic",
        name: "Academic (Scientist)",
        category: "Backgrounds",
        description: "Get knowledge: general/college educated plus one other related knowledge skill of your choice (such as knowledge: science or knowledge: history and current events – no esoteric knowledge skills like knowledge: metaphysics), add +1 to intelligence and wisdom.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "knowledge_general_college_educated"
            },
            {
                type: "skillProficiency",
                skillId: "knowledge_science"
            },
            {
                type: "attributeBonus",
                attribute: "intelligence",
                value: 1
            },
            {
                type: "attributeBonus",
                attribute: "wisdom",
                value: 1
            }
        ]
    },
    {
        id: "academic",
        name: "Academic (Historian)",
        category: "Backgrounds",
        description: "Get knowledge: general/college educated plus one other related knowledge skill of your choice (such as knowledge: science or knowledge: history and current events – no esoteric knowledge skills like knowledge: metaphysics), add +1 to intelligence and wisdom.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "knowledge_general_college_educated"
            },
            {
                type: "skillProficiency",
                skillId: "knowledge_history_current_events"
            },
            {
                type: "attributeBonus",
                attribute: "intelligence",
                value: 1
            },
            {
                type: "attributeBonus",
                attribute: "wisdom",
                value: 1
            }
        ]
    },
    {
        id: "musician_classical",
        name: "Musician (Classical)",
        category: "Backgrounds",
        description: "Get perform skill proficiency for a number of instruments up to your intelligence modifier, get +1 charisma and +1 intelligence. Your formal background in music and early training give you a +2 synergy bonus to persuasion or deception checks as well as perform checks. Classical musicians get +2 to persuasion skill checks.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "perform_music"
            },
            {
                type: "attributeBonus",
                attribute: "charisma",
                value: 1
            },
            {
                type: "attributeBonus",
                attribute: "intelligence",
                value: 1
            },
            {
                type: "skillBonus",
                skillId: "persuasion",
                value: 2
            }
        ]
    },
    {
        id: "musician_rock",
        name: "Musician (Rock Music)",
        category: "Backgrounds",
        description: "Get perform skill proficiency for a number of instruments up to your intelligence modifier, get +1 charisma and +1 intelligence. Your formal background in music and early training give you a +2 synergy bonus to persuasion or deception checks as well as perform checks. Rock musicians are apparently devious and get a +2 to deception skill checks.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [  
            {
                type: "skillProficiency",
                skillId: "perform_music"
            },
            {
                type: "attributeBonus",
                attribute: "charisma",
                value: 1
            },
            {
                type: "attributeBonus",
                attribute: "intelligence",
                value: 1
            },
            {
                type: "skillBonus",
                skillId: "deception",
                value: 2
            }
        ]
    },
    {
        id: "raisedinthewilderness",
        name: "Raised in the Wilderness",
        category: "Backgrounds",
        description: "Gain survival and knowledge: nature proficiency. Get a +1 to constitution and a + 1 to wisdom. You were raised by strong, independent parents outside of any village or town and far away from any cities.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [
            {
                type: "attributeBonus",
                attribute: "constitution",
                value: 1
            },
            {
                type: "attributeBonus",
                attribute: "wisdom",
                value: 1
            },
            {
                type: "skillProficiency",
                skill: "survival"
            },
            {
                type: "skillProficiency",
                skill: "knowledge_nature"
            }
        ]
    },
    {
        id: "blackbelt_karate",
        name: "Black Belt (Karate)",
        category: "Backgrounds",
        description: "Get acrobatics proficiency and +1 to dexterity. Get unarmed strike or grappling proficiency, or a synergy bonus when using your specialty of choice (+1 to attack and damage for striking or +2 to grapple checks for grappling) if you already get proficiency from your class.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [
            {
                type: "skillProficiency",
                skill: "acrobatics"
            },
            {
                type: "meleeAttackBonus",
                value: 1
            },
            {
                type: "meleeDamageBonus",
                value: 1
            },
            {
                type: "attributeBonus",
                attribute: "dexterity",
                value: 1
            }
        ]
    },
    {
        id: "blackbelt_jiujitsu",
        name: "Black Belt (Jiu Jitsu)",
        category: "Backgrounds",
        description: "Get acrobatics proficiency and +1 to dexterity. Get unarmed strike or grappling proficiency, or a synergy bonus when using your specialty of choice (+1 to attack and damage for striking or +2 to grapple checks for grappling) if you already get proficiency from your class.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [
            {
                type: "skillProficiency",
                skill: "acrobatics"
            },
            {
                type: "grapplingBonus", // should apply to disarm or throw attempts as well
                value: 2
            },
            {
                type: "attributeBonus",
                attribute: "dexterity",
                value: 1
            }
        ]
    },
    {
        id: "intellectualstoner",
        name: "Intellectual Stoner",
        category: "Backgrounds",
        description: "Get knowledge: metaphysics and +2 wisdom but -1 to intelligence.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [
            {
                type: "skillProficiency",
                skill: "knowledge_metaphysics"
            },
            {
                type: "attributeBonus",
                attribute: "wisdom",
                value: 2
            },
            {
                type: "attributeBonus",
                attribute: "intelligence",
                value: -1
            }
        ]
    },
    {
        id: "psychonaut",
        name: "Psychonaut",
        category: "Backgrounds",
        description: "Get knowledge: metaphysics and +2 wisdom but -1 to charisma.",
        levelRequirement: 1,
        prerequisites: [],
        effects: [
            {
                type: "skillProficiency",
                skill: "knowledge_metaphysics"
            },
            {
                type: "attributeBonus",
                attribute: "wisdom",
                value: 2
            },
            {
                type: "attributeBonus",
                attribute: "charisma",
                value: -1
            }
        ]
    },
    {
        id: "firemagicprof",
        name: "Fire Magic Proficiency",
        category: "Techniques",
        description: "Ignite, feed, or extinguish flames; control fire; gain resistance or immunity to fire damage (this is separate from the heat resistance supers already have from their force field).",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "airmagicprof",
        name: "Air Magic Proficiency",
        category: "Techniques",
        description: "Wield lightning as a weapon; better absorb shock damage with super qi; control wind including doing damage to structures, knocking over vehicles, creating a small whirlwind, or knocking enemies prone.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "watermagicprof",
        name: "Water Magic Proficiency",
        category: "Techniques",
        description: "Control waves (powerful when at sea); control water; get an enhanced swim speed underwater; get the ability to freeze water.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "earthmagicprof",
        name: "Earth Magic Proficiency",
        category: "Techniques",
        description: "Can harden or soften the earth, cause quakes at high levels, or sabotage vehicles or structures; get a bonus to qp regeneration while touching the Earth; outside combat, can encourage plant growth or be used to cultivate plants with magical properties; can fracture rocks or bend metal; can be used to neutralize acid or to gain enhanced resistance to acid attacks (use qp to absorb the damage more efficiently).",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "afterimage",
        name: "Afterimage",
        category: "Techniques",
        description: "Requires dexterity 13. You can use a reaction in response to an attack to spend 5 qp to create a temporary afterimage double of yourself before jumping upward or dodging to the side or backward.Roll a dexterity saving throw(supers add wis + dodge ac bonus) vs the opponent's perception skill + dex + dodge ac bonus. If you win, your opponent must attack the afterimage.This provokes an opportunity attack from you.The opportunity attack has advantage and could be melee or ranged.If your opponent wins, their attack automatically hits the real you.When you jump or dodge, you must move at least 5 ft but can move up to 30 ft.The range limit for melee opportunity attacks still applies (see pg 17).",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "burst",
        name: "Burst",
        category: "Techniques",
        description: "Requires charisma 15. You can release a telekinetic burst of energy that targets all adjacent units. This is similar to ki wave, except the knockback and stun effect apply to all adjacent units and it doesn't directly do damage. Make an opposed 2 * (number of dice used) + cha check against their adjusted level (default 0 for non-supers) + str. They get knocked back 10 ft for every point they lose, and take damage if knocked into solid objects (see Knockback from attacks on page 12). You take a -2 to your check for every additional 5 ft of distance between you and the target. The range is 5 ft + (5 ft * cha) away, up to a maximum of 30 ft. You can use bonus ki dice from transformations, but not bonus cha. Characters are stunned for 2d4 rounds unless they make a DC 10 + number of dice used + cha constitution saving throw. Supers can add half their adjusted level to the saving throw, and they only risk being stunned for 1 round. Costs 3 qp per dice. You can use this as a reaction to block an equivalent amount of damage dice from a super ki blast volley." 
        +
        "\n  - If you have this power, you can use a denser version of force field bubble that protects against physical attacks and physical projectiles as well as energy attacks. You can absorb damage from physical projectiles or opponents attacking you or trying to enter your square (pushing or flying against the barrier uses unarmed damage) at a rate of 1 qp per 3 points of damage. It also works against energy attacks at the normal rate, but you can't do anything else but make your DC 15 concentration check each round while maintaining the bubble. The force bubble breaks if you fail your concentration check or run out of qp. You can spend 12 qp to create the bubble as a reaction or on your turn, and you can 'burst' the bubble by using the burst power as a bonus action on one of your turns. If you use a reaction to create it, you can't cancel it or burst it until your next turn.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "solarflare",
        name: "Solar Flare",
        category: "Techniques",
        description: "Requires wisdom 13 and a level that grants at least two ki blast dice. Blind one or more opponents, costing 2 qp per dice (up to maximum ki blast dice). Has a cone area of effect that can blind opponents caught within 10 ft + 5 ft per dice used. Roll insight against deception to use (+6 to deception if the opponent has never seen this technique before). If the foe loses the opposed roll, they are blinded for 1d4 + wis rounds (-6 ac and proficiency bonus, can't see; use base form wis). If a target has psychic perception, this only applies a penalty of -3 to proficiency bonus and ac for 1d4 + wis rounds. If you have used this against your foe before, they gain a +6 bonus to their insight check. Only useable 1 + wis times per day (again, use base form wis).",
        levelRequirement: 3,
        prerequisites: []
    }, 
    {
        id: "diskkiblast",
        name: "Disk Ki Blast",
        category: "Techniques",
        description: "Requires wisdom 15 and a level that grants at least one ki blast dice. Takes a full round action or two consecutive actions to shape and launch. Requires passing a DC 12 concentration check to shape the blast, and if you take damage while shaping it you must make a DC 15 concentration check or you lose your turn and any qp spent (DC 18 if the damage is more than 1/3rd your max hp, DC 20 if it is more than half). You are vulnerable while shaping the blast, taking -6 to defense and triggering an opportunity attack from foes who are aware of you, and you cannot attack or do anything that requires concentration. Does slashing damage with d8s and a 19-20 x3 critical chance. On a natural 20 for the critical confirmation roll, if the attack does more than 1/4th the target's maximum hp in damage they lose a limb (roll d6, left arm, right arm, left leg, right leg, head, tail).",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "superkiblastvolley",
        name: "Super Ki Blast Volley",
        category: "Techniques",
        description: "Requires charisma 13 and constitution 13. You can spend a full round action or two consecutive actions to rapid fire ki blasts at a single opponent or multiple in a cone shape (each individual ki blast targets opponents chosen from this aoe). Each ki blast individually gets cha + wis to damage but takes penalty to hit of (-1) * (half the number of ki blasts in the volley rounded down), maximum 12 ki blasts. You can throw a volley of 1d6 + cha + wis blasts, a volley of 2d6 + cha + wis blasts, or a volley of 3d6 + cha + wis blasts, but the total dice cannot exceed your ki blast dice allotment. For instance, if you have 12 ki blast dice you can throw a volley of 6 ki blasts that each deal 2d6 + cha + wis damage but take -3 to hit. If you have dice left over, they are not used and you spend fewer qp.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "poisonkinesis",
        name: "Poison Kinesis",
        category: "Techniques",
        description: "Requires intelligence 15 and wisdom 13 as well as both Earth and Water magic. Spend an action and use a DC 15 concentration check to turn water (at least an ounce or two) plus a small amount of organic material or dirt into elemental poison. Poison does necrotic damage (use the elemental attack chart; costs 5 qp per dice and uses a d6) and can damage a single physical attribute by 2 per round if the character fails a DC 15 + (number of dice used) + int constitution saving throw (roll at the start of each turn, supers add half their adjusted level). The attribute affected depends on the type of poison, which becomes inert after 1d4 rounds. Any type of healing magic or tech that restores the lost hit points will reverse the attribute damage as well. If an attribute is reduced to 0, the character dies.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "heal",
        name: "Heal",
        category: "Techniques",
        description: "Requires a divine or angelic super qi lineage, wisdom 13, and charisma 13. Sages and Healers get the ability to heal automatically and don't benefit from taking this feat. You can use super qi to heal up to (level)/2 rounded down worth of d4's of hp per encounter. It requires a DC 15 concentration check to use, and you lose the action and qp if you fail. Add cha + wis to the amount healed each round. You don't have to use the dice all at once, so taking longer will allow you to benefit more from your wis and cha. Each dice costs 2 qp.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "radiantkiblast",
        name: "Radiant Ki Blast",
        category: "Techniques",
        description: "Requires the ability to heal with super qi. You can use a ki blast technique of your choice that deals extra damage to evil undead, demons, or possessed people. Z Fighters multiply their ki blast damage by 3 instead of 2 after rolling. Sages and Healers multiply their ki blast damage by 3 after rolling. Costs an additional 1 qp per dice.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "spiritbomb",
        name: "Spirit Bomb",
        category: "Techniques",
        description: "Requires a pure heart and level 7. The spirit bomb is like an orb shaped ki blast, except the dice are all d20s for evil foes caught in the blast, or d4s versus non-evil targets. The capacity of a spirit bomb is increased beyond your normal limitations because the energy is not all yours. Each action you spend overcharging it gives 1 extra ki dice up to 2 * (your max base form ki dice) + (dice from transformations) in addition to increasing its size and hence its detonation aoe. Each round you spend doubles its diameter up to a max of 12 ft. Also, using a full round action lets you charge 1 more ki dice. Costs 3 qp per dice for the initial blast, then 2 qp per extra dice after that. Forming the initial blast requires two full rounds, and during this time or while overcharging you cannot attack and take a -6 to ac. If hit you must make a DC 15 constitution saving throw or concentration check (DC 18 if the damage is more than 1/3rd your max hp, or DC 20 if it is more than 1/2 your max hp) or you lose the spirit bomb and qp you spent. Only works if you have pure intentions and your opponent is evil and intends to harm innocents. Gets +wis and +4 proficiency bonus to attack against an evil foe. Damage is not doubled for Z Fighters; instead, both Z Fighters and Sages or Healers multiply the damage by 1.5x after rolling. Useable once per encounter, but you can try again after 2d4 rounds if you are interrupted before launching the attack.",
        levelRequirement: 7,
        prerequisites: []
    },
    {
        id: "deathball",
        name: "Death Ball",
        category: "Techniques",
        description: "Requires a demonic lineage or possession by an evil spirit or entity – also, you must be non-good unless you are possessed. You can form a ki blast that is pure black and does necrotic damage. It can't be blocked (unless you are like Jesus), only deflected or dodged. If hit by it, you must make a DC 15 constitution or wisdom saving throw or become demoralized and take a -4 penalty to your proficiency bonus (which can become negative) and ac for 1d4 rounds. Costs 2 extra qp per dice and has a 1d4 round cooldown.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "magictelekinesis",
        name: "Magic Telekinesis",
        category: "Techniques",
        description: "This ability usually requires a magical lineage in addition to being able to use super qi. Witches and Channelers class can learn this, but they will be limited by the small amounts of mp they have unless they pool their mp together. In power it is like controlled telekinesis but with twice the strength and range. It cannot be used to induce sudden accelerations. This means it is not good for flinging projectiles, but it can lift heavier objects. Another use is to cast 'hold person', which works like freeze (see page 22) but has twice the range and gets +4 to the TK modifier. Costs the same as controlled telekinesis, but uses qp or mp, and requires a DC 12 or more concentration check to use.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "astralprojection",
        name: "Astral Projection",
        category: "Techniques",
        description: "Requires wisdom 13. Sages, Healers, Witches, and Channelers get this automatically. This can be used to explore the world in between the material and spirit worlds outside of body, or to share a mental space with an ally in order to train while linked through meditation. If attacked, you can instantly return to your body.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "shield",
        name: "Shield",
        category: "Techniques",
        description: "Requires magic telekinesis. You can erect a telekinetic force barrier to protect yourself and allies. It requires an action and 12 qp plus 8 qp per adjacent ally to set up. Maintaining it requires a DC 15 concentration check each round or when you take damage, and during this time you can't use actions or reactions or else it cancels the force barrier. The shield absorbs damage from physical projectiles at a rate of 1 qp per 10 points of damage, and from elemental or energy attacks (including explosions) at a rate of 1 qp per 2 damage.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "fusion",
        name: "Fusion",
        category: "Techniques",
        description: "Only useable by natural supers; requires level 5 and wisdom 13. If both you and an ally have this ability, you can fuse into a new, more powerful humanoid. Requires spending 20 qp and a full round action. Both supers must pass a DC 15 proficiency + wis + int check. If both fail, the fusion is just unsuccessful and they both lose 20 qp and they have to wait 2d4+1 rounds to try again. If only one fails, then it is partially successful but the new character has the lower of their two power levels and ability scores, and must stay in this state for at least one minute (10 rounds). If both succeed, the new character has double the weaker character's power level (just add them if they are the same). The fused character knows both of their skills and techniques and transformations, and has the better of each of their attributes. If the new level is above 25, see page 10. If the fusion is successful it lasts for 25 + con + cha minutes (use the fused character's attributes; each minute is 10 rounds). You can use Tier I or Tier II transformations while fused, but not Tier III transformations. Tier II transformations shorten the duration of fusion and can cause it to end prematurely: SSJ I or MK I makes the clock run at twice the rate, while SSJ II or MK II makes it run at three times the rate, and SSJ3/SN/OSS at four times the rate. Fusion has 1+con uses per day.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "homingkiblast",
        name: "Homing Ki Blast",
        category: "Techniques",
        description: "Requires wisdom 13 or higher and the ability to use ki blasts. When using a beam attack, orb, or disk (but not ray attacks), you can add your wis + cha to the attack roll using your base form cha and wis. This costs 5 qp plus an additional +2 qp per dice.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "timemanipulation",
        name: "Time Manipulation",
        category: "Techniques",
        description: "Requires wisdom 18 and level 11. If the character has a magical lineage, they can create an altered time rate field of no more than a few cubic feet in size (depends on power level) that makes time flow faster or slower for things within. This is generally not useable against other organics or supers, with the exception of small animals or insects. It costs a lot of energy to use, and it's unlikely a super or magic user could maintain an altered time rate field for more than a few minutes. For supers, this ability lets them enhance their altered time rate and super speed, giving bonuses for that round. Costs a bonus action and 30 qp to use, gain 1 extra action and reaction, and gain a +20% bonus to flight speed and a +4 to ac until your next turn. Has a 1d4 round cooldown.",
        levelRequirement: 11,
        prerequisites: []
    },
    {
        id: "immolationblast",
        name: "Immolation Blast",
        category: "Techniques",
        description: "Requires charisma 15 and level 13. This is the attack that Vegeta uses a few times where he puts his hands on the opponent's chest and incinerates them with a big ki blast. It only works if your opponent is half your adjusted level or lower. You must succeed on a melee touch attack, and then make an opposed proficiency + cha roll (use base form cha). If you win, deal maximum damage using d10's and at least 6 dice, but it costs 5 qp per dice. If you lose, your opponent gets an opportunity attack against you with advantage.",
        levelRequirement: 13,
        prerequisites: []
    },
    {
        id: "instanttransformation",
        name: "Instant Transformation",
        category: "Techniques",
        description: "Requires wisdom and charisma 13 and level 7. You can use a reaction to use a Tier I or Tier II transformation, or do it as a bonus action on your turn. Also, the qp cost to initiate these transformations is reduced by half.",
        levelRequirement: 7,
        prerequisites: []
    },
    {
        id: "specialbeamcannon",
        name: "Special Beam Cannon",
        category: "Techniques",
        description: "Requires wisdom 15, proficiency with the concentration skill, and the ability to use ki blasts. You can overcharge a ray attack to up to 2x the normal damage dice instead of just 1.5x. In addition, once overcharged to at least 1.5x max dice, its damage costs 4 qp per 1 damage to resist using super qi (or a super science force field) instead of 2 qp per 1 damage, and each point of damage counts as double against damage reduction. I.e., if you use this against armor plating that provides DR 10 and you roll 20 damage, the first 5 points of damage negate the DR and the remaining 15 points can damage the target.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "superbeamattack",
        name: "Super Beam Attack",
        category: "Techniques",
        description: "Requires wisdom or charisma 13 and constitution 15 and the ability to use ki blasts. You can spend an extra 1 qp per dice to do a beam attack that does d12 per dice instead of d10, and you can keep the blast going by spending 5 qp per 2 dice; if you are rooted to the Earth, you can instead spend 3 qp per 2 dice to maintain the blast. This technique cannot be used as a reaction to initiate a beam contest unless your opponent is also using a super beam attack technique (because it takes longer to charge). You can turn a beam attack into a super beam attack while doing damage or during a beam contest, but you must pay the extra 1 qp per 2 dice per action; doing this will give you a +2 bonus to the opposed rolls for a beam contest. Otherwise the same rules apply as for a regular beam attack.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "stormavatar",
        name: "Storm Avatar",
        category: "Techniques",
        description: "Requires intelligence and wisdom 13 and proficiency with air magic. When using a lightning attack against a foe, you can make it branch out to a number of nearby foes (up to half the attack's range away from the primary target) equal to 3 + int. In addition, when targeted with shock damage, you can absorb up to your own maximum elemental damage dice worth of damage. Instead of damaging you, you absorb 2 qp for each damage dice. Damage in excess of this can be negated normally by spending qp.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "instanttransmission",
        name: "Instant Transmission",
        category: "Techniques",
        description: "Requires wisdom 15 and level 9. You can teleport up to three times as far as using step (and unlike with step you can teleport through things), but it requires a full round action and passing a DC 15 concentration check. If you have more than one action per turn, you can use two consecutive actions instead, and you still have to pass the DC 15 concentration check. The qp cost is the same as if you were using step. You can assume your character uses some form of psychic perception if they can't see their destination. Areas can be blocked off from teleportation using super science or magic.",
        levelRequirement: 9,
        prerequisites: []
    },
    {
        id: "multiform",
        name: "Multiform",
        category: "Techniques",
        description: "Requires level 5 and wisdom 13. Uses some kind of 'shadow super qi' to replicate the physical body and lower spiritual bodies while retaining the control of the soul and higher spiritual bodies. These shadow clones only last for a few rounds. Other matter within your energy field (i.e. clothes) is also temporarily duplicated. Requires a full round action, costs 20 qp for one clone or 35 qp for two clones. Lasts for 3 + wis + cha rounds, plus one round for every additional 15 qp you spend. More than two clones is normally not possible. Only useable 1 + con times per day because it stresses your energetic bodies." 
        + 
        "\n  – For one duplicate, reduce your ME by (current level * 300), and give this ME to your duplicate. While this power is active, you and your duplicate are two levels lower. If your duplicate dies, you lose the ME. Otherwise after the matter dissipates (when the time limit runs out) the ME and spiritual essence returns to you. You don't lose any odd level features gained while using this ability, but everything else including maximum hp and qp is two levels lower."
        +
        "\n  – For two duplicates, reduce your ME by (current level * 400). Split this ME with your two duplicates. You and they are four levels lower than normal. Otherwise this works the same.",
        levelRequirement: 5,
        prerequisites: []
    },
    {
        id: "advancedqicultivation",
        name: "Advanced Qi Cultivation",
        category: "Techniques",
        description: "Requires still mind and Martial Artist/Monk level 9. You have learned a secret way of harnessing super qi. You retroactively get 4 + cha + wis qp per level. You get ki blast and ki wave dice and telekinesis as a Z Fighter of half your level (ki blast damage is not doubled). You get the slow fall ability so falling long distances cannot hurt you and your maximum jump height or distance is multiplied by your level. You get +5 ft to movement and +1 dodge ac every other level starting at level 9, and you get an extra use per round of flurry of blows at levels 11 and 15. Iron body and tiger's paw bonuses increase by 2 at level 9 and every odd level after that with this feat, and iron body improves so it protects against other physical damage types too now (but not elemental or energy attacks). You can absorb damage with qp like a super, and you add half your level to a check anytime a super would add their adjusted level. Your maximum level increases from 12 to 15, hp per level retroactively becomes 10 + con, and at level 15 you get another reaction and your unarmed dice is upgraded to a d8. You can learn elemental magic and super qi techniques.",
        levelRequirement: 9,
        prerequisites: []
    },
    {
        // Supers shouldn't be able to select this - design prerequisites so it doesn't show in the list of abilities to select
        id: "destroyer",
        name: "Destroyer",
        category: "Techniques",
        description: "Requires advanced qi cultivation. You get +50% damage with ki blasts and a permanent +1 to attack bonus.",
        levelRequirement: 11,
        prerequisites: [],
        effects: []
    },
    {
        // Supers shouldn't be able to select this - design prerequisites so it doesn't show in the list of abilities to select
        id: "healer",
        name: "Healer",
        category: "Techniques",
        description: "Requires advanced qi cultivation. You get the heal skill and get healing dice as a Sage or Healer half your level. You get remove disease 1/week at level 12 and remove poison 1/encounter at level 15, but you don't get any other healing abilities from that class.",
        levelRequirement: 11,
        prerequisites: [],
        effects: []
    },
    {
        // Supers shouldn't be able to select this - design prerequisites so it doesn't show in the list of abilities to select
        id: "flight",
        name: "Flight",
        category: "Techniques",
        description: "Requires advanced qi cultivation. You can fly at triple your ground speed. This ability works the same as it does for supers, including rules for boosting and accelerating.",
        levelRequirement: 11,
        prerequisites: [],
        effects: []
    },
    {
        // Supers shouldn't be able to select this - design prerequisites so it doesn't show in the list of abilities to select
        id: "hermitmaster",
        name: "Hermit Master",
        category: "Techniques",
        description: "Requires advanced qi cultivation. Every decade is like a year to you and your maximum level increases to 20. Proficiency bonus increases at levels 13, 17, and 19.",
        levelRequirement: 11,
        prerequisites: [],
        effects: []
    },
    {
        id: "berserki",
        name: "Berserk I",
        category: "Transformations",
        description: "Requires level 3. Berserk I gives 2 additional ki blast and ki wave dice; it increases flight speed by +50 ft (+5 ft on the ground) or by 15% of your base flight speed if that would be higher; it increases melee proficiency bonus by 3 and melee damage by 7; it increases hp per level by 5 and qp capacity per level by 2; however, it gives -2 to ac due to recklessness, or double that without proficiency. It also boosts lifting strength by about 1.5x. It lasts for 5 + con rounds, or for 3 + con rounds without proficiency; it costs 15 qp to use, and if you are using this ability without proficiency you must pass a DC 15 con + cha check (+3 bonus if you are a Saiyan) or else you lose the 15 qp without transforming. You are fatigued for 2d4 rounds afterward (-2 to physical attributes) and can't use this ability again until the fatigue wears off. +2 adjusted level (+200 power level). Dark green aura.",
        levelRequirement: 3,
        prerequisites: [],
        effects: []
    },
    {
        id: "berserkii",
        name: "Berserk II",
        category: "Transformations",
        description: "Requires level 5. Berserk II gives 4 additional ki blast and ki wave dice; it increases flight speed by +80 ft (+10 ft on the ground) or by 20% of your base flight speed if that would be higher; it increases melee proficiency bonus by 4 and melee damage by 10; it increases hp per level by 10 and qp capacity per level by 4; however, it gives -3 to ac, or double that without proficiency. It costs 20 qp to initiate, and you must pass a DC 18 con + cha check (+3 bonus for Saiyans) if using it without proficiency; otherwise it is the same as Berserk I but the fatigue penalty goes up to -3, and it gives one extra reaction per turn. Boosts lifting strength by about 1.75x. Going up to Berserk II while Berserk I is active requires an action and 10 qp but doesn't require another check. It applies +cha rounds to the transformation duration and will increase the fatigue penalty. +4 adjusted level (+400 power level). Dark green aura.",
        levelRequirement: 5,
        prerequisites: [],
        effects: []
    },
    {
        id: "kaiokeni",
        name: "Kaioken I",
        category: "Transformations",
        description: "Requires level 5. Kaioken I gives 3 additional ki blast and ki wave dice; it increases flight speed by +60 ft (+10 ft on the ground) or by 18% of your base flight speed if that would be higher; it increases combat proficiency bonus and dodge ac by 3; increases melee damage by 7; increases hp per level by 6 and qp capacity per level by 2; costs 12 qp to initiate then burns through -5 hp per turn. Boosts lifting strength by about 1.5x. +3 adjusted level (+300 power level). Dark red aura.",
        levelRequirement: 5,
        prerequisites: [],
        effects: []
    },
    {
        id: "kaiokenii",
        name: "Kaioken II",
        category: "Transformations",
        description: "Requires level 7. Kaioken II gives 5 additional ki blast and ki wave dice; it increases flight speed by +100 ft (+15 ft on the ground) or by 25% of your base flight speed if that would be higher; it increases combat proficiency bonus and dodge ac by 5; increases melee damage by 10; it increases hp per level by 12 and qp capacity per level by 4; it costs 18 qp to initiate then burns through -10 hp per turn. Boosts lifting strength by about 1.75x. You can go up from Kaioken I to Kaioken II by spending a bonus action and 6 qp, but you have to pay the extra 5 hp that round. Gives one extra reaction per turn. +5 adjusted level. (+500 power level). Dark red aura.",
        levelRequirement: 7,
        prerequisites: [],
        effects: []
    },
    {
        id: "bufftransformation",
        name: "Buff Transformation",
        category: "Transformations",
        description: "This is a stable Tier II transformation that requires level 9, and is most notably used by Master Roshi. It is identical to Berserk II in terms of the bonuses gained, but it is not anger based and instead the user grows in size and muscularity. Also, there is no defense penalty due to recklessness. In addition to the bonuses from increasing power level, it affects your base stats. The physical part of the transformation increases base strength and constitution by 4, but reduces dexterity by 4. Costs 30 qp to initiate, then lasts for up to 12 + con rounds. You can spend an additional 5 qp to further increase base strength and constitution by another 2 points, but at the cost of further reducing dexterity by 2 points. It boosts lifting strength by changing the base strength in addition to the 1.75x from the power level increase. After activating this transformation, the user gets 1d12 * con temporary qp. After it ends, you have to wait 1d4 hours before using it again since the shapechange stresses the body. Aura may intensify but no special color associated with this transformation. Useable 1 + con times per day. +6 adjusted level (+600 power level).",
        levelRequirement: 9,
        prerequisites: [],
        effects: []
    },
    {
        id: "ssji",
        name: "Super Saiyan",
        category: "Transformations",
        description: "Requires level 11, charisma 13, and Saiyan race (or related lineage). Super Saiyan I gives 7 additional ki blast and ki wave dice; it increases flight speed by 160 ft (+25 ft ground speed) or by by 35% if that would be higher; it increases combat proficiency bonus and dodge ac by 8; increases melee damage by 16; it increases hp per level by 16; and it gives +12 charisma for determining ki blast and ki wave damage, qp capacity, and for calculating values associated with other psychic powers. Boosts lifting strength by about 2.25x. Costs 40 qp to initiate and then lasts until the end of the encounter; gives one extra action (which could be an attack) plus an extra reaction per turn. Adjusted level is +9 (+900 power level). Golden aura with sparks and dramatic psychokinesis when transforming (you have to watch the anime to understand) and blue-green irises. 1 + con uses per day."
        +
        "\n  - Buff SSJ: When transforming into a Super Saiyan, you can choose a more muscular form at the cost of some speed and agility. Get +2 strength, bonus melee damage, and hp per level, but -2 dexterity and -1 dodge ac bonus. For SSJ II/III, the stat changes are the same, but instead get +4 bonus melee damage and +3 hp per level but -2 to dodge ac bonus. The transformation cost increases by 10 qp for SSJ I or by 15 qp for SSJ II/III."
        +
        "\n  - Beyond Super Saiyan: This is a way of increasing power level when using the Super Saiyan form, but unlike with SSJ II, it has the side effect of increasing bulk in proportion to the power level increase. If n is the power increase factor, then 2 <= n <= 6, and the bonuses and penalties for this transformation are:"
        +
        "\n  + n strength, + n * 2 bonus melee damage, + n * 2 hp per level, + n qp per level, + (n - 1) additional ki blast and ki wave dice, - n dexterity, - (1 + 0.5 * n) dodge ac bonus, - 20 * n ft flight speed, and + (n / 2) adjusted level."
        +
        "\n  The transformation costs n * 10 qp plus a full round action, and you must already be transformed into a Super Saiyan. Beyond Super Saiyan requires level 13 and it is only useable with SSJ I (and it doesn't require an additional odd level ability slot).",
        levelRequirement: 11,
        prerequisites: [],
        effects: []
    },
    {
        id: "ssjii",
        name: "Super Saiyan II",
        category: "Transformations",
        description: "Requires level 15 and Super Saiyan I. Super Saiyan II gives 11 additional ki blast and ki wave dice; gives +280 ft flight speed (+35 ft ground speed) or +50% flight speed if higher; gives +10 to combat proficiency bonus and dodge ac; gives +24 to melee damage; increases hp per level by 24; and it gives +16 to charisma for determining ki blast and ki wave damage, qp capacity, and for calculating values associated with other psychic powers; costs 60 qp to initiate unless you already have Super Saiyan I active – then you can spend only 20 qp and an action; gives one extra action plus two extra reactions. Boosts lifting strength by about 3x. Adjusted level is +12 (+1200 power level). Golden aura, glowing irises, and even more sparks and psychic turbulence when transforming than SSJ I. Useable 1 + con times per day. Once you attain SSJ II, you get +3 uses per day of SSJ I.",
        levelRequirement: 15,
        prerequisites: [],
        effects: []
    },
    {
        id: "magickaiokeni",
        name: "Magic Kaioken",
        category: "Transformations",
        description: "Requires level 11 and charisma or wisdom 13. Magic Kaioken I gives 6 additional ki blast and ki wave dice; it gives 5 additional elemental dice, and boosts cone and radius aoe for elemental effects by 25%; it increases flight speed by +160 ft (+20 ft ground speed) or +35% if higher; increases wisdom and charisma by +10 for determining ki blast and ki wave damage, elemental effect magnitudes, qp capacity, wis to ac, and for other psychic powers; it increases combat proficiency bonus by 10 and melee damage by 12; it increases dodge ac by 6; and it increases hp per level by 12. Gives an extra action (which could be an extra attack) plus an extra reaction per turn. Increases lifting strength by about 1.75x and moreso increases lifting stamina due to increased rate of super qi metabolism (as opposed to just increasing power level). Also, this transformation increases qp recharge rate by 10% if using a full round action or by 5% if using individual actions (using up to 3 actions this way). Costs 35 qp to initiate then lasts until the end of the encounter. Adjusted level is +9 (+900 power level). The aura and iris color depend on the individual (a blue aura is common), and the aura need not be monochrome. Useable 1 + con times per day.",
        levelRequirement: 11,
        prerequisites: [],
        effects: []
    },
    {
        id: "magickaiokenii",
        name: "Magic Kaioken II",
        category: "Transformations",
        description: "Requires level 15 and Magic Kaioken I. Magic Kaioken II gives 9 additional ki blast and ki wave dice; it gives 7 additional elemental dice, and boosts cone and radius aoe for elemental effects by 50% (including the increments for extended range, i.e. damage is reduced by 25% every 15 ft for Sages and Healers); increases flight speed by 280 ft (+30 ft ground speed) or 50% if higher; it gives +14 to wisdom and charisma for determining ki blast and ki wave damage, elemental effect magnitudes, qp capacity, wis to ac, and for other psychic powers; it increases combat proficiency bonus by 12 and melee damage by 18; it increases dodge ac by 8; it increases hp per level by 18; and it gives an extra action plus two extra reactions per turn; costs 50 qp to initiate unless already using Magic Kaioken I, then it only costs 15 qp and an action. Increases lifting strength by about 2.25x and greatly increases lifting stamina. Increases qp recharge rate by 10% if using a full round action or by 5% if using individual actions (using up to 3 actions this way). Adjusted level is +12 (+1200 power level). Aura depends on individual, and it might be brighter or more complex than MK I's aura. Useable 1 + con times per day. +3 daily uses of MK I.",
        levelRequirement: 15,
        prerequisites: [],
        effects: []
    },
    {
        id: "ssjiii",
        name: "Super Saiyan III",
        category: "Transformations",
        description: "Requires level 17 and Super Saiyan II. Super Saiyan III is Super Saiyan taken to an extreme. It is a reckless transformation that can massively boost power at the cost of life force and risk to the user. It gives 13 additional ki blast and ki wave dice; gives +400 ft flight speed (+45 ft ground speed) or +60% flight speed if higher; gives +13 to combat proficiency bonus and dodge ac; gives +34 to melee damage; increases hp per level by 34; and it gives +4 qp per level in addition to +16 to charisma for determining ki blast and ki wave damage, qp capacity, and for calculating values associated with other psychic powers; costs 80 qp to initiate unless you already have Super Saiyan II active – then you can spend only 20 qp and an action; gives one extra action plus two extra reactions. Boosts lifting strength by about 3.5x. Lasts for 7 + con rounds and useable only once per encounter. Adjusted level is +14 (+1400 power level). Brilliant golden aura and the user becomes the center of an electric storm of power when transforming. Each use costs two uses of SSJ II.",
        levelRequirement: 17,
        prerequisites: [],
        effects: []
    },
    {
        id: "supernamekian",
        name: "Super Namekian (canon Orange Piccolo)",
        category: "Transformations",
        description: "This is a version of a Tier II transformation available to Namekians that requires level 17 as well as wisdom 15 and charisma 13. Super Namekian gives 12 additional ki blast and ki wave dice; it gives 9 additional elemental dice; it gives +320 ft flight speed (+40 ft ground speed) or +55% if higher; it gives +12 to combat proficiency bonus, +28 to melee damage, and +9 to dodge ac; it increases hp per level by 28; and it gives +12 to wisdom and +8 to charisma for determining ki blast and ki wave damage, qp capacity, wis to ac, and for calculating values associated with other psychic powers. Gives one extra action plus two extra reactions. It costs 70 qp and an action to initiate. In addition, this transformation increases the Namekian's size by a small amount, giving +4 to base strength and constitution and -2 to dexterity, while also granting an extra 2 qp per level (for a total +12 qp per level including the bonuses to wisdom and charisma). It boosts lifting strength by increasing base strength as well as power level. The increase to power level boosts lifting strength by 3.25x. Adjusted power level is +13 (+1300 power level). Usually a sparkly orange aura and glowing irises. Useable 1 + con times per day. Gohan went “Mystic” after receiving a similar power up (except a more permanent one) from Elder Kai.",
        levelRequirement: 17,
        prerequisites: [],
        effects: []
    },
    {
        id: "ssjiv",
        name: "Oozaru Super Saiyan",
        category: "Transformations",
        description: "This is basically Super Saiyan 4 from Dragon Ball GT. It requires level 19 and the character to be a Saiyan with a tail who has mastered Super Saiyan I and II. It is a Tier II transformation fueled by the energy that accumulates in the tail that would normally be used for the Great Ape (Oozaru) transformation. It gives 14 additional ki blast and ki wave dice; +600 ft to flight speed (+50 ft ground speed) or +65% if that would be higher; +13 to combat proficiency bonus and and +35 to melee damage; +13 dodge ac; no charisma bonus. Boosts hp per level by 35 and qp per level by 10. This transformation has a physical component that boosts strength and constitution by 6 while reducing dexterity by 4 (to a minimum of 10 dexterity). Boosts lifting strength by increasing base strength and then by about 3.5x due to the increase in power level. It costs 75 qp and an action to initiate, and it gives one extra action plus two extra reactions. Lasts for the duration of the encounter. Adjusted level is +15 (+1500 power level). Usually a reddish purple aura and glowing irises. Useable 1 + con times per month. To use this with fusion, both characters must be Saiyans.",
        levelRequirement: 19,
        prerequisites: [],
        effects: []
    },
    {
        id: "godkikaioken",
        name: "God Ki Kaioken (canon Super Saiyan God)",
        category: "Transformations",
        description: "This power doesn't require an upgrade slot if you are level 21 and already know Kaioken. Also, it doesn't damage your body unlike regular Kaioken. Gives 14 additional ki blast and ki wave dice; gives 10 additional elemental dice, and boosts cone and radius elemental aoe by 50% (also increases extended range increments, as with MK II); +700 ft flight speed (+55 ft ground speed) or +70% if that would be higher; +12 wisdom and charisma; +15 combat proficiency bonus; increases melee damage and hp per level by 40; +10 to dodge ac; costs 80 qp to initiate but lasts for the rest of the encounter (requires passing DC 35 proficiency + cha + wis checks every minute to maintain after that). Increases lifting strength by about 3.5x. It gives two extra actions and two extra reactions per turn. +16 adjusted level (+1600 power level). This form has a red-magenta aura and red iris color. God ki can be used to transform 1 + con times per week.",
        levelRequirement: 21,
        prerequisites: [],
        effects: []
    },
    {
        id: "godkisupersaiyan",
        name: "Super Saiyan God (canon Super Saiyan SSG)",
        category: "Transformations",
        description: "Requires god ki, level 21, and Super Saiyan II. Gives 16 additional ki blast and ki wave dice; increase base flight speed by +800 ft (+55 ft ground speed) or +75% if that would be higher; gives +17 to combat proficiency bonus and +54 to melee damage; gives +12 to dodge ac; gives +10 wisdom and +20 charisma for determining ki blast and ki wave damage, qp capacity, and for magnitudes for other psychic powers; boosts hp per level by 55; costs 90 qp to initiate but lasts for the rest of the encounter (requires passing DC 20 cha + con checks every minute to maintain after that); gives two extra actions and three extra reactions per turn. Boosts lifting strength by about 4x. Adjusted level is +18 (+1800 power level). Metallic silver aura with lots of sparks and dramatic psychokinesis when transforming; usually violet irises. Achieving this form gives +2 weekly uses of god ki."
        +
        "\n  – You get access to 'blur magic', a state of enhanced reality warping ability ('blurring the lines between real and unreal') that relies on god ki and and boosted psychic ability. Blur magic lets you heal 4d20 + cha hp or 3d20 + cha qp up to three times per encounter by passing a DC 30 charisma saving throw as a bonus action on your turn or as a reaction on an opponent's turn. It is up to the players and game master what other feats of reality warping might be possible, and they generally require more difficult charisma saving throws and higher qp costs based on the scale of reality warping.",
        levelRequirement: 21,
        prerequisites: [],
        effects: []
    },
    {
        id: "godkimagickaioken",
        name: "God Ki Magic Kaioken",
        category: "Transformations",
        description: "Requires god ki, level 21, and MK II. Gives 15 additional ki blast and ki wave dice; gives 12 additional elemental dice, and boosts cone elemental aoe by 75% and radius elemental aoe by 100% (also increases extended range increments, as with MK II); +800 ft flight speed (+55 ft ground speed) or +75% if that would be higher; +18 wisdom and charisma; +16 combat proficiency bonus; increases melee damage by 44; +10 to dodge ac; increases hp per level by 45; costs 85 qp to initiate but lasts for the rest of the encounter (requires passing DC 40 proficiency + cha + wis checks every minute to maintain after that). It gives two extra actions and three extra reactions. Gain such mastery over super qi that you can manifest physical constructs, for instance a sword made of super qi that has the same damage as your unarmed strike but has double the critical threat range and grants advantage on attacks against an unarmed super or other foe. Requires a DC 45 proficiency + cha + wis check (using boosted attributes) and spending 50 qp; the sword lasts for 1d4 + cha rounds. As with Magic Kaioken, greatly increases lifting stamina and increases lifting strength by about 3.5x. Increases qp recharge rate by 10% if using a full round action or by 5% if using individual actions (using up to 3 actions). +18 adjusted level (+1800 power level). +2 uses of god ki per week. Brilliant blue aura and iris color.",
        levelRequirement: 21,
        prerequisites: [],
        effects: []
    },
    {
        id: "godkibeastform",
        name: "Beast Form",
        category: "Transformations",
        description: "Requires god ki, level 21, and SSJ. A combination of aspects of Super Saiyan God and of other Tier III forms only available to Saiyan hybrids. Take God Ki Kaioken as the base, but: it gives 16 extra ki blast and ki wave dice and 10 extra elemental dice, +50 bonus melee damage and hp per level, +16 to combat proficiency bonus, +11 to dodge ac, +16 charisma and +12 wisdom, boosts lifting strength by about 3.75x, and costs 85 qp to transform. Gives two extra actions and three extra reactions. You can use Saiyan Blur Magic as with Super Saiyan God or manifest physical constructs as with God Ki Magic Kaioken. Your character gets the ability to passively regenerate 8 qp per round. +18 AL (+1800 power level). +2 uses of god ki per week. Usually a silvery white aura and red irises.",
        levelRequirement: 21,
        prerequisites: [],
        effects: []
    },
    {
        id: "ssjrose",
        name: "Super Saiyan Rose",
        category: "Transformations",
        description: "Requires god ki as well as SSJ or MK and level 21 – the character does not actually have to be a Saiyan. Take Beast Form as the base, but you can't use Blur Magic. Instead, you get +2 charisma and a +5 bonus to any rolls involving magic or manifestation powers (doesn't increase PB but does increase damage with manifested weapons and the DC for offensive spells). Also, the damage bonus is +46, the bonus hp per level is 45, and the lifting strength multiplier is 3.5x. +18 AL (+1800 power level). +2 uses of god ki per week.",
        levelRequirement: 21,
        prerequisites: [],
        effects: []
    },
    {
        id: "godformultrainstinct",
        name: "God Form: Ultra Instinct",
        category: "Transformations",
        description: "Requires god ki and level 25. These are the strongest three forms that differ based on the character's cosmic alignment. Take God Ki Kaioken as the base, but: 18 additional ki blast and ki wave dice, 15 additional elemental dice, boost elemental cone aoe by 150% and radius aoe by 200%, +1200 ft flight speed (+70 ft ground speed) or +80% base flight speed if that would be higher, +20 wisdom and charisma, +18 combat proficiency bonus and +12 dodge ac, +60 melee damage and hp per level, 4.5x lifting strength, and 100 qp to initiate. +20 adjusted level (+2000 power level). Gives 3 extra actions and reactions. +1 uses of god ki per week, and each use of god form counts as 2 uses of god ki."
        +
        "\n  – Good version (looks like Ultra Instinct) requires a pure heart, or being a born again Christian. All classes get an additional +4 wisdom and -2 charisma. Sages and Healers get a lay on hands power that can automatically remove any afflictions from anyone they use their healing dice on; this transformation also removes any afflictions or curses from its user. A warm bright white aura grants a +2 morale bonus to they and their allies' proficiency bonus. As long as this transformation is active, they passively regenerate 4 hp and 6 qp per round. Sages and Healers don't get true UI with this form, so they get -2 ac. For Z Fighters, this god form is the same as canon Ultra Instinct, and they technically don't have to be pure of heart as long as they can learn to dissolve ego. They get +2 combat proficiency bonus, +2 dodge ac, and they passively regenerate 8 qp per round."
        +
        "\n  – Neutral version (looks like Ultra Ego) requires mastery of destruction ki for Z Fighters (canon Ultra Ego); for Sages, it represents apotheosis through sheer willpower. Both classes get +4 to charisma and -2 ac. As a Sage, you gain god tier manifesting powers in this form and get +10 to any roll involving magic or manifestation powers (same as with Rosé). It also lets you passively regenerate 12 qp per round. Z Fighters ignore 75% of DR with melee attacks, they get 1 free ki dice, and they get the following power: For every 45 points worth of hp damage you take you can get +4 to melee damage, +1 bonus ki dice that has no qp cost, +2 charisma, and +1 adjusted level if you can make a DC 25 + (current charisma bonus from this ability) charisma saving throw. You can use your boosted charisma stat for this saving throw, and you can use your full PB (not your boosted combat PB). So if you have +8 to charisma from taking 180 damage and take another 45 points of damage, you would have to pass a DC 33 charisma check to get the bonus to +10. Wears off when the transformation ends."
        +
        "\n  – Evil version just requires you to have a black soul, and once you achieve it you are considered a 'demon' rather than a mortal. Permanently get +4 charisma and -2 wisdom, which replace the bonuses from Divine Transformation. Lets you absorb life force from fallen foes to heal yourself (+8 hp per level of slain foe) or gain temporary hp (your total hp can be up to twice your hp capacity). Your attacks (unarmed, weapons made of ki, ki blasts, or spells) do bonus 2d8 un-blockable necrotic damage. Gives you a shadowy aura that demoralizes opponents. They must make a DC 15 + cha wisdom saving throw or take -4 to proficiency bonus and ac for 1d4 + cha rounds (only once per encounter).",
        levelRequirement: 25,
        prerequisites: [],
        effects: []
    },
    {
        id: "divineMagicI",
        name: "Divine Magic I",
        category: "Magic",
        description: "Divine magic gives supers similar powers to what Sages and Healers get, but with an arcane flavor. The second and third level feats for Divine magic represent increased ability to channel and manipulate Divine energy. See pages 6 and 7 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "divineMagicII",
        name: "Divine Magic II",
        category: "Magic",
        description: "Divine magic gives supers similar powers to what Sages and Healers get, but with an arcane flavor. The second and third level feats for Divine magic represent increased ability to channel and manipulate Divine energy. See pages 6 and 7 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["divineMagicI"]
    },
    {
        id: "divineMagicIII",
        name: "Divine Magic III",
        category: "Magic",
        description: "Divine magic gives supers similar powers to what Sages and Healers get, but with an arcane flavor. The second and third level feats for Divine magic represent increased ability to channel and manipulate Divine energy. See pages 6 and 7 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["divineMagicII", "divineMagicIII"]
    },
    {
        id: "evocationMagicI",
        name: "Evocation Magic I",
        category: "Magic",
        description: "Evocation lets supers use magical energy and ki to manifest physically tangible constructs. In combination with elemental magic, Evocation lets them use elemental ki blasts or add elemental damage to their melee attacks. The second and third level Evocation feats represent increased ability to harness and shape magical and subtle energies. See pages 8 - 11 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "evocationMagicII",
        name: "Evocation Magic II",
        category: "Magic",
        description: "Evocation lets supers use magical energy and ki to manifest physically tangible constructs. In combination with elemental magic, Evocation lets them use elemental ki blasts or add elemental damage to their melee attacks. The second and third level Evocation feats represent increased ability to harness and shape magical and subtle energies. See pages 8 - 11 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["evocationMagicI"]
    },
    {
        id: "evocationMagicIII",
        name: "Evocation Magic III",
        category: "Magic",
        description: "Evocation lets supers use magical energy and ki to manifest physically tangible constructs. In combination with elemental magic, Evocation lets them use elemental ki blasts or add elemental damage to their melee attacks. The second and third level Evocation feats represent increased ability to harness and shape magical and subtle energies. See pages 8 - 11 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["evocationMagicI", "evocationMagicII"]
    },
    {
        id: "cosmicMagicI",
        name: "Cosmic Magic I",
        category: "Magic",
        description: "Cosmic magic gives supers power over gravity and the space-time continuum; eventually they can learn to travel between dimensions. So, the domain of cosmic magic is not just the material world and physics but also the supernatural layers of reality and metaphysics. There are many powers that proficiency with this school of magic can grant, but some of the main ones relevant to supers are: level 1 improves their step power and gives them some control over gravity and pocket dimensions, level 2 gives them the ability to teleport by warping space time and the ability to temporarily phase into another dimension to avoid attacks, and level 3 lets them travel in between the physical universe and Otherworld or Hell. Proficiency with Cosmic magic plus other schools of magic can grant a few other useful powers. See pages 12 and 13 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "cosmicMagicII",
        name: "Cosmic Magic II",
        category: "Magic",
        description: "Cosmic magic gives supers power over gravity and the space-time continuum; eventually they can learn to travel between dimensions. So, the domain of cosmic magic is not just the material world and physics but also the supernatural layers of reality and metaphysics. There are many powers that proficiency with this school of magic can grant, but some of the main ones relevant to supers are: level 1 improves their step power and gives them some control over gravity and pocket dimensions, level 2 gives them the ability to teleport by warping space time and the ability to temporarily phase into another dimension to avoid attacks, and level 3 lets them travel in between the physical universe and Otherworld or Hell. Proficiency with Cosmic magic plus other schools of magic can grant a few other useful powers. See pages 12 and 13 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["cosmicMagicI"]
    },
    {
        id: "cosmicMagicIII",
        name: "Cosmic Magic III",
        category: "Magic",
        description: "Cosmic magic gives supers power over gravity and the space-time continuum; eventually they can learn to travel between dimensions. So, the domain of cosmic magic is not just the material world and physics but also the supernatural layers of reality and metaphysics. There are many powers that proficiency with this school of magic can grant, but some of the main ones relevant to supers are: level 1 improves their step power and gives them some control over gravity and pocket dimensions, level 2 gives them the ability to teleport by warping space time and the ability to temporarily phase into another dimension to avoid attacks, and level 3 lets them travel in between the physical universe and Otherworld or Hell. Proficiency with Cosmic magic plus other schools of magic can grant a few other useful powers. See pages 12 and 13 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["cosmicMagicI", "cosmicMagicII"]
    },
    {
        id: "transmutationMagicI",
        name: "Transmutation Magic I",
        category: "Magic",
        description: "Transmutation magic lets supers alter matter and energy. This could be direct physical alteration, or it could be alteration of physical, energetic, or magical properties. This alteration is usually temporary, but at higher levels it might be possible to transmute something semi-permanently. Supers can use transmutation magic to change properties such as mass, time rate, and size. Transmutation has synergy with a few other magic schools. See pages 14 - 17 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "transmutationMagicII",
        name: "Transmutation Magic II",
        category: "Magic",
        description: "Transmutation magic lets supers alter matter and energy. This could be direct physical alteration, or it could be alteration of physical, energetic, or magical properties. This alteration is usually temporary, but at higher levels it might be possible to transmute something semi-permanently. Supers can use transmutation magic to change properties such as mass, time rate, and size. Transmutation has synergy with a few other magic schools. See pages 14 - 17 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["transmutationMagicI"]
    },
    {
        id: "transmutationMagicIII",
        name: "Transmutation Magic III",
        category: "Magic",
        description: "Transmutation magic lets supers alter matter and energy. This could be direct physical alteration, or it could be alteration of physical, energetic, or magical properties. This alteration is usually temporary, but at higher levels it might be possible to transmute something semi-permanently. Supers can use transmutation magic to change properties such as mass, time rate, and size. Transmutation has synergy with a few other magic schools. See pages 14 - 17 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["transmutationMagicI", "transmutationMagicII"]
    },
    {
        id: "arcaneMagicI",
        name: "Arcana Magic I",
        category: "Magic",
        description: "The Arcana school is concerned with the nature and workings of magic and of the magic reality warping field itself. Arcana specialists are highly attunted to magic. They learn to channel magic more efficiently; they are better at detecting magic and at analyzing magical auras; they can learn to nullify, reflect, or absorb spells cast at them; and they get the ability to create, mend, or destroy enchanted items. This magic school has synergy with many others. See pages 17 - 19 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "arcaneMagicII",
        name: "Arcana Magic II",
        category: "Magic",
        description: "The Arcana school is concerned with the nature and workings of magic and of the magic reality warping field itself. Arcana specialists are highly attunted to magic. They learn to channel magic more efficiently; they are better at detecting magic and at analyzing magical auras; they can learn to nullify, reflect, or absorb spells cast at them; and they get the ability to create, mend, or destroy enchanted items. This magic school has synergy with many others. See pages 17 - 19 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["arcaneMagicI"]
    },
    {
        id: "arcaneMagicIII",
        name: "Arcana Magic III",
        category: "Magic",
        description: "The Arcana school is concerned with the nature and workings of magic and of the magic reality warping field itself. Arcana specialists are highly attunted to magic. They learn to channel magic more efficiently; they are better at detecting magic and at analyzing magical auras; they can learn to nullify, reflect, or absorb spells cast at them; and they get the ability to create, mend, or destroy enchanted items. This magic school has synergy with many others. See pages 17 - 19 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["arcaneMagicI", "arcaneMagicII"]
    },
    {
        id: "shadowMagicI",
        name: "Shadow Magic I",
        category: "Magic",
        description: "Shadow magic is opposed to Divine magic. It is rare but not unheard of for a mage to become skilled at channeling the dark and light sides of magic, but it is impossible to truly devote oneself to both. Shadow magic can grant dark powers over life and death to those who are willing to go against their better natures to learn to channel it, but it is inherently evil with a tendency to corrupt its users. See pages 19 - 21 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "shadowMagicII",
        name: "Shadow Magic II",
        category: "Magic",
        description: "Shadow magic is opposed to Divine magic. It is rare but not unheard of for a mage to become skilled at channeling the dark and light sides of magic, but it is impossible to truly devote oneself to both. Shadow magic can grant dark powers over life and death to those who are willing to go against their better natures to learn to channel it, but it is inherently evil with a tendency to corrupt its users. See pages 19 - 21 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["shadowMagicI"]
    },
    {
        id: "shadowMagicIII",
        name: "Shadow Magic III",
        category: "Magic",
        description: "Shadow magic is opposed to Divine magic. It is rare but not unheard of for a mage to become skilled at channeling the dark and light sides of magic, but it is impossible to truly devote oneself to both. Shadow magic can grant dark powers over life and death to those who are willing to go against their better natures to learn to channel it, but it is inherently evil with a tendency to corrupt its users. See pages 19 - 21 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["shadowMagicI", "shadowMagicII"]
    },
    {
        id: "faerieMagicI",
        name: "Faerie Magic I",
        category: "Magic",
        description: "Faerie magic is tied to nature spirits and other beings who inhabit regions close to the astral plane. It is used by these beings to fulfill the purpose for which they were originally created, which is to watch over the animals, plants, fungi, and other living things that belong to the natural world. Mortals can also learn to harness this type of magic to gain powers that affect living things directly at the biological level as well as at the energetic, magical, or spiritual levels. See pages 21 - 23 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "faerieMagicII",
        name: "Faerie Magic II",
        category: "Magic",
        description: "Faerie magic is tied to nature spirits and other beings who inhabit regions close to the astral plane. It is used by these beings to fulfill the purpose for which they were originally created, which is to watch over the animals, plants, fungi, and other living things that belong to the natural world. Mortals can also learn to harness this type of magic to gain powers that affect living things directly at the biological level as well as at the energetic, magical, or spiritual levels. See pages 21 - 23 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["faerieMagicI"]
    },
    {
        id: "faerieMagicIII",
        name: "Faerie Magic III",
        category: "Magic",
        description: "Faerie magic is tied to nature spirits and other beings who inhabit regions close to the astral plane. It is used by these beings to fulfill the purpose for which they were originally created, which is to watch over the animals, plants, fungi, and other living things that belong to the natural world. Mortals can also learn to harness this type of magic to gain powers that affect living things directly at the biological level as well as at the energetic, magical, or spiritual levels. See pages 21 - 23 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["faerieMagicI", "faerieMagicII"]
    },
    {
        id: "enchantmentMagicI",
        name: "Enchantment Magic I",
        category: "Magic",
        description: "The Enchantment school of magic works directly on the minds and hearts of other intelligent beings. It is usually used to control or manipulate them, but it has some benign uses as well. It is a very powerful type of magic, but mastering it requires a strong will as well as a lot of subtlety and natural empathic ability. See pages 23 - 25 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "enchantmentMagicII",
        name: "Enchantment Magic II",
        category: "Magic",
        description: "The Enchantment school of magic works directly on the minds and hearts of other intelligent beings. It is usually used to control or manipulate them, but it has some benign uses as well. It is a very powerful type of magic, but mastering it requires a strong will as well as a lot of subtlety and natural empathic ability. See pages 23 - 25 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["enchantmentMagicI"]
    },
    {
        id: "enchantmentMagicIII",
        name: "Enchantment Magic III",
        category: "Magic",
        description: "The Enchantment school of magic works directly on the minds and hearts of other intelligent beings. It is usually used to control or manipulate them, but it has some benign uses as well. It is a very powerful type of magic, but mastering it requires a strong will as well as a lot of subtlety and natural empathic ability. See pages 23 - 25 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["enchantmentMagicI", "enchantmentMagicII"]
    },
    {
        id: "illusionMagicI",
        name: "Illusion Magic I",
        category: "Magic",
        description: "Illusion magic gives skilled users the ability to create convincing illusions. These may be made of real light and sound, though they lack physical substance unless Evocation magic is also used. Illusion can be especially effective against opponents who don't have a way of telling the caster's llusions from reality. Some powers useful to supers include making illusory copies of themselves while fighting, disguising themselves or others to look like someone else while adventuring, making themselves partially or fully invisible, or tricking their opponents in order to gain advantage during combat. See pages 25 - 27 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "illusionMagicII",
        name: "Illusion Magic II",
        category: "Magic",
        description: "Illusion magic gives skilled users the ability to create convincing illusions. These may be made of real light and sound, though they lack physical substance unless Evocation magic is also used. Illusion can be especially effective against opponents who don't have a way of telling the caster's llusions from reality. Some powers useful to supers include making illusory copies of themselves while fighting, disguising themselves or others to look like someone else while adventuring, making themselves partially or fully invisible, or tricking their opponents in order to gain advantage during combat. See pages 25 - 27 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["illusionMagicI"]
    },
    {
        id: "illusionMagicIII",
        name: "Illusion Magic III",
        category: "Magic",
        description: "Illusion magic gives skilled users the ability to create convincing illusions. These may be made of real light and sound, though they lack physical substance unless Evocation magic is also used. Illusion can be especially effective against opponents who don't have a way of telling the caster's llusions from reality. Some powers useful to supers include making illusory copies of themselves while fighting, disguising themselves or others to look like someone else while adventuring, making themselves partially or fully invisible, or tricking their opponents in order to gain advantage during combat. See pages 25 - 27 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: ["illusionMagicI", "illusionMagicII"]
    },
    {
        id: "proficientUltraInstinct",
        name: "Proficient Ultra Instinct",
        category: "Techniques",
        description: "Requires Z Fighter and level 27."
        +
        "\n  - Additional +2 combat proficiency bonus, ac, and qp regeneration while using the UI god form. +1 additional use per week of god ki.",
        levelRequirement: 27,
        prerequisites: []
    },
    {
        id: "masteredUltraInstinct",
        name: "Mastered Ultra Instinct",
        category: "Techniques",
        description: "Requires Z Fighter, Proficient UI, and level 29."
        +
        "\n  - Additional +2 combat proficiency bonus, ac, and qp regeneration while using the UI god form. +1 additional use per week of god ki.",
        levelRequirement: 29,
        prerequisites: []
    },
    {
        id: "hakai",
        name: "Hakai",
        category: "Techniques", // TO DO: Resume here, rewrite the text I changed
        description: "This feat is for mortals, not Destroyer gods. Hakai requires Ultra Ego (the neutral version of God Form that Z Fighters get) and level 27."
        +
        "\n  – You have learned to use energy of destruction as a technique while Ultra Ego is active. You can use this for energy blasts but not for a Hakai aura unless you actually become a Destroyer god. As an energy attack, Hakai can annihilate (disintegrate and utterly destroy) objects, living beings, and even spirits or souls. Hakai as a ki blast is usually concentrated into an orb but could be used as a blast. Either way, it uses two consecutive actions or one full round action and does the same damage. It costs 8 qp per dice and uses the 20 sided dice; you don't double the damage after rolling. If it does enough damage to destroy its target, the target is completely annihilated (even their subtle bodies in the case of living beings). In addition, it ignores all damage resistance (DR) and costs 1 qp per point of damage to resist with super qi."
        +
        "\n  – If you are damaged by Hakai energy, you begin to disintegrate and you take 50 hp worth of damage per round. You can stop this effect with divine ki that is pure enough (for instance, transforming into the good alignment god form or receiving healing from a powerful angel), by nullifying the source of the Hakai effect (defeating your opponent or knocking them out of destroyer mode), or by removing the part of you that is disintegrating. You can reduce damage from disintegration at a rate of 1 qp per -1 hp."
        +
        "\n  – Hakai can be used up to 2 times per encounter (by mortals with this feat; gods of destruction can use it more often). Taking this feat gives you +1 uses of god ki per week.",
        levelRequirement: 27,
        prerequisites: []
    },
    {
        id: "demigodOfDestruction",
        name: "Demigod of Destruction",
        category: "Techniques",
        description: "This feat requires Ultra Ego and Hakai and level 29."
        +
        "\n  – This feat gives +1 uses of god ki per week and +2 uses of Hakai per encounter. The user is still mortal and doesn't get the Hakai aura because they are not considered a true Destroyer god.",
        levelRequirement: 29,
        prerequisites: []
    },
    {
        id: "shadowVampire",
        name: "Shadow Vampire",
        category: "Techniques",
        description: "Only for Sages and Healers who have achieved the evil god form and become 'demons'."
        +
        "\n  – Heal is replaced by drain life force (vampiric regeneration). This power requires a successful touch attack each round. The attacker and defender make opposed charisma checks, and if the defender wins they get an opportunity attack which can disrupt the attempt to drain their energy if they hit and do damage. You can only use 1 dice per round to drain life force, and you add cha instead of wis. You lose the dice if you are interrupted."
        +
        "\n  - Cure poison and disease and replaced by 'inspire dark affliction', and 'remove curse' is replaced by 'bestow curse'. Up to you and your GM what kinds of afflictions and curses the character can use. Afflictions include poisons, diseases, or energy sicknesses affecting the physical and subtle bodies, while curses are stronger and potentially can have more magical complexity than regular afflictions. Optionally, instead of rebuking undead, you can control them. If you choose this route your drain life force ability can heal undead, and inspire dark affliction can be used to buff them. You can take these shadow/vampire/necromancer themed powers as far as you want. Your GM must make sure the effect magnitudes and qp costs are reasonable. You can look at the powers from the Shadow magic school to get an idea of how to do that.",
        levelRequirement: 27,
        prerequisites: []
    },
    {
        id: "evilContainmentWave",
        name: "Evil Containment Wave",
        category: "Techniques",
        description: "This technique requires the super to be at least level 5 (Advanced Qi Cultivation users like Roshi can be any level, but this power still costs an upgrade slot)."
        +
        "\n  – Evil containment wave is a power that requires preparation before it can be used in combat. It takes 1d4 hours to prepare the container to be used to imprison the villain. The 'villain' is any evil aligned being, as long as their AL is not more than twice your own. Also, this does not work on angels or gods."
        +
        "\n  – In combat, you use evil containment wave like a regular spell – it costs a full round action or two consecutive actions. You must roll a ranged touch attack to which you can add your wisdom modifier (use base form wis); your target can make a wisdom saving throw. If you win a deception roll opposed by your target's sense motive roll, you can get advantage on your ranged touch attack. If you lose, your opponent gets an attack of opportunity against you or your container if they know what's going on."
        +
        "\n  – If you succeed on your ranged touch attack, it requires a few seconds to put the villain in the container, so you provoke opportunity attacks from nearby foes. If you take damage and fail a concentration check, the spell fails. If your character is not epic level, using this power costs them their life, even if they are interrupted before imprisoning their target. Otherwise, it can be used 1 + con times per week.",
        levelRequirement: 5,
        prerequisites: []
    },
    {
        id: "triBeamCannon",
        name: "Tri-beam cannon",
        category: "Techniques",
        description: "The tri-beam cannon has more power than regular ki blast techniques but it costs the user some of their life force. It requires at least level 5."
        +
        "\n  – This technique requires a full round action or two consecutive actions."
        +
        "\n  – Each dice does d20 damage, and it costs the user 10 hp per dice as well as 4 qp per dice. Dodging this requires a making a DC 10 + (number of dice used) + wis + cha dexterity saving throw. If you have step, you can use it to add +5 to your saving throw."
        +
        "\n  – Add wis + cha after rolling damage. Z Fighters then multiply by 2, or Mystics by 1.5."
        +
        "\n  – The range limit is 100 ft, and the aoe is by default a 4x4 20 ft square area. For each additional 1x1 (i.e. 5x5, 6x6, and so on), it costs an additional 5 hp and 2 qp per dice, and the dexterity saving throw DC is increased by 5."
        +
        "\n  – The tri-beam cannon is only useable 1 + con times per encounter.",
        levelRequirement: 5,
        prerequisites: []
    },
    {
        // Supers should not be able to select this - design the prerequisites so it doesn't show up
        id: "undeath",
        name: "Undeath",
        category: "Techniques",
        description: "This is a feat for non-good Witches or Channelers that requires level 11."
        +
        "\n  – Your character becomes undead (like a master shadow mage). They don't age but are still subject to entropy so may need to absorb ME periodically. Your maximum level increases to 20.",
        levelRequirement: 11,
        prerequisites: []
    },
    {
        // Supers should not be able to select this - design the prerequisites so it doesn't show up
        id: "ageglessness",
        name: "Agelessness",
        category: "Techniques",
        description: "This is a feat for Witches and Channelers. It requires level 9."
        +
        "\n  – Your character becomes a Fae (like a super who has mastered Faerie magic). They still age but only at a rate of 1 year per decade. Your maximum level increases to 20. You can use ritual magic to enter the realm of the Fae, and you no longer dream.",
        levelRequirement: 11,
        prerequisites: []
    },
    {
        id: "improvedHomingAttack",
        name: "Improved Homing Attack",
        category: "Techniques",
        description: "Arcane Mystics get this ability automatically at first level. Other supers who want to use this technique require an intelligence of at least 13 and proficiency in the arcana skill (which requires the ability to channel magic as well as ki)."
        +
        "\n  – You can spend +1 qp per dice to add your intelligence modifier (int) to attack rolls with ki blasts, elemental attacks, and magical or telekinetic projectiles. This is similar to Homing Ki Blast from page 50 of the main manual; you can learn that technique separately, but you can't add both your int and wis+cha to an attack with a ki blast. You can use improved homing attack to feint with a ki blast and get a bonus to attack using your deception skill (see 'cunning warrior' on page 2 of DBZ Arcana).",
        levelRequirement: 3,
        prerequisites: [],
        stateKey: "improvedHomingAttack",
        stateValue: true
    },
    {
        id: "splitKiBlast",
        name: "Split ki blast",
        category: "Techniques",
        description: "After or while launching an orb shaped ki blast, you can split it into multiple weaker blasts that can target the same foe or multiple foes. These projectiles can benefit from improved homing atack or homing ki blast if you use one of them on the main blast."
        +
        "\n  – Your base ki dice before any bonus dice you get from transformations determine how many blasts you can split from the main one. For instance, if your maximum ki dice is 8d6 and you use an action to charge a blast with 8 ki dice, then you can split that blast into up to 8 individual weaker blasts that can target separate foes. Each blast takes a penalty to attack equal to -1 * (total number of ki blasts)."
        +
        "\n  – If using deception with split ki blast to split a blast at the last second (see cunning warrior on page 2), you get a +5 to your deception check."
        +
        "\n  – Super ki blast volley is stronger than this ability but can't be used to attack multiple foes that are very far apart.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "multiKiBlast",
        name: "Multi-ki blast",
        category: "Techniques",
        description: "This feat requires improved homing attack or homing ki blast."
        +
        "\n  – You can control up to 3 + int ki blasts at once and use your power to make them home in on your foe(s). The multi-ki blast technique is usually used with orbs or disks. You can summon all 3 + int ki blasts using one full round action or two consecutive actions, but each blast is limited to half your maximum ki dice. The ki blasts can orbit you or float nearby. You can attack with one or more of these ki blasts as part of the full round action or two consecutive actions, or you can wait to use them. They get advantage if used as a reaction for an opportunity attack; if you attack with one or more blasts using a single action, the number of projectiles you attack with at once applies a -1 * (number of blasts) penalty to each attack unless all the blasts target a single foe."
        +
        "\n  – Normally, improved homing attack must be used with multi-ki blast in order to control the individual blasts, so each ki blast costs an extra 1 qp per dice. However, for supers who aren't Arcane Mystics, it is also possible to use multi-ki blast with the homing ki blast technique if the user doesn't have improved homing attack."
        +
        "\n  – Multi-ki blast is particularly useful when fighting against multiple foes, but can be used effectively against a single opponent as well.",
        levelRequirement: 3,
        prerequisites: []
    }
];

// #endregion

// #region Class Features

window.classFeatures = [
    
    // Z Fighter and Sage: armor and weapon proficiencies, selectable skill proficiencies - saving throw proficiencies are already listed in the character sheet. could make it so skill proficiencies are also handled by the character sheet, with only certain ones and a certain number of them being selectable?)
    {
        id: "zfighterproficiencies",
        name: "Z Fighter Proficiencies",
        category: "Z Fighters",
        description: "Weapon and armor proficiencies include: unarmed strike, melee weapons (if they are not magical or otherwise especially durable, they are likely to break past the first few levels). Can wear light ormedium high tech armor that applies minimal penalty to movement speed or dexterity. Z Fighters get 3 + int skills at level 1 from: acrobatics (dexterity), athletics (strength), knowledge: metaphysics(intelligence), insight (wisdom), concentration (wisdom), perception (wisdom), or otherskills you want to be available to them (i.e. arcana or alchemy for supers with magic).",
        levelgranted: 1
    },
    {
        id: "sagehealerproficiencies",
        name: "Sage Proficiencies",
        category: "Sages and Healers",
        description: "Weapon and armor proficiencies include: unarmed strikes, ki blasts, and melee weapons. Elemental magic uses the full proficiency bonus and so do magical attacks as well as other abilities unless it states otherwise. Sages get 3 + int skills at level 1, plus concentration: All sages or healers must spend hours in meditation, so they automatically start out with the concentration (wisdom) skill. In addition, they start out with 3 + int skills from: knowledge: metaphysics (intelligence), insight (wisdom), perception (wisdom), medicine (intelligence), arcana (intelligence), alchemy (wisdom), knowledge: divine (intelligence), knowledge: aliens (intelligence) or other skills you want to be available to this character (particularly knowledge skills). Proficiency in medicine gives a +2 synergy bonus when using the heal skill (heal is a wisdom based skill that is granted automatically at level 3).",
        levelgranted: 1
    },
    {
        id: "uncannydodgewistoac",
        name: "Uncanny Dodge/WIS to AC",
        category: "All Supers",
        description: "Psychic perception means it is hard to surprise you, and you don't lose your dexterity to ac unless the opponent is an android concealing its energy (for instance in low power mode) or is using magic to conceal itself, or is really far away. You also get wis to ac, even if you are unable to see or hear your foe.",
        levelgranted: 1
    },
    {
        id: "classfeaturepsychic",
        name: "Psychic Attunement",
        category: "All Supers",
        description: "Your character gains basic telepathy and telekinesis. As their power level increases, telekinesis becomes stronger and other powers become available. See pages 22 through 25 of the manual.",
        levelgranted: 1
    },
    {
        id: "classfeaturehardenedbody",
        name: "Hardened Body",
        category: "All Supers",
        description: "Super qi allows you to block or absorb damage from various sources. You can ignore the first (your adjusted level) points of damage from an attack with a physical damage type only (it doesn't apply vs energy attacks or elemental effects).",
        levelgranted: 1
    },
    {
        id: "classfeatureabsorbantbodyforcefield",
        name: "Absorbant Body and Force Field",
        category: "All Supers",
        description: "Absorbing damage with super qi costs 1 qp per 1 point of bludgeoning, slashing, ballistic (most types of bullets), sonic, fire, or cold damage, and 2 qp per 1 point of damage from piercing damage or energy attacks. You are weak to electricity and magical acid damage without the respective Air or Earth Magic Proficiencies, and damage from laser weapons is hard to block with your force field without both Air and Fire Magic Proficiencies. These all cost 4 qp per point of damage to negate. You have to have dexterity to ac to use super qi to defend yourself unless you declare on your turn that you are bracing for an attack and then lose your turn (supers can still absorb damage with qp if stunned). The force field is normally skin tight, but you can erect a force bubble to use against energy attacks only as an action or reaction. The bubble protects your equipment and clothing as well as your body. However, maintaining it requires a DC 12 concentration check each turn.",
        levelgranted: 1
    },
    {
        id: "classfeaturehighjumps",
        name: "High Jumps and Slow Fall",
        category: "All Supers",
        description: "You can't fly until level 5, but starting at level one your jump height and distance is doubled. At level 2 your jmp height and distance are tripled; at level 3 they are quintupled and you gain the slow fall ability. At level 4 your maximum jump height or distance is multiplied by double your character level.",
        levelgranted: 1
    },
    {
        id: "kiblastsandkiwave",
        name: "Ki Blasts and Ki Wave",
        category: "All Supers",
        description: "You can use your combat proficiency bonus plus your dexterity bonus to attack with burning qi techniques (ki blasts). After rolling for damage and adding wis and cha to the result, Z Fighters double the damage before applying it to a target (extra damage from crits is not doubled). Increased damage with ki blasts reflects their combat specialization and intense training with these techniques. Only damage from ki blasts is doubled – ki wave is not affected. Ki wave is a cone aoe attack if used at a distance, but you can also add up to half your maximum ki wave dice to a melee attack. You have to pay the qp before making your attack roll. If you miss you also lose the super qi points.",
        levelgranted: 2
    },
    {
        id: "classfeaturesmite",
        name: "Smite",
        category: "All Supers",
        description: "You can add an additional 0.5 * (str + melee damage bonus) damage to a single melee attack. The attack uses only half your proficiency bonus. If the target doesn't absorb the damage with super qi, they must make a DC 18 constitution saving throw or be stunned for 1 round (non-supers without armor or iron body are instantly KO'd). On a critical hit, the stun DC increases to 20 and the duration increases to 1d4-1 rounds (min 1 round). Even if you have extra actions, you can only use this once per turn. Costs 12 qp and you take -4 to ac until your next turn. You cannot use this the same round as flurry of blows.",
        levelgranted: 3
    },
    {
        id: "classfeatureflurryofblows",
        name: "Flurry of Blows",
        category: "All Supers",
        description: "You can spend 6 qp per attack to get extra attacks per round. The maximum amount of extra attacks is based on your level (shown in the table on pages 14 and 15 of the manual). Each 6 qp applies to a single attack action and allows you to turn one attack into two attacks, but each attack is at -4 and uses only half your melee damage bonus. Flurry i applies to your first attack action, flurry ii (granted at level 12) to your second, and flurry iii (granted at level 24) to your third attack.",
        levelgranted: 3
    },
    {
        id: "conditioningi",
        name: "Conditioning I",
        category: "Z Fighters",
        description: "At levels 4, 9, 14, and 19 you get +1 to a physical attribute of your choice. Conditioning i, ii, iii, and iv are for Z Fighters only.",
        levelgranted: 4,
        bonusSlots: [
        {
            allowedAbilityIds: [
                "strengthupgrade",
                "dexterityupgrade",
                "constitutionupgrade"
            ]
        }
    ]
    },
    {   
        id: "conditioningii",
        name: "Conditioning II",
        category: "Z Fighters",
        description: "At levels 4, 9, 14, and 19 you get +1 to a physical attribute of your choice. Conditioning i, ii, iii, and iv are for Z Fighters only.",
        levelgranted: 9,
        bonusSlots: [
        {
            allowedAbilityIds: [
                "strengthupgrade",
                "dexterityupgrade",
                "constitutionupgrade"
            ]
        }]
    },
    {
        id: "conditioningiii",
        name: "Conditioning III",
        category: "Z Fighters",
        description: "At levels 4, 9, 14, and 19 you get +1 to a physical attribute of your choice. Conditioning i, ii, iii, and iv are for Z Fighters only.",
        levelgranted: 14,
        bonusSlots: [
        {
            allowedAbilityIds: [
                "strengthupgrade",
                "dexterityupgrade",
                "constitutionupgrade"
            ]
        }]
    },
    {
        id: "conditioningiv",
        name: "Conditioning IV",
        category: "Z Fighters",
        description: "At levels 4, 9, 14, and 19 you get +1 to a physical attribute of your choice. Conditioning i, ii, iii, and iv are for Z Fighters only.",
        levelgranted: 19,
        bonusSlots: [
        {
            allowedAbilityIds: [
                "strengthupgrade",
                "dexterityupgrade",
                "constitutionupgrade"
            ]
        }]
    },
    {
        id: "classfeature_drpenetration",
        name: "DR Penetration",
        category: "All Supers",
        description: "Dense body increases the ability of your unarmed strikes to penetrate damage resistance and armor, so each point of damage counts twice against damage resistance or damage reduction. This does not change the rate at which opponents absorb damage with qp, but it is effective against hardened or iron body.",
        levelgranted: 4
    },
    {
        id: "martialartsi",
        name: "Martial Arts I",
        category: "Z Fighters",
        description: "Z Fighters (not Sages or Healers) get a +1 to attacks at levels 5, 15, and 21 (for a total of +3) and can use traditional martial arts techniques though martial arts for supers is different.",
        levelgranted: 5
    },
    {
        id: "martialartsii",
        name: "Martial Arts II",
        category: "Z Fighters",
        description: "Z Fighters (not Sages or Healers) get a +1 to attacks at levels 5, 15, and 21 (for a total of +3) and can use traditional martial arts techniques though martial arts for supers is different.",
        levelgranted: 15
    },
    {
        id: "martialartsiii",
        name: "Martial Arts III",
        category: "Z Fighters",
        description: "Z Fighters (not Sages or Healers) get a +1 to attacks at levels 5, 15, and 21 (for a total of +3) and can use traditional martial arts techniques though martial arts for supers is different.",
        levelgranted: 21
    },
    {
        id: "drpenetration",
        name: "DR Penetration",
        category: "All Supers",
        description: "Dense body increases the ability of your unarmed strikes to penetrate damage resistance and armor, so each point of damage counts twice against damage resistance or damage reduction. This does not change the rate at which opponents absorb damage with qp, but it is effective against hardened or iron body.",
        levelgranted: 4
    },
    {
        id: "classfeatureflight",
        name: "Flight",
        category: "All Supers",
        description: "You are no longer limited to high jumps and can fly! Base flight speed goes up a little because of practice, but is mainly dependent on power level and altered time rate. It doesn't require qp to hover or fly at up to your base flight speed. Boosting past your maximum flight speed costs an additional 1 qp per 50 ft (minimum 1 qp), and is capped at twice your base flight speed (including movement bonuses from transformations). Your top speed is 10x your flight speed without spending additional qp or up to 10x your boost speed while using maximum boost, and you can accelerate by one increment of your speed per round as a full round action.",
        levelgranted: 5
    },
    {
        id: "classfeaturestep",
        name: "Step",
        category: "All Supers",
        description: "Your character gains the ability to momentarily phase into the hyperspace dimension for rapid movement that appears similar to teleportation. See pages 3, 14, 22, and 24-25 in the manual.",
        levelgranted: 1
    },
    {
        id: "bulletproof",
        name: "Bulletproof",
        category: "All Supers",
        description: "You can shrug off mundane projectiles such as bullets that deal less than (5 + your adjusted level) points of damage.",
        levelgranted: 7
    },
    {
        id: "interceptprojectile",
        name: "Intercept Projectile",
        category: "All Supers",
        description: "You can use a reaction against a foe firing a projectile at you to catch or deflect bullets, arrows, or bolts.",
        levelgranted: 7
    },
    {
        id: "dedication",
        name: "Dedication",
        category: "Sages and Healers",
        description: "You have devoted your life to service of the greater good and to becoming holy. This allows you to learn various abilities such as healing with qp, but your ki blasts are weaker (you deal half damage with them compared to Z Fighters). You can't use the Berserk or Super Saiyan transformations. Also, since you are less focused on combat, you don't get the additional bonuses to attack at levels 5, 15, and 21 that Z Fighters get.",
        levelgranted: 1
    },
    {
        id: "classfeatureastralprojection",
        name: "Astral Projection",
        category: "Sages and Healers",
        description: "Sages learn to rely on this ability and can explore the real world and spirit worlds in their astral body. They can instantaneously return to their bodies if they encounter danger, or can use rebuke undead to banish unfriendly spirits they encounter.",
        levelgranted: 1
    },
    {
        id: "classfeaturerebuke",
        name: "Rebuke Undead or Demon",
        category: "Sages and Healers",
        description: "While traveling the spirit realm in your astral body or dealing with a troublesome entity haunting the material plane, you can roll proficiency + wis + cha against a spirit, demon, or other astral entity's wis + cha. If you succeed, it is banished and must flee and avoid you for 1d4 hours. In order to make a spirit or entity avoid a person or location, you may need to also use some kind of divine focus or talisman (requires a DC 10 + (half the entity's level) knowledge: divine check to figure out what is required). If dealing with a physically manifested demon, undead, or possessed person, you can spend 2 qp per level of the entity to use this ability to debuff it and give it a -4 to proficiency checks and ac for 1d4 + cha rounds. If you win by 10 or more points and the target's level is not higher than yours, you can banish the target back to the spirit realm or underworld (banishment destroys an undead's physical body). Powerful spirits, demons, or undead can use their proficiency bonus for the opposed roll, while weaker ones can only use wis + cha.",
        levelgranted: 2
    },
    {
        id: "classfeatureheal",
        name: "Heal",
        category: "Sages and Healers",
        description: "You gain proficiency with the heal skill and can use it for supernatural healing. You get dice to use for healing based on your level, as shown in the table on pages 34-35 of the manual. You can spread these dice out over a single encounter. Each attempt at healing takes at least a full round action. You can spread out the healing dice over multiple rounds in order to get more bonus from wis, but you must make a DC 15 healing check each round or else fail the attempt and lose the qp and dice you spent. Healing costs 2 qp per dice used. In order to restore your healing dice, you must rest or meditate for at least an hour.",
        levelgranted: 3
    },
    {
        id: "classfeatureremovepoison",
        name: "Heal: Remove Poison",
        category: "Sages and Healers",
        description: "Get 'Remove Poison' at level 6. Healing a poison costs a healing dice and requires a DC (12 + 1 per point of attribute damage) heal check. At level 13 you get a +2 bonus to your heal checks to remove poisons, and at level 18 you get another +2 bonus. This also works against Shadow school debuffs that reduce attribute points.",
        levelgranted: 6
    },  
    {
        id: "classfeatureremovedisease",
        name: "Heal: Remove Disease",
        category: "Sages and Healers",
        description: "Get 'Remove Disease' at level 11. It requires a heal check (DC 12 for the common cold up to DC 25 for an advanced bioweapon or powerful supernatural affliction) and 1d4 hours of study and meditation outside combat. At level 18 you get a +2 bonus to your heal checks, and making a heal check only takes 1d4 * 15 minutes outside combat. This power also works against 'dark afflictions' that aren't considered poisons.",
        levelgranted: 11
    },
    {
        id: "classfeatureremovecurse",
        name: "Heal: Remove Curse",
        category: "Sages and Healers",
        description: "Get remove curse once per week at level 18. At level 23, you can attempt to remove a curse once per day. Proficiency in knowledge: metaphysics and knowledge: divine each provide a +2 synergy bonus to the heal check. Heal DC is based on strength of the curse (DC 15 for a weak curse from an irritated witch, or up to DC 30 for something extreme). Removing a curse might sometimes be more complicated than a single heal check, but a successful check will at least enable you to learn what must be done.",
        levelgranted: 18
    },
    {
        id: "classfeatureexpertise",
        name: "Expertise",
        category: "Sages and Healers",
        description: "Like all classes, Sages or Healers can learn a new technique, transformation, feat, skill, or get +1 to a single atribute at level 3 and each odd level after that. However, in place of learning a new skill, they can gain expertise in a knowledge skill once or twice. This gives 1.5x or double their proficiency bonus with that skill.",
        levelgranted: 3
    },
    {
        id: "classfeatureexpertise",
        name: "Concentration Expertise",
        category: "Sages and Healers",
        description: "Sages or healers spend so much time in meditation that they become extremely good at focusing their minds and controlling their thoughts. They get 1.5x their proficiency bonus on concentration checks.",
        levelgranted: 4
    },
    {
        id: "reliabletelekinesis",
        name: "Reliable Telekinesis",
        category: "Sages and Healers",
        description: "Sages or Healers cannot fail their concentration check on a 1 when using controlled telekinesis. They are also more efficient at using controlled telekinesis, so they get double the range with it (the power available goes down by half every 20 ft from adjacent squares). It still cannot be used within another living thing's body. At this level they also gain expertise in the concentration skill, and get 1.5x their proficiency bonus when using it. Expertise in concentration cannot be taken a second time.",
        levelgranted: 4
    },
    {
        id: "classfeatureclairvoyance",
        name: "Clairvoyance",
        category: "Sages and Healers",
        description: "Instead of scrying like witches do, they can just tap into the world's energy network and be aware of things, or communicate with allies on other planes. Totally up to the game master how to handle this.",
        levelgranted: 5
    },
    {
        id: "elementalmastery",
        name: "Elemental Mastery",
        category: "Sages and Healers",
        description: "At levels 7, 15, and 20 the Sage or Healer gains proficiency with one form of elemental magic or they can learn an elemental magic technique (i.e. Storm avatar or Poison Kinesis). If they already have proficiency with all four forms of elemental magic, they can learn any other technique or transformation. Also, Sages or Healers use their full proficiency bonus for offensive elemental spells or other elemental effects."
        +
        "  – Extra Damage and Extended Range with Elemental Effects: After rolling to determine damage with an elemental attack, double the result before applying the damage to a target (except don't double extra damage from crits). Sages and Healers also have double the range for line attacks and 1.5x the aoe or radius for cones and radial effects.",
        levelgranted: 7
    },
    {
        id: "classfeaturebonuselementalmagici",
        name: "Bonus Elemental Technique I",
        category: "Sages and Healers",
        description: "The Sage or Healer gains proficiency with one form of elemental magic or they can learn an elemental magic technique (i.e. Storm avatar or Poison Kinesis). If they already have proficiency with all four forms of elemental magic, they can learn any other technique or transformation.",
        levelgranted: 7
    },
    {
        id: "classfeaturebonuselementalmagicii",
        name: "Bonus Elemental Technique II",
        category: "Sages and Healers",
        description: "The Sage or Healer gains proficiency with one form of elemental magic or they can learn an elemental magic technique (i.e. Storm avatar or Poison Kinesis). If they already have proficiency with all four forms of elemental magic, they can learn any other technique or transformation.",
        levelgranted: 15
    },
    {
        id: "classfeaturebonuselementalmagiciii",
        name: "Bonus Elemental Technique III",
        category: "Sages and Healers",
        description: "The Sage or Healer gains proficiency with one form of elemental magic or they can learn an elemental magic technique (i.e. Storm avatar or Poison Kinesis). If they already have proficiency with all four forms of elemental magic, they can learn any other technique or transformation.",
        levelgranted: 20
    },
    {
        id: "classfeatureextendedlifespan",
        name: "Extended Lifespan",
        category: "Sages and Healers",
        description: "Beyond just having a super qi lineage that grants a longer lifespan, powerful Sages and Healers learn to slow down their aging process. Since they are not always training and using transformations, and instead purifying and conserving their energy, their aging slows down as they gain power. At level 8, they age at half speed; at level 15 they age like a decade is 1 year; at level 21 they barely age at all so that half a century is like 1 year; at level 25 they age imperceptibly so a century is like 1 year."
        +
        "  – Due to their extended lifespan, Sages and Healers can learn an additional intelligence or wisdom based skill every decade for free or gain expertise in a specific knowledge skill. They automatically gain +1 wisdom per every 50 years of life or so, but their base wisdom is still capped at 20 points. It is also possible that they forget previously learned skills or expertise.",
        levelgranted: 8
    },
    {
        id: "classfeatureteaching",
        name: "Teaching",
        category: "Sages and Healers",
        description: "They can teach Z Fighters new techniques or transformations, provided the Z Fighter has a high enough level. A Z Fighter can start training before they are high enough level, but they can't gain the ability until they meet the prerequisites. In order to teach a technique or transformation, they must be high enough level to use it themselves and they must have the knowledge: metaphysics skill. To teach spells or magical techniques they must have knowledge: arcana, and to teach specific techniques like radiant ki blast or Tier III transformations that use god ki, they must have knowledge: divine.",
        levelgranted: 8
    },  
    {
        id: "divinetransformation",
        name: "Divine Transformation",
        category: "All Supers",
        description: "Once a character absorbs god ki, the transformation is permanent – they can sense and channel god ki and they can learn Tier III forms. The only in-game rules requirement is reaching level 21, but you might want to incorporate how they were able to absorb god ki into the character's story or into an adventure. The divine transformation permanently increases wisdom and charisma by 2 (and increases their cap to 22). The lowest Tier III transformation has a reddish aura because that is actually the character applying the Kaioken technique (increased super qi circulation rate) to god ki – unlike with regular Kaioken this doesn't damage the user. So, unlocking the “divine transformation” power is a story achievement required to reach level 21 and it does not actually require an upgrade slot.",
        levelgranted: 21
    }
    // Also have to add all the class features for the Arcane Mystic
        //
];

// #endregion

// #region Skills

// You could incorporate any number of other skills, in particular knowledge skills. For instance, something like knowledge: galactic politics for a high level Kai.
// You get a bonus skill for every point of intelligence modifier you start out with. With an intelligence of 8 or lower you lose a skill, and at 6 or lower you lose two skills. Should calculate and show number of skills available somewhere, but don't actually limit the number of skills you can choose to be proficient in for version 1.0 (also, remember that Sages are supposed to get free skills based on their age)?

/**
  Non-exclusive list: athletics (strength), acrobatics (dexterity), computer use (intelligence), repair (intelligence), security (intelligence), biohacking (intelligence), stealth (dexterity), sleight of hand (dexterity), pilot: mech (dexterity), pilot: vehicle (dexterity), arcana (intelligence), alchemy (wisdom), divination (wisdom), culinary arts (intelligence or wisdom), perform: specific instrument (charisma), persuasion (charisma), intimidate (charisma or strength), deception (charisma), knowledge: nature (intelligence), knowledge: history and current events (intelligence), knowledge: science (intelligence), knowledge: super science (intelligence), knowledge: metaphysics (intelligence), survival (wisdom), medicine (intelligence), insight (wisdom), investigate (intelligence), perception (wisdom), concentration (wisdom), knowledge: general/college educated (intelligence)
 */

const skillProficiencyMultipliers = {
    0: 0,
    1: 1,
    2: 1.5,
    3: 2
};

// AI wrote most of these descriptions, I will not lie
window.skills = [
    {
        id: "athletics",
        name: "Athletics",
        attribute: "strength",
        description: "Used for athletic feats or contests, or to represent the character's level of physical conditioning."
    },
    {
        id: "acrobatics",
        name: "Acrobatics",
        attribute: "dexterity",
        description: "Used for balance, tumbling, and agile movement."
    },
    {
        id: "concentration",
        name: "Concentration",
        attribute: "wisdom",
        description: "Used to maintain focus under difficult conditions."
    },
    {
        id: "arcana",
        name: "Arcana",
        attribute: "intelligence",
        description: "Knowledge of magic, supernatural forces, and related phenomena."
    },
    {
        id: "computerUse",
        name: "Computer Use",
        attribute: "intelligence",
        description: "Used to operate, understand, and manipulate computers and other digital systems."
    },
    {
        id: "repair",
        name: "Repair",
        attribute: "intelligence",
        description: "Used to diagnose, repair, and maintain machines, electronics, and other technological devices."
    },
    {
        id: "security",
        name: "Security",
        attribute: "intelligence",
        description: "Used to bypass or disable locks, alarms, traps, and other security systems."
    },
    {
        id: "biohacking",
        name: "Biohacking",
        attribute: "intelligence",
        description: "Used to understand and manipulate biological systems through medicine, biotechnology, or genetic engineering."
    },
    {
        id: "stealth",
        name: "Stealth",
        attribute: "dexterity",
        description: "Used to move quietly, remain hidden, and avoid detection."
    },
    {
        id: "sleightOfHand",
        name: "Sleight of Hand",
        attribute: "dexterity",
        description: "Used for pickpocketing, concealing objects, and other feats of manual dexterity or misdirection."
    },
    {
        id: "pilotMech",
        name: "Pilot: Mech",
        attribute: "dexterity",
        description: "Used to operate mechs and other large piloted machines, especially during difficult or dangerous maneuvers."
    },
    {
        id: "pilotVehicle",
        name: "Pilot: Vehicle",
        attribute: "dexterity",
        description: "Used to operate vehicles such as cars, aircraft, and spacecraft, especially during difficult or dangerous maneuvers."
    },
    {
        id: "alchemy",
        name: "Alchemy",
        attribute: "wisdom",
        description: "Used to identify, gather, and combine natural or supernatural substances to produce useful effects."
    },
    {
        id: "divination",
        name: "Divination",
        attribute: "wisdom",
        description: "Used to interpret omens, visions, and other supernatural signs to reveal hidden knowledge or possible futures."
    },
    {
        id: "culinaryArts",
        name: "Culinary Arts",
        attribute: "intelligence",
        description: "Used to prepare food, understand cooking techniques, and create meals from available ingredients."
    },
    {
        id: "perform_music",
        name: "Perform: Musical Expert",
        attribute: "charisma",
        description: "Used to perform music with a number of instruments up to the character's base intelligence modifier."
    },
    {
        id: "performInstrumentFlute",
        name: "Perform: Flute",
        attribute: "charisma",
        description: "Used to perform music with a flute and entertain or impress an audience."
    },
    {
        id: "performInstrumentGuitar",
        name: "Perform: Guitar",
        attribute: "charisma",
        description: "Used to perform music with a guitar and entertain or impress an audience."
    },
    {
        id: "performInstrumentPiano",
        name: "Perform: Piano",
        attribute: "charisma",
        description: "Used to perform music with a piano and entertain or impress an audience."
    },
    {
        id: "performInstrumentVoice",
        name: "Perform: Sing",
        attribute: "charisma",
        description: "Used to sing and entertain or impress an audience."
    },
    {
        id: "performInstrumentViolin",
        name: "Perform: Violin",
        attribute: "charisma",
        description: "Used to perform music with a violin and entertain or impress an audience."
    },
    {
        id: "persuasion",
        name: "Persuasion",
        attribute: "charisma",
        description: "Used to influence others through reason, diplomacy, charm, or negotiation."
    },
    {
        id: "intimidate",
        name: "Intimidate",
        attribute: "charisma",
        description: "Used to influence others through threats, displays of power, or an imposing presence."
    },
    {
        id: "intimidate",
        name: "Intimidate",
        attribute: "strength",
        description: "Used to influence others through threats, displays of power, or an imposing presence."
    },
    {
        id: "deception",
        name: "Deception",
        attribute: "charisma",
        description: "Used to lie convincingly, disguise intentions, impersonate others, or otherwise mislead people."
    },
    {
        id: "knowledgeNature",
        name: "Knowledge: Nature",
        attribute: "intelligence",
        description: "Knowledge of plants, animals, ecosystems, and other aspects of the natural world."
    },
    {
        id: "knowledgeHistory",
        name: "Knowledge: History and Current Events",
        attribute: "intelligence",
        description: "Knowledge of historical events, cultures, politics, and important events in the contemporary world."
    },
    {
        id: "knowledgeScience",
        name: "Knowledge: Science",
        attribute: "intelligence",
        description: "Knowledge of established scientific principles and fields such as physics, chemistry, and biology."
    },
    {
        id: "knowledgeSuperScience",
        name: "Knowledge: Super Science",
        attribute: "intelligence",
        description: "Knowledge of advanced and exotic technologies beyond the limits of conventional science, such as gravity manipulation, energy weapons, and capsule technology."
    },
    {
        id: "knowledgeMetaphysics",
        name: "Knowledge: Metaphysics",
        attribute: "intelligence",
        description: "Knowledge of spiritual and metaphysical phenomena, including souls, otherworldly realms, and the nature of supernatural existence."
    },
    {
        id: "survival",
        name: "Survival",
        attribute: "wisdom",
        description: "Used to navigate the wilderness, track creatures, find food and shelter, and survive in hostile environments."
    },
    {
        id: "medicine",
        name: "Medicine",
        attribute: "intelligence",
        description: "Used to diagnose injuries and illnesses, administer medical treatment, and understand anatomy and physiology."
    },
    {
        id: "insight",
        name: "Insight",
        attribute: "wisdom",
        description: "Used to read a person's emotions, intentions, and behavior, including recognizing deception or unusual conduct."
    },
    {
        id: "investigate",
        name: "Investigate",
        attribute: "intelligence",
        description: "Used to search for clues, examine evidence, and draw conclusions from available information."
    },
    {
        id: "perception",
        name: "Perception",
        attribute: "wisdom",
        description: "Used to notice objects, creatures, sounds, and other details in the character's surroundings."
    },
    {
        id: "knowledgeGeneral",
        name: "Knowledge: General/College Educated",
        attribute: "intelligence",
        description: "Represents broad academic and general knowledge expected of a well-educated person."
    }

];

// #endregion

// #region Attacks, Ki Attacks, and Elemental Attacks

//#region Attacks

/**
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

// still need to add melee weapon, disarm (action), disarm (reaction), throw (action), and throw (reaction)
window.attacks = [
    {
        id: "meleeweaponattack",
        name: "Melee Weapon Attack",

        attackType: "physical",
        category: "Basic Attacks",

        attackAttribute: "strength or dexterity",
        damageAttribute: "strength or dexterity",   // actually depends on how big the object is relative to the super's lifting strength

        proficient: true,

        damageScaling: [
            { minimumLevel: 1, progressionIndex: 0 },
            { minimumLevel: 3, progressionIndex: 1 },
            { minimumLevel: 7, progressionIndex: 2 },
            { minimumLevel: 12, progressionIndex: 3 },
            { minimumLevel: 18, progressionIndex: 4 },
            { minimumLevel: 24, progressionIndex: 5 }
        ],

        damageType: "equippedweapon", // bludgeoning, piercing, and/or slashing - depends on the weapon
        kiDiceMode: "none",

        logOutputTemplate: "{name} attacks with their {weaponType} : {attackRoll} to hit, dealing {damage} {damageType} damage.",
        resolver: "meleewpnattack"   // maybe should have multiple logOutputTemplates to randomly choose from?
        // swords typically do slashing damage normally and piercing damage on a critical hit
        // also need to incorporate the fact that melee weapons get advantage against unarmed opponents, even supers, though mundane weapons are easy for a super to sunder

    },
    {
        id: "unarmedstrike",
        name: "Unarmed Strike (+ up to half max Ki Dice)",

        attackType: "physical",
        category: "Basic Attacks",

        attackAttribute: "strength or dexterity",
        damageAttribute: "strength or dexterity",

        proficient: true,

        damageScaling: [
            { minimumLevel: 1, progressionIndex: 0 },
            { minimumLevel: 3, progressionIndex: 1 },
            { minimumLevel: 7, progressionIndex: 2 },
            { minimumLevel: 12, progressionIndex: 3 },
            { minimumLevel: 18, progressionIndex: 4 },
            { minimumLevel: 24, progressionIndex: 5 }
        ],

        damageType: "bludgeoning",
        kiDiceMode: "meleekiwave",

        logOutputTemplate: "{name} focuses their ki and attempts to strike their foe with an unarmed fighting technique: {attackRoll} to hit, dealing {damage} damage.",
        resolver: "unarmedstrike"   // maybe should have multiple logOutputTemplates to randomly choose from?
    },
    {
        id: "unarmedflurry",
        name: "Unarmed Strike (Flurry)",

        attackType: "physical",
        category: "Basic Attacks",

        attackAttribute: "strength or dexterity",
        damageAttribute: "strength or dexterity",

        proficient: true,

        damageScaling: [
            { minimumLevel: 1, progressionIndex: 0 },
            { minimumLevel: 3, progressionIndex: 1 },
            { minimumLevel: 7, progressionIndex: 2 },
            { minimumLevel: 12, progressionIndex: 3 },
            { minimumLevel: 18, progressionIndex: 4 },
            { minimumLevel: 24, progressionIndex: 5 }
        ],

        damageType: "bludgeoning",
        kiDiceMode: "meleekiwave",

        logOutputTemplate: "{name} launches a flurry of unarmed attacks: {attackRoll} to hit dealing {damage} damage and then {attackRoll2} to hit dealing {damage2}.",  
        resolver: "unarmedflurry"   // attacks twice but at a penalty
    },
    {
        id: "unarmedsmite",
        name: "Unarmed Strike (Smite)",

        attackType: "physical",
        category: "Basic Attacks",

        attackAttribute: "strength or dexterity",
        damageAttribute: "strength",

        proficient: true,

        damageScaling: [
            { minimumLevel: 1, progressionIndex: 0 },
            { minimumLevel: 3, progressionIndex: 1 },
            { minimumLevel: 7, progressionIndex: 2 },
            { minimumLevel: 12, progressionIndex: 3 },
            { minimumLevel: 18, progressionIndex: 4 },
            { minimumLevel: 24, progressionIndex: 5 }
        ],

        damageType: "bludgeoning",
        kiDiceMode: "meleekiwave",

        logOutputTemplate: "{name} channels their ki into a mighty blow: {attackRoll} to hit, dealing {damage} damage; if struck, the target must make a {stunDC} Constitution saving throw or else be stunned for {numRounds} {roundOrRounds}. {name} takes -4 dodge ac until their next turn.",
        resolver: "unarmedsmite"    // DC 18 or stun for 1 round; or else DC 20 and 1d4-1 rounds (min 1 round) for a critical hit
    },
    {
        id: "flying-kick",
        name: "Flying Kick (each Ki Dice is 10 ft of flight)",
        attackType: "physical",
        category: "Basic Attacks",

        attackAttribute: "strength or dexterity",
        damageAttribute: "strength or dexterity",

        proficient: true,

        damageScaling: [
            { minimumLevel: 1, progressionIndex: 0 },
            { minimumLevel: 3, progressionIndex: 1 },
            { minimumLevel: 7, progressionIndex: 2 },
            { minimumLevel: 12, progressionIndex: 3 },
            { minimumLevel: 18, progressionIndex: 4 },
            { minimumLevel: 24, progressionIndex: 5 }
        ],

        damageType: "bludgeoning",
        kiDiceMode: "flyingKick",

        logOutputTemplate: "{name} launches into a flying kick: {attackRoll} to hit, dealing {damage} damage and rolling a {strengthCheck} for the opposed strength check to determine knockback. For each point {name}'s strength check is higher, the target is knocked back 10 ft (being knocked into terrain, buildings, or other objects may inflict additional damage).",   // somewhere (rulesreference?) i have to put the rules for being knocked into terrain or objects. also i should somewhere explain the thing about zooming out the map (to 50 ft or 100 ft per grid square) and using terrain tiles for battles between supers. then it's much easier to determine how much damage you take from being knocked into terrain.
        resolver: "flyingKick"
    },
    {
        id: "palmheelkiwave",
        name: "Stunning Palm Heel (+ up to max Ki Dice)",

        attackType: "physical",
        category: "Basic Attacks",

        attackAttribute: "strength or dexterity",
        damageAttribute: "strength or dexterity",

        proficient: true,

        damageScaling: [
            { minimumLevel: 1, progressionIndex: 0 },
            { minimumLevel: 3, progressionIndex: 1 },
            { minimumLevel: 7, progressionIndex: 2 },
            { minimumLevel: 12, progressionIndex: 3 },
            { minimumLevel: 18, progressionIndex: 4 },
            { minimumLevel: 24, progressionIndex: 5 }
        ],

        damageType: "bludgeoning",
        kiDiceMode: "kiwave",

        logOutputTemplate: "{name} focuses their ki into a palm heel attack and releases a wave of energy from the center of their palm as they strike: {attackRoll} to hit, dealing {damage} damage; if struck, the target must make a {stunDC} Constitution saving throw or else be stunned for {numRounds} {roundOrRounds}.  Supers can add their Adjusted Level to their constitution saving throw and only risk being stunned for 1 round.",  
        // DC and rounds stunned change if the palm heel is a critical hit
        resolver: "palmheelkiwave"
    },
    {
        id: "throw-action",
        name: "Throw (action)",

        attackType: "physical",
        category: "Attack Maneuvers",

        attackAttribute: "strength or dexterity",
        damageAttribute: "strength",

        proficient: true,

        damageType: "bludgeoning",

        logOutputTemplate: "{name} attempts to grab their opponent, and triggers an opportunity attack. If the grab exceeds the target's touch AC they can attempt to grab their opponent: {name}'s strength check is {strengthcheck}, and the throw is successful if it exceeds the target's opposed strength check. You can throw your opponent for 10 ft per point you exceed their strength check by, and they may take damage if thrown into terrain or other solid objects. The cost is one action.",   
        // DC and rounds stunned change if the palm heel is a critical hit
        resolver: "manthrowaction"
    },
    {
        id: "throw-reaction",
        name: "Throw (reaction)",

        attackType: "physical",
        category: "Attack Maneuvers",

        attackAttribute: "strength or dexterity",
        damageAttribute: "strength",

        proficient: true,

        damageType: "bludgeoning",

        logOutputTemplate: "{name} attempts to grab their opponent in response to a sloppy attack (attacker rolled {touchacminus5} or lower), as long as it wasn't part of a flurry. If the grab exceeds the target's touch AC they can attempt to grab their opponent: {name}'s strength check is {strengthcheck}, and the throw is successful if it exceeds the target's opposed strength check. You can throw your opponent for 10 ft per point you exceed their strength check by, and they may take damage if thrown into terrain or other solid objects. The cost is one reaction.",  
        // DC and rounds stunned change if the palm heel is a critical hit
        resolver: "manthrowreaction"
    },
    {
        id: "disarm-action",
        name: "Disarm (action)",

        attackType: "physical",
        category: "Attack Maneuvers",

        attackAttribute: "strength or dexterity",

        proficient: true,

        damageType: "none",

        logOutputTemplate: "{name} attempts to grab their opponent's weapon, and triggers an opportunity attack. If the grab or maneuver exceeds the target's touch AC they can attempt to disarm their opponent: {name}'s attack roll is {attackminus4}, and the disarm maneuver is successful if it exceeds the target's opposed attack roll. If {name} wins by 5 or more they get control of the weapon, while if their foe wins by 5 or more they get a free attack against {name}. The cost is one action.",  
        // DC and rounds stunned change if the palm heel is a critical hit
        resolver: "mandisarmaction"
    },
    {
        id: "disarm-reaction",
        name: "Disarm (reaction)",

        attackType: "physical",
        category: "Attack Maneuvers",

        attackAttribute: "strength or dexterity",

        proficient: true,

        damageType: "none",

        logOutputTemplate: "{name} attempts to grab their opponent's weapon in response to a sloppy attack (attacker rolled {touchacminus5} or lower). If the grab or maneuver exceeds the target's touch AC they can attempt to disarm their opponent: {name}'s attack roll is {attackminus4}, and the disarm maneuver is successful if it exceeds the target's opposed attack roll. If {name} wins by 5 or more they get control of the weapon, while if their foe wins by 5 or more they get a free attack against {name}. The cost is one reaction.",  
        // DC and rounds stunned change if the palm heel is a critical hit
        resolver: "mandisarmreaction"
    }
    
];

//#endregion

//#region ki_attacks

/**
 * ki attacks drop down (must filter based on what the player knows)
	Ki Wave
		ki wave (cone AoE pressure wave)
	Orb Ki Blasts
		small orb ki blast
		small orb ki blast (detonate half)
		small orb ki blast (detonate)
		orb ki blast
		orb ki blast (detonate half)
		orb ki blast (detonate)
		overcharged ki orb (up to double ki dice)
        orb ki blast (melee)
		double ki blast (rapid shot)
		comet blast
        
	Ray Ki Blasts
		ray ki blast
		slashing ray ki blast (two squares)
		slashing ray ki blast (three squares)
		slashing ray ki blast (four squares)
		special beam cannon (special technique filter) add object property: requiredTechnique: "specialBeamCannon"
	Beam Attacks
		beam attack
		beam attack (sustain)
        beam attack (detonate)
		beam attack (immediate blast)
		super beam attack (special technique filter) add object property: requiredTechnique: "superBeamAttack"
		super beam attack (sustain) (special technique filter) add object property: requiredTechnique: "superBeamAttack"
        super beam attack (detonate) (special technique filter) add object property: requiredTechnique: "superBeamAttack" 
	Other
		disk ki blast (special technique filter) add object property: requiredTechnique: "diskKiBlast"
		super ki blast volley (special technique filter) add object property: requiredTechnique: "superKiVolley"
		radiant ki blast (special technique filter) add object property: requiredTechnique: "radiantKiBlast"
		death ball (special technique filter) add object property: requiredTechnique: "deathBall"
		solar flare (special technique filter) add object property: requiredTechnique: "solarFlare"
*/

window.kiattacks = [
    {
        id: "kiwave",
        name: "Ki Wave",
        detonationMode: "none",
        logoutput: "{name} releases a wave of energy from their palm, inflicting {damage} damage on all targets within the {aoe} ft cone area of effect. Supers can avoid taking damage if they use a reaction to evade using step (roll opposed *proficiency + wis*) or make a DC {reflexDC} dexterity saving throw. If a super takes more than 10% their maximum hp in damage, they must make a DC 18 constitution saving throw or be stunned for 1 round (if stunned, they are also knocked prone until their next turn or if in the air they start to fall until their next turn). Mundane foes who take *any* damage are stunned for {stunduration} rounds unless they make a DC {constitutionDC} constitution saving throw, and they are also knocked prone if they cannot make a DC {strengthordexterityDC} strength or dexterity saving throw. {criticalhittext}",
        attackType: "ki",
        category: "Other",
        resolver: "kiwave",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "smallOrbKiBlast",
        name: "Small Orb Ki Blast",
        detonationMode: "none",
        logoutput: "{name} fires a small ki blast: {attack} to attack for {damage} energy damage. The cost is a single action or a reaction used for an opportunity attack. {criticalhittext}",
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "smallorb",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "smallOrbKiBlast_halfDetonate",
        name: "Small Orb Ki Blast (Half Detonate)",
        detonationMode: "half",
        logoutput: "{name} fires a small ki blast: {attack} to attack for {damage} energy damage. Then while the ki blast is still burning their foe, {name} detonates it: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. The cost is a single action or reaction used for an opportunity attack. {criticalhittext}",
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "smallorbhalfdetonate",
        criticalThreat: 20,
        criticalMultiplier: 2
        
    },
    {
        id: "smallOrbKiBlast_Detonate",
        name: "Small Orb Ki Blast (Detonate)",
        detonationMode: "full",
        logoutput: "{name} fires a small ki blast then detonates it: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. The cost is a single action or reaction used for an opportunity attack.",
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "smallorbdetonate",
        criticalThreat: 20,
        criticalMultiplier: 2
    
    },
    {
        id: "orbKiBlast",
        name: "Orb Ki Blast",
        detonationMode: "none",
        logoutput: "{name} launches a spherical ki blast: {attack} to attack for {damage} energy damage. The cost is two consecutive actions or a full round action. {criticalhittext}",
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "orb",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "orbKiBlast_halfDetonate",
        name: "Orb Ki Blast (Half Detonate)",
        detonationMode: "half",
        logoutput: "{name} launches an orb of burning ki: {attack} to attack, {damage} energy damage; then while the ki blast is still burning their foe or close to them, {name} detonates it: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. The cost is two consecutive actions or a full round action. {criticalhittext}",
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "orbhalfdetonate",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "orbKiBlast_Detonate",
        name: "Orb Ki Blast (Detonate)",
        detonationMode: "full",
        logoutput: "{name} launches an orb of burning ki, then detonates it: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. The cost is two consecutive actions or a full round action.",
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "orbdetonate",
        criticalThreat: 20,
        criticalMultiplier: 2
  
    },
    {
        id: "overchargedOrbKiBlast",
        name: "Swollen Orb (enter diameter for ki dice)",
        detonationMode: "full",
        logoutput: "{name} spends {rounds} charging a very large orb of burning ki. If charging takes multiple rounds, your character takes -6 to ac while charging the orb; they can only use evade and step as reactions, and if they take damage they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged blast (causing it to dissipate harmlessly). Once the blast is charged, they use an action to launch and then detonate the {diameter} ft orb of burning ki: the explosion has a {radius} square radius and deals {explosionDamageCenter} damage at the center ({fireDamageCenter} fire damage and {sonicDamageCenter} sonic damage). It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack.", 
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "overchargedorb",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "orbKiBlastMelee",
        name: "Orb Ki Blast (Melee)",
        detonationMode: "half",
        logoutput: "{name} uses an action to charge a ball of burning ki and then uses a second action (or completes a full round action) to attack their foe with it in melee, pushing it against them: {attack} to attack for {damage} energy damage. The orb explodes in a cone affecting only this foe, doing {damage2} fire and sonic damage and inflicting {knockback} ft of knockback. The cost is an action to charge the blast and another action to attack with it. A single full round action can also be used. {criticalhittext}",
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "orbmelee",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "doubleKiBlast",
        name: "Double Ki Blast",
        detonationMode: "none",
        logoutput: "{name} rapidly fires two small ki blasts: {attack1} to attack for {damage1} damage and {attack2} to attack for {damage2} energy damage. The cost is a single action or a reaction used for an opportunity attack. {criticalhittext}",
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "doublekiblast",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "cometBlast",
        name: "Comet Blast",
        detonationMode: "none",
        logoutput: "{name} charges a large, dense ball of burning ki which they launch at their foe with so much speed it resembles a comet with a tail: {attack} to attack for {damage} energy damage. The cost is two consecutive actions or one full round action. {criticalhittext}",
        attackType: "ki",
        category: "Orb Ki Blasts",
        resolver: "cometblast",
        criticalThreat: 20,
        criticalMultiplier: 3
    },
    {
        id: "rayKiBlast",
        name: "Ray Ki Blast",
        detonationMode: "none",
        logoutput: "{name} fires a beam of concentrated energy from their fingertip: {attack} to attack for {damage} energy damage. The cost is a single action. {criticalhittext}",
        attackType: "ki",
        category: "Ray Ki Blasts",
        resolver: "ray" ,
        criticalThreat: 18,
        criticalMultiplier: 3
    },
    {
        id: "slashingRayKiBlast_twoSquares",
        name: "Slashing Ray Ki Blast (2 squares)",  // does half damage dice for each attack
        detonationMode: "none",
        logoutput: "{name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in two adjacent squares. It does {attack} to attack for {damage} points of energy damage to units in the first square and does {attack2} to attack for {damage2} points of energy damage to units in the second square. The cost is a full round action or one action to charge and a second action to attack.",
        attackType: "ki",
        category: "Ray Ki Blasts",
        resolver: "slashingray_two",
        criticalThreat: 19,
        criticalMultiplier: 3 
    },
    {
        id: "slashingRayKiBlast_threeSquares",
        name: "Slashing Ray Ki Blast (3 squares)", // does one third damage dice for each attack
        detonationMode: "none",
        logoutput: "slashing ray ki blast (three squares): {name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in three adjacent squares. It does {attack} to attack for {damage} points of energy damage to units in the first square; it does {attack2} to attack for {damage2} points of energy damage to units in the second square; and it does {attack3} to attack for {damage3} points of energy damage to units in the third square. The cost is a full round action or one action to charge and a second action to attack.",
        attackType: "ki",
        category: "Ray Ki Blasts",
        resolver: "slashingray_three",
        criticalThreat: 19,
        criticalMultiplier: 3
    },
    {
        id: "slashingRayKiBlast_fourSquares",
        name: "Slashing Ray Ki Blast (4 squares)", // does one fourth damage dice for each attack
        detonationMode: "none",
        logoutput: "{name} charges a ray ki blast and releases it in a slashing motion, targeting opponents in four adjacent squares. It does {attack} to attack for {damage} points of energy damage to units in the first square; it does {attack2} to attack for {damage2} points of energy damage to units in the second square; it does {attack3} to attack for {damage3} points of energy damage to units in the third square; and it does {attack4} to attack for {damage4} points of energy damage to units in the fourth square. The cost is a full round action or one action to charge and a second action to attack.",
        attackType: "ki",
        category: "Ray Ki Blasts",
        resolver: "slashingray_four",
        criticalThreat: 19,
        criticalMultiplier: 3
    },
    {
    //note: ray attacks can be overcharged up to 1.5x maximum ki dice; with special beam cannon, it's up to 2x and also special beam cannon is better at penetrating force fields and DR. Both regular ray attacks and the SBC have better criticals than most other ki blasts.
        id: "overchargedRayAttack",
        name: "Charged Ray Attack",
        detonationMode: "none",
        logoutput: "{name} spends {rounds} concentrating their ki into their fingertips. Your character takes -6 to ac while charging the ray attack; they can only use evade and step as reactions, and if they take damage they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged ki blast (causing it to dissipate harmlessly). If charging is successful, {name} fires the beam of energy: {attack} to attack for {damage} energy damage. {criticalhittext}",
        attackType: "ki",
        category: "Ray Ki Blasts",
        resolver: "overchargedRay",
        criticalThreat: 18,
        criticalMultiplier: 3
    },
    {
    // Only shows in the ki attack drop down menu if you have the technique 
        id: "specialbeamcannon",
        name: "Special Beam Cannon",
        detonationMode: "none",
        logoutput: "{name} brings their middle and index fingers to a point in between their eyes and focuses intently for {rounds} while they concentrate ki into their fingertips. Your character takes -6 to ac while charging the special beam cannon; they can only use evade and step as reactions, and if struck they must make a DC 15 Constitution Saving Throw or Concentration check or else lose the charged ki blast (causing it to dissipate harmlessly). If charging is successful, {name} fires the hyper-concentrated beam of energy: {attack} to attack for {damage} energy damage. The special beam cannon is doubly effective at penetrating force fields and DR compared to a normal ray attack. {criticalhittext}",
        attackType: "ki",
        category: "Ray Ki Blasts",
        requiredTechnique: "specialBeamCannon",
        resolver: "overchargedRay",
        criticalThreat: 18,
        criticalMultiplier: 3
    },
    {
        id: "beamAttack",
        name: "Beam Attack",
        detonationMode: "none",
        logoutput: "{name} charges a ball of energy and then launches a beam ki blast from it: {attack} to attack for {damage} energy damage. The beam attack can be sustained over multiple actions or rounds (continuing to do damage each time you spend an action), but you are vulnerable while doing so - you take -6 to ac and can't move, but you may be able to drift a little if flying. The cost is a full round action or one action to charge the beam ki blast and another to launch it. {criticalhittext}",
        attackType: "ki",
        category: "Beam Ki Blasts",
        resolver: "beamattack",
        criticalThreat: 19,
        criticalMultiplier: 2
    },
	{
        id: "beamAttack_sustain",
        name: "Beam Attack (Sustain)",
        detonationMode: "none",
        logoutput: "{name} continues to channel energy into their beam attack, dealing an additional {damage} points of energy damage. The cost is 1 action.",
        attackType: "ki",
        category: "Beam Ki Blasts",
        resolver: "beamsustain",
        criticalThreat: 19,
        criticalMultiplier: 2
    },
    {
        id: "beamAttack_detonate",
        name: "Beam Attack (Detonate)",
        detonationMode: "full",
        logoutput: "Instead of sustaining the beam attack, {name} channels their energy into the front of the beam to detonate it in a cone AoE affecting the current target: the directed detonation deals {damage} points of fire and sonic damage and {knockback} feet of knockback. The cost is a single action.",
        attackType: "ki",
        category: "Beam Ki Blasts",
        resolver: "beamdetonate",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "beamAttack_immediate",
        name: "Beam Attack (Immediate Blast)",
        detonationMode: "none",
        logoutput: "{name} launches a short beam attack from their palm: {attack} to attack for {damage} energy damage. This version of a beam attack is cut off quickly and so cannot be sustained. The cost is one action or a reaction used for an opportunity attack. {criticalhittext}",
        attackType: "ki",
        category: "Beam Ki Blasts",
        resolver: "beamimmediate",
        criticalThreat: 19,
        criticalMultiplier: 2
    },
    {
        id: "superBeamAttack",
        name: "Super Beam Attack",
        detonationMode: "none",
        logoutput: "{name} charges a large, bright ball of energy and then launches a huge radiant beam ki blast from it: {attack} to attack for {damage} energy damage. The beam attack can be sustained over multiple actions or rounds (continuing to do damage each time you spend an action), but you are vulnerable while doing so - you take -6 to ac and can't move, but you may be able to drift a little if flying. The cost is a full round action or one action to charge the beam ki blast and another to launch it. {criticalhittext}",
        attackType: "ki",
        category: "Beam Ki Blasts",
        requiredTechnique: "superBeamAttack",
        resolver: "superbeam",
        criticalThreat: 19,
        criticalMultiplier: 2
    },
    {
        id: "superBeamAttack_Sustain",
        name: "Super Beam Attack (Sustain)",
        detonationMode: "none",
        logoutput: "{name} continues to channel energy into their super beam attack, dealing an additional {damage} points of energy damage. The cost is 1 action.",
        attackType: "ki",
        category: "Beam Ki Blasts",
        requiredTechnique: "superBeamAttack",
        resolver: "superbeamsustain",
        criticalThreat: 19,
        criticalMultiplier: 2
    },
    {
        id: "superBeamAttack_Detonate",
        name: "Super Beam Attack (Detonate)",
        detonationMode: "full",
        logoutput: "Instead of sustaining the super beam attack, {name} channels their energy into the front of the beam to detonate it in a cone AoE affecting the current target: the directed detonation deals {damage} points of fire and sonic damage and {knockback} feet of knockback. The cost is a single action.",
        attackType: "ki",
        category: "Beam Ki Blasts",
        requiredTechnique: "superBeamAttack",
        resolver: "superbeamdetonate",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "diskKiBlast",
        name: "Disk Ki Blast",
        detonationMode: "none",
        logoutput: "{name} shapes their ki into a spinning disk of energy and then launches it at their target: {attack} to attack for {damage} slashing and/or energy damage. The cost is a full round action or one action to shape the disk and a second one to launch it. {criticalhittext}",
        attackType: "ki",
        category: "Other",
        requiredTechnique: "diskKiBlast",
        resolver: "disk",
        criticalThreat: 19,
        criticalMultiplier: 3
    },
    {
        id: "superKiBlastVolley3",
        name: "Super Ki Blast Volley (3 Blasts)",
        detonationMode: "none",
        logoutput: "{name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with three ki blasts: {attack}, {attack2}, and {attack3} to attack and {damage}, {damage2}, and {damage3} to damage. The cost is a full round action or two consecutive actions. {criticalhittext}", // TO DO: Resume here, finish rewriting the logoutput unless i check it out and it's good as is
        attackType: "ki",
        category: "Other",
        requiredTechnique: "superKiBlastVolley",
        resolver: "supervolley3",
        criticalThreat: 20,
        criticalMultiplier: 2
    
    },
    {
        id: "superKiBlastVolley6",
        name: "Super Ki Volley (6 blasts)",
        detonationMode: "none",
        logoutput: "{name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with six ki blasts: {attack}, {attack2}, {attack3}, {attack4}, {attack5}, and {attack6} to attack and {damage}, {damage2}, {damage3}, {damage4}, {damage5}, and {damage6} to damage. The cost is a full round action or two consecutive actions. {criticalhittext}", // TO DO: Resume here
        attackType: "ki",
        category: "Other",
        requiredTechnique: "superKiBlastVolley",
        resolver: "supervolley6",
        criticalThreat: 20,
        criticalMultiplier: 2
    
    },
    {
        id: "superKiBlastVolley9",
        name: "Super Ki Volley (9 blasts)",
        detonationMode: "none",
        logoutput: "{name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with nine ki blasts: {attack}, {attack2}, {attack3}, {attack4}, {attack5}, {attack6}, {attack7}, {attack8}, and {attack9} to attack and {damage}, {damage2}, {damage3}, {damage4}, {damage5}, {damage6}, {damage7}, {damage8}, and {damage9} to damage. The cost is a full round action or two consecutive actions. {criticalhittext}", // TO DO: Resume here
        attackType: "ki",
        category: "Other",
        requiredTechnique: "superKiBlastVolley",
        resolver: "supervolley9",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "superKiBlastVolley12",
        name: "Super Ki Volley (12 blasts)",
        detonationMode: "none",
        logoutput: "{name} launches a rapid fire volley of ki blasts, targeting one or multiple foes with twelve ki blasts: {attack}, {attack2}, {attack3}, {attack4}, {attack5}, {attack6}, {attack7}, {attack8}, {attack9}, {attack10}, {attack11}, and {attack12} to attack and {damage}, {damage2}, {damage3}, {damage4}, {damage5}, {damage6}, {damage7}, {damage8}, {damage9}, {damage10}, {damage11}, and {damage12} to damage. The cost is a full round action or two consecutive actions. {criticalhittext}", // TO DO: Resume here
        attackType: "ki",
        category: "Other",
        requiredTechnique: "superKiBlastVolley",
        resolver: "supervolley12",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "radiantKiBlast_Orb",
        name: "Radiant Ki Blast (Orb)",
        detonationMode: "none",
        logoutput: "{name} charges an orb of radiant holy energy and hurls it at their target: {attack} to attack for {damageDemonsorUndead} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}",
        attackType: "ki",
        category: "Other",
        requiredTechnique: "radiantKiBlast",
        resolver: "radiant",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "radiantKiBlast_Ray",
        name: "Radiant Ki Blast (Ray)",
        detonationMode: "none",
        logoutput: "{name} charges an orb of radiant holy energy and hurls it at their target: {attack} to attack for {damageDemonsorUndead} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}", // TO DO: Resume here, rewrite
        attackType: "ki",
        category: "Other",
        requiredTechnique: "radiantKiBlast",
        resolver: "radiantRay",
        criticalThreat: 18,
        criticalMultiplier: 3
    },
    {
        id: "radiantKiBlast_Beam",
        name: "Radiant Ki Blast (Beam)",
        detonationMode: "none",
        logoutput: "{name} charges an orb of radiant holy energy and hurls it at their target: {attack} to attack for {damageDemonsorUndead} points of radiant damage if their target is a demon, an undead, or is possessed by a demon or spirit. It does only {damage} points of radiant damage otherwise. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}", // TO DO: Resume here, rewrite
        attackType: "ki",
        category: "Other",
        requiredTechnique: "radiantKiBlast",
        resolver: "radiantBeam",
        criticalThreat: 19,
        criticalMultiplier: 2
    },
    {
        id: "radiantKiBlast_BeamSustain",
        name: "Super Beam Attack (Sustain)",
        detonationMode: "none",
        logoutput: "{name} continues to channel holy energy into their radiant beam blast, dealing an additional {damageDemonsorUndead} points of energy damage to Demons, Undead, or possessed beings. They do {damage} points of energy damage otherwise. The cost is 1 action.",
        attackType: "ki",
        category: "Beam Ki Blasts",
        requiredTechnique: "radiantKiBlast",
        resolver: "radiantBeamSustain",
        criticalThreat: 19,
        criticalMultiplier: 2
    },
    {
        id: "deathBall",
        name: "Death Ball",
        detonationMode: "none",
        logoutput: "{name} charges an orb of black crackling necrotic energy and launches it at their target: {attack} to attack for {damage} points of necrotic damage. This attack can be dodged or deflected but not blocked with the ki force field (unless the target has Divine Magic proficiency).If hit by it, the target must make a DC 15 constitution or wisdom saving throw or become demoralized and take a -4 penalty to their proficiency bonus (which can become negative) and ac for {demoralizedduration} rounds. You must wait {cooldownrounds} rounds before using this attack again. The cost is a full round action or one action to charge the orb and another to attack with it. {criticalhittext}",
        attackType: "ki",
        category: "Other",
        requiredTechnique: "deathBallKiBlast",
        resolver: "deathball",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        id: "solarFlare",
        name: "Solar Flare",
        detonationMode: "none",
        logoutput: "{name} generates a flash of bright light that can temporarily blind all opponents within a {coneaoe} ft cone AoE unless they hide their eyes or have special optical protection. Roll insight against deception when using this (+6 to deception if the opponent has never seen this technique before). If the foe loses the opposed roll, they are blinded for 1d4 + {wis} rounds (-6 ac and proficiency bonus, can't see). If a target has psychic perception, this only applies a penalty of -3 to proficiency bonus and ac for 1d4 + {wis} rounds. If you have used this against your foe before, they gain a +6 bonus to their insight check. Only useable {onePlusWis} times per day.",
        attackType: "ki",
        category: "Other",
        requiredTechnique: "solarFlareKiAttack",
        resolver: "solarflare"
    },
    {
        id: "triBeamCannon",
        name: "Tri Beam Cannon",
        detonationMode: "none",
        logoutput: "{name} screams as they channel a portion of their life force into an incredible energy blast: {attack} to attack for {damage} energy damage! The strain costs {name} {lifeforcecost} hit points. This attack can target a foe or a roughly square area containing terrain, structures, or other objects (not more than 5 ft per dice used on a side and within 125 feet). The Tri Beam Cannon uses two consecutive actions or a single full round action. {ifdiesorknockedunconscious}",
        attackType: "ki",
        category: "Other",
        requiredTechnique: "triBeamCannon",
        resolver: "tribeam",
        criticalThreat: 20,
        criticalMultiplier: 2
    }
];

// #endregion

// #region elemental_attacks

/**
elemental attacks drop down (must filter based on what the player knows)
	Fire Magic
		Flames (line)
		Flames (cone)
		Fireball (half line then radius) - if they also know Evocation I
	Air Magic
		Lightning bolt (line) 
        Lighting bolt (storm avatar)
		Shock (cone)
		Stun (melee touch attack) - maximum stun duration, less damage
	Earth Magic
		Quake (radius)
		Pothole (line)
		Sinkhole (cone) ??? costs more, if it even belongs here
	Water Magic
		Ice spear (line) - magically hardened and impossibly cold ice spear (assumes a little bit of Evocation magic but Evocation I is not required)
		Ice shards (cone)
	Multi-Element
		Ball of plasma (line) - does a lot of damage, filter: needs Fire and Air
		Acid splash (line) - can blind or do attribute damage until healed, filter: needs Earth and Water
		Burning sand (line) - can blind until healed, filter: needs Earth, Air, and Fire
		Dust cloud (radius) - temporarily causes partial or full blindness, filter: needs Earth and Air
		Freezing wind (cone) - causes slow, filter: needs Water and Air

TO DO: Resume here, elemental magic also affects the "defend" button because it can give more resistance
	plus there are many uses besides these ones, both in and out of combat - should make that clear somewhere (rulesref.html?).

*/

// TO DO: Return here, remember that I need to add how many actions (or single full round action) it costs, as with ki attacks
window.elementalattacks = [
    // Note: Chat helped with the wording of sinkhole (sand) and freezing wind because my dad was not available to help proof-read.
    {
        // flames (line attack): {name} channels their power into magical fire to attack their foe with: {attack} to attack for {damage} fire damage. The cost is a single action or a reaction used for an opportunity attack. {criticalhittext}"

        id: "flames",
        name: "Flames",
        dice: "d8",
        logoutput: "{name} channels their power into magical fire to attack their foe with: {attack} to attack for {damage} fire damage. The cost is a single action or a reaction used for an opportunity attack. {criticalhittext}",
        attackType: "elemental",
        category: "Fire Magic",
        requiredElements: ["fire"],
        resolver: "flames",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // flames cone: {name} channels their power into magical fire to burn all targets within a {coneaoe} cone area of effect: DC {reflexdc} Dexterity Saving Throw or a reaction with enhanced movement to avoid or else they take {damage} points of fire damage. The cost is a single action. {criticalhittext}

        id: "flames_cone",
        name: "Flames (Cone)",
        dice: "d8",
        logoutput: "{name} channels their power into magical fire to burn all targets within a {coneaoe} cone area of effect: DC {reflexdc} Dexterity Saving Throw or a reaction with enhanced movement to avoid or else they take {damage} points of fire damage. The cost is a single action.",
        attackType: "elemental",
        category: "Fire Magic",
        requiredElements: ["fire"],
        resolver: "flamesCone",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // fireball (line, Fire and Evocation): {name} forms an energized ball of Elemental Fire and launches it at their foe; the resulting fiery explosion does {damgeFireCenter} points of fire damage plus {damageSonicCenter} points of sonic damage at its center and has an area of effect radius of {aoeRadius} squares from the center square. It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. This spell benefits from the Sage's 2x elemental damage bonus, and they get 20 ft per square they are knocked back within the area of effect; Arcane Mystics get 1.5x damage and 15 ft per square, and Z Fighters get 10 ft per square.

        id: "fireball",
        name: "Fireball",
        dice: "d6",
        logoutput: "{name} forms an energized ball of Elemental Fire and launches it at their foe; the resulting fiery explosion does {damageCenter} points of fire and sonic damage at its center and has an area of effect radius of {aoeRadius} squares from the center square. It does 0 damage or knockback past the final square on the area of effect radius and maximum damage and knockback at its center. Use the detonation button to determine damage and knockback for units caught within the area of effect of this attack. This spell benefits from the Sage's 2x elemental damage bonus, and their fireballs have a larger blast radius; Arcane Mystics get 1.5x damage and a slightly larger blast radius, and Z Fighters do regular damage with a default blast radius.",  
        attackType: "elemental",
        category: "Fire Magic",
        requiredElements: ["fire"],
        requiredTechniques: ["evocation1"],
        resolver: "fireball",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // plasma orb (line, Fire and Air): {name} compresses and heats air into a ball of plasma, then launches it at at their target: {attack} to attack for {damage} damage. The damage type can count as either fire or energy. The cost of this attack is either a full round action or one action to charge the plasma ball plus a second action to launch it. {criticalhittext}

        id: "plasma_ball",
        name: "Ball of Plasma",
        dice: "d12",
        logoutput: "{name} compresses and heats air into a ball of plasma, then launches it at at their target: {attack} to attack for {damage} damage. The damage type can count as either fire or energy. The cost of this attack is either a full round action or one action to charge the plasma ball plus a second action to launch it. {criticalhittext}",
        attackType: "elemental",
        category: "Multi-Element",
        requiredElements: [
            "fire",
            "air"
        ],
        resolver: "plasmaBall",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // lightning bolt: {name} fires a bolt of lightning at their target: {attack} to attack for {damage} points of shock damage. The target must make a DC {shockstundc} Constitution Saving Throw or else be stunned for 1 round ({stunduration} rounds for non-supers). Shock does double damage to mechs or robots that lack a built in defense against it; a small amount of shock damage can disable un-shielded electronics. The cost of this attack is a single action. {criticalhittext}

        id: "lightning_bolt",
        name: "Lightning Bolt",
        dice: "d8",
        logoutput: "{name} fires a bolt of lightning at their target: {attack} to attack for {damage} points of shock damage. The target must make a DC {shockstundc} Constitution Saving Throw or else be stunned for 1 round ({stunduration} rounds for non-supers). Shock does double damage to mechs or robots that lack a built in defense against it; a small amount of shock damage can disable un-shielded electronics. The cost of this attack is a single action. {criticalhittext}",
        attackType: "elemental",
        category: "Air Magic",
        requiredElements: ["air"],
        resolver: "lightningBolt",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // lightning bolt (storm avatar): {name} fires a bolt of lighting at their target: {attack} to attack for {damage} points of shock damage. The lightning branches out and hits up to {threeplusint} additional targets of your choosing, provided they are within {linerangeHalved} ft of the original target. You can roll attack separately for each additional target if you choose, but the additional lightning bolts don't cost more ki points. Targets must make a DC {shockstundc} Constitution Saving Throw or else be stunned for {stunduration} rounds (1 round for supers). Shock does double damage to mechs or robots that lack a built in defense against it; a small amount of shock damage can disable un-shielded electronics. The cost of this attack is a single action. {criticalhittext}

        id: "lightning_storm_avatar",
        name: "Lightning (Storm Avatar)",
        dice: "d8",
        logoutput: "{name} fires a bolt of lighting at their target: {attack} to attack for {damage} points of shock damage. The lightning branches out and hits up to {threeplusint} additional targets of your choosing, provided they are within {linerangeHalved} ft of the original target. You can roll attack separately for each additional target if you choose, but the additional lightning bolts don't cost more ki points. Targets must make a DC {shockstundc} Constitution Saving Throw or else be stunned for {stunduration} rounds (1 round for supers). Shock does double damage to mechs or robots that lack a built in defense against it; a small amount of shock damage can disable un-shielded electronics. The cost of this attack is a single action. {criticalhittext}",
        attackType: "elemental",
        category: "Air Magic",
        requiredElements: ["air"],
        requiredTechniques: ["storm_avatar"],
        resolver: "lightningStormAvatar",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // shock (cone): {name} lashes out at foes in a {coneaoe} cone area of effect with crackling tendrils of electricity: targets take {damage} points of shock damage and are stunned for {stunduration} rounds if they fail a DC {stundc} Constitution Saving Throw. Supers only risk being stunned for one round and have the option to use a reaction to evade the shock with step or enhanced movement plus a Dexterity Saving Throw. The cost of this attack is a single action.

        id: "shock_cone",
        name: "Shock (cone)",
        dice: "d8",
        logoutput: "{name} lashes out at foes in a {coneaoe} cone area of effect with crackling tendrils of electricity: targets take {damage} points of shock damage and are stunned for {stunduration} rounds if they fail a DC {stundc} Constitution Saving Throw. Supers only risk being stunned for one round and have the option to use a reaction to evade the shock with step or enhanced movement plus a Dexterity Saving Throw. The cost of this attack is a single action.",
        attackType: "elemental",
        category: "Air Magic",
        requiredElements: ["air"],
        resolver: "shockCone",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // stun (melee touch attack): {name} attacks their foe with an electric discharge that branches and arcs from their fingers: a target is affected if their touch AC is equal to or lower than {attack}. The target must make a DC {shockstundc} Constitution Saving Throw or else be stunned for {roundsstunned} rounds; the stun duration is only one round for supers. You can *optionally* choose to do {damage} points of electricity damage with this attack, but you are free to inflict only the stun effect if you don't want to do damage. The cost of this attack is a single action.

        id: "stun_touch_attack",
        name: "Stun (Melee Touch Attack)",
        dice: "d6",
        logoutput: "{name} attacks their foe with an electric discharge that branches and arcs from their fingers: a target is affected if their touch AC is equal to or lower than {attack}. The target must make a DC {shockstundc} Constitution Saving Throw or else be stunned for {roundsstunned} rounds; the stun duration is only one round for supers. You can *optionally* choose to do {damage} points of electricity damage with this attack, but you are free to inflict only the stun effect if you don't want to do damage. The cost of this attack is a single action.",
        attackType: "elemental",
        category: "Air Magic",
        requiredElements: ["air"],
        resolver: "stunTouchAttack",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // quake (radius): {name} channels power into the Earth and causes it to quake violently in a {radius} ft radius around them. Buildings and structures take {structuraldamage} points of damage - the Game Master must decide what this means. Generally a structure can keep doing what it was built to do as long as it still has HP (for instance, a bridge doesn't collapse until it has 0 hp), while a building that has taken damage might lose some utilities but still stay upright and remain inhabitable as long as it still has hp. Mechs caught in the area of effect are at risk of falling over if their pilot doesn't make a DC {mechpilotdc} piloting check. The cost of this power is two consecutive actions or a full round action.

        id: "quake_radius",
        name: "Quake (radius)",
        dice: "d20",
        logoutput: "{name} channels power into the Earth and causes it to quake violently in a {radius} ft radius around them. Buildings and structures take {structuraldamage} points of damage - the Game Master must decide what this means. Generally a structure can keep doing what it was built to do as long as it still has HP (for instance, a bridge doesn't collapse until it has 0 hp), while a building that has taken damage might lose some utilities but still stay upright and remain inhabitable as long as it still has hp. Mechs caught in the area of effect are at risk of falling over if their pilot doesn't make a DC {mechpilotdc} piloting check. The cost of this power is two consecutive actions or a full round action.",
        attackType: "elemental",
        category: "Earth Magic",
        requiredElements: ["earth"],
        resolver: "quake",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // pothole (line): {name} channels their power into the ground. They shape Earth with their will to form a {potholedepth} foot deep hole in the Earth (range limit is within {rangelimit} ft of their hand). The pilot of a targeted mech must make a DC {mechpilotdc} piloting check to avoid falling over; the pilot of a four-wheeled vehicle (but not a tank) must make a DC {vehiclepilotdc} piloting check to avoid getting stuck. The cost of this power is two consecutive actions or a full round action.

        id: "pothole_line",
        name: "Pothole (line)",
        dice: "d12",
        logoutput: "{name} channels their power into the ground. They shape Earth with their will to form a {potholedepth} foot deep hole in the Earth (range limit is within {rangelimit} ft of their hand). The pilot of a targeted mech must make a DC {mechpilotdc} piloting check to avoid falling over; the pilot of a four-wheeled vehicle (but not a tank) must make a DC {vehiclepilotdc} piloting check to avoid getting stuck. The cost of this power is two consecutive actions or a full round action.",
        attackType: "elemental",
        category: "Earth Magic",
        requiredElements: ["earth"],
        resolver: "pothole",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // sinkhole (dirt, cone): {name} channels their power into the Earth and creates a {sinkholedepth} foot deep sinkhole within a {coneaoe} ft area of effect in front of them. Vehicles, mechs, and units are stuck but can still take actions if the depth is greater than their height; otherwise they can free themselves with a full round action but are at -6 dexterity until they do so. Buried vehicles and mechs are trapped unless they have jump jets or powered flight, in which case they can make a DC {pilotingdc} piloting check to escape. Fully buried units can try to climb their way out with a DC {climb dc} athletics check; units with powered flight are not affected, while those with jump jets can escape by making the piloting check. The cost of this power is two consecutive actions or a full round action.

        id: "sinkhole_dirt_cone",
        name: "Sinkhole (dirt, cone)",
        dice: "d12",
        logoutput: "{name} channels their power into the Earth and creates a {sinkholedepth} foot deep sinkhole within a {coneaoe} ft area of effect in front of them. Vehicles, mechs, and units are stuck but can still take actions if the depth is greater than their height; otherwise they can free themselves with a full round action but are at -6 dexterity until they do so. Buried vehicles and mechs are trapped unless they have jump jets or powered flight, in which case they can make a DC {pilotingdc} piloting check to escape. Fully buried units can try to climb their way out with a DC {climbdc} athletics check; units with powered flight are not affected, while those with jump jets can escape by making the piloting check. The cost of this power is two consecutive actions or a full round action.",
        attackType: "elemental",
        category: "Earth Magic",
        requiredElements: ["earth"],
        resolver: "sinkholeDirtCone",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // sinkhole (sand, cone): {name} manipulates the surrounding sand with their power, opening up a {sinkholedepth} foot hole within a {coneaoe} foot cone in front of them. Vehicles, mechs, and units are buried underneath sand if the depth is greater than their height; otherwise if at least buried up to their waist they still are paralyzed (-6 dexterity, can't move but may still be able to use their hands) until someone digs them out. Buried vehicles and mechs are trapped unless they have jump jets or powered flight, in which case they can make a DC {pilotingdc} piloting check to escape. Fully submerged units will suffocate in 1d4-1 minutes if they can't escape; units with powered flight are not affected, while those with jump jets can escape by making the piloting check. The cost of this power is two consecutive actions or a full round action.

        id: "sinkhole_sand_cone",
        name: "Sinkhole (sand, cone)",
        dice: "d12",
        logoutput: "{name} manipulates the surrounding sand with their power, opening up a {sinkholedepth} foot hole within a {coneaoe} foot cone in front of them. Vehicles, mechs, and units are buried underneath sand if the depth is greater than their height; otherwise if at least buried up to their waist they still are paralyzed (-6 dexterity, can't move but may still be able to use their hands) until someone digs them out. Buried vehicles and mechs are trapped unless they have jump jets or powered flight, in which case they can make a DC {pilotingdc} piloting check to escape. Fully submerged units will suffocate in 1d4-1 minutes if they can't escape; units with powered flight are not affected, while those with jump jets can escape by making the piloting check. The cost of this power is two consecutive actions or a full round action.",
        attackType: "elemental",
        category: "Earth Magic",
        requiredElements: ["earth"],
        resolver: "sinkholeSandCone",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // ice spear (line): {name} concentrates water vapor into a magically hardened, impossibly cold spear of ice: {attack} to attack for {damagepiercing} points of piercing damage and {damagecold} points of cold damage. If it does damage, this attack has a secondary effect of -{secondaryicespear} to dexterity for {onedfour} rounds. The cost of this attack is a single action. {criticalhittext}

        id: "ice_spear_line",
        name: "Ice Spear (line)",
        dice: "d10",
        logoutput: "{name} concentrates water vapor into a magically hardened, impossibly cold spear of ice: {attack} to attack for {damagepiercing} points of piercing damage and {damagecold} points of cold damage. If it does damage, this attack has a secondary effect of -{secondaryicespear} to dexterity for {onedfour} rounds. The cost of this attack is a single action. {criticalhittext}", 
        attackType: "elemental",
        category: "Water Magic",
        requiredElements: ["water"],
        resolver: "iceSpear",
        criticalThreat: 20,
        criticalMultiplier: 3
    }, 
    {
        // ice shards (cone): {name} fires hardened shards of ice in a {conaoe} ft cone area of effect: DC {reflexdc} Dexterity Saving Throw or a reaction with enhanced movement to avoid or else they take {damagepiercing} points of piercing damage and {damagecold} points of cold damage. Targets hit with this attack must make a Constitution Saving Throw or else take -2 combat proficiency bonus, -2 dodge ac, and -20% movement speed for {iceduration} rounds. The cost is one full round action or two consecutive actions. {criticalhittext}

        id: "ice_shards_cone",
        name: "Ice Shards (cone)",
        dice: "d6",
        logoutput: "{name} fires hardened shards of ice in a {coneaoe} ft cone area of effect: DC {reflexdc} Dexterity Saving Throw or a reaction with enhanced movement to avoid or else they take {damagepiercing} points of piercing damage and {damagecold} points of cold damage. Targets hit with this attack must make a Constitution Saving Throw or else take -2 combat proficiency bonus, -2 dodge ac, and -20% movement speed for {iceduration} rounds. The cost is one full round action or two consecutive actions.", // Should still have the option to critical or else it's kind of inferior to ice spear?
        attackType: "elemental",
        category: "Water Magic",
        requiredElements: ["water"],
        resolver: "iceShardsCone",
        criticalThreat: 20,
        criticalMultiplier: 2
    }, 
    {
        // acid splash (line, Earth and Water): {name} transmutes Earth and Water into bubbling Elemental Acid and attacks their foe with it: {attack} to attack for {damage} acid damage. Mundane clothing or armor may take half damage (they use the character's Dexterity ST). The target must make a DC {acidDC} Dexterity saving throw or use their power to neutralize the acid to avoid the blinding effect, which can only be removed with healing or a cure poison effect. Blinded supers have psychic perception so they only take a -2 penalty to their proficiency bonus and dodge ac bonus instead of the normal penalties - they can sense energy but can't actually see to read or make out details like color or texture. The cost of this attack is either a full round action or one action to create the Elemental Acid plus a second action to attack with it. {criticalhittext}

        id: "acid_splash_line",
        name: "Acid Splash (line)",
        dice: "d6",
        logoutput: "{name} transmutes Earth and Water into bubbling Elemental Acid and attacks their foe with it: {attack} to attack for {damage} acid damage. Mundane clothing or armor may take half damage (they use the character's Dexterity ST). The target must make a DC {acidDC} Dexterity saving throw or use their power to neutralize the acid to avoid the blinding effect, which can only be removed with healing or a cure poison effect. Blinded supers have psychic perception so they only take a -2 penalty to their proficiency bonus and dodge ac bonus instead of the normal penalties - they can sense energy but can't actually see to read or make out details like color or texture. The cost of this attack is either a full round action or one action to create the Elemental Acid plus a second action to attack with it. {criticalhittext}", // critical hit is probably automatically blind them if they don't have eye coverage
        attackType: "elemental",
        category: "Multi-Element",
        requiredElements: ["earth", "water"],
        resolver: "acidSplash",
        criticalThreat: 20,
        criticalMultiplier: 2
    }, 
    {
        // burning sand (line, Fire and Earth): {name} channels heat into the flowing sands and attacks their opponent's face with it: {attack} to attack for {damage} fire damage. The target must make a DC {burningsandDC} Dexterity saving throw or else be blinded - supers are blinded for {blindingduration} rounds while non-supers are blinded permanently until they receive high tech or magical healing. Proper head gear or eyewear can grant immunity to the blinding effect or else grant a bonus to the Dexterity saving throw. The cost of this attack is a single action. {criticalhittext}

        id: "burning_sand",
        name: "Burning Sand",
        dice: "d4",
        logoutput: "{name} channels heat into the flowing sands and attacks their opponent's face with it: {attack} to attack for {damage} fire damage. The target must make a DC {burningsandDC} Dexterity saving throw or else be blinded - supers are blinded for {blindingduration} rounds while non-supers are blinded permanently until they receive high tech or magical healing. Proper head gear or eyewear can grant immunity to the blinding effect or else grant a bonus to the Dexterity saving throw. The cost of this attack is a single action. {criticalhittext}", // automatically blinds on a critical without eye protection
        attackType: "elemental",
        category: "Multi-Element",
        requiredElements: [
            "earth",
            "air",
            "fire"
        ],
        resolver: "burningSand",
        criticalThreat: 20,
        criticalMultiplier: 2
    }, 
    {
        // dust cloud (radius, Earth and Air): {name} channels their power into the Earth and atmosphere to create a dust cloud with a radius of {dustcloudradius} ft: the dust cloud obscures vision and ground units take -{numberofdice} to combat proficiency bonus and lose dexterity to ac. The cost is two consecutive actions or a full round action.

        id: "dust_cloud_radius",
        name: "Dust Cloud (radius)",
        dice: "d4",
        logoutput: "{name} channels their power into the Earth and atmosphere to create a dust cloud with a radius of {dustcloudradius} ft: the dust cloud obscures vision and ground units take -{numberofdice} to combat proficiency bonus and lose dexterity to ac. The cost is two consecutive actions or a full round action.",
        attackType: "elemental",
        category: "Multi-Element",
        requiredElements: ["earth", "air"],
        resolver: "dustCloud",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // freezing wind (cone, Water and Air): {name} channels their power into the surrounding air, infusing it with Elemental Cold and unleashing a freezing wind at their foe(s): targets in the {coneaoe} ft cone area of effect must make a DC {dexsavingthrow} Dexterity Saving Throw or use a reaction plus enhanced movement or else they take {damage} points of cold damage and are slowed (-6 dexterity and halved ground speed) for {slowduration} rounds. Supers can use ki points to warm their body and negate the slowed condition by spending an action and 10 qp. The cost of this attack is a full round action or two consecutive actions.

        id: "freezing_wind_cone",
        name: "Freezing Wind (cone)",
        dice: "d4",
        logoutput: "{name} channels their power into the surrounding air, infusing it with Elemental Cold and unleashing a freezing wind at their foe(s): targets in the {coneaoe} ft cone area of effect must make a DC {dexsavingthrow} Dexterity Saving Throw or use a reaction plus enhanced movement or else they take {damage} points of cold damage and are slowed (-6 dexterity and halved ground speed) for {slowduration} rounds. Supers can use ki points to warm their body and negate the slowed condition by spending an action and 10 qp. The cost of this attack is a full round action or two consecutive actions.",
        attackType: "elemental",
        category: "Multi-Element",
        requiredElements: ["water", "air"],
        resolver: "freezingWindCone",
        criticalThreat: 20,
        criticalMultiplier: 2
    },
    {
        // poison kinesis (line, special technique): {name} spends an action to turn a bit of water into Elemental Poison (choose one attribute for your poison to affect): first make a DC {concentrationDC} concentration check. If they are successful, they can use another action or complete a full round action to attack their foe with this potent poison: {attack} to attack for {damage} necrotic damage. For each round the foe can't make a DC {poisondc} Constitution saving throw they take 2 points of attribute damage; the poison becomes inert after {onedfour} rounds. Healing magic can restore attribute damage. If an attribute reaches 0, the character dies. The cost of this attack is a full round action or two consecutive actions (one to make the poison and the second to attack with it). {criticalhittext}

        id: "poison_kinesis",
        name: "Poison Kinesis (special technique)",
        dice: "d6",
        logoutput: "{name} spends an action to turn a bit of water into Elemental Poison (choose one attribute for your poison to affect): first make a DC {concentrationDC} concentration check. If they are successful, they can use another action or complete a full round action to attack their foe with this potent poison: {attack} to attack for {damage} necrotic damage. For each round the foe can't make a DC {poisondc} Constitution saving throw they take 2 points of attribute damage; the poison becomes inert after {onedfour} rounds. Healing magic can restore attribute damage. If an attribute reaches 0, the character dies. The cost of this attack is a full round action or two consecutive actions (one to make the poison and the second to attack with it). {criticalhittext}",  // critical hit probably is to permanently blind them if it confirms?
        attackType: "elemental",
        category: "Multi-Element",
        requiredElements: ["earth", "water"],
        requiredTechniques: ["poison_kinesis"],
        resolver: "poisonKinesis",
        criticalThreat: 20,
        criticalMultiplier: 2
    }
    // TO DO: Resume here, should eventually add elemental ki blasts ... though then there are all those spell effects from DBZ Arcana, including the evocation ones which may belong either here or in the magic section which i may or may not actually add
    ];  


    // #endregion

// #region Other Combat Buttons


// #endregion

// #region Stats that Scale with Level

window.proficiencyBonusScaling = [

    { minimumLevel: 1, proficiencyBonus: 3 },
    { minimumLevel: 4, proficiencyBonus: 4 },
    { minimumLevel: 6, proficiencyBonus: 5 },
    { minimumLevel: 9, proficiencyBonus: 6 },
    { minimumLevel: 11, proficiencyBonus: 7 },
    { minimumLevel: 14, proficiencyBonus: 8 },
    { minimumLevel: 16, proficiencyBonus: 9 },
    { minimumLevel: 19, proficiencyBonus: 10 },
    { minimumLevel: 21, proficiencyBonus: 11 },
    { minimumLevel: 24, proficiencyBonus: 12 }
];

window.groundSpeedScaling = [

    { minimumLevel: 1, groundSpeed: 35 },
    { minimumLevel: 2, groundSpeed: 40 },
    { minimumLevel: 3, groundSpeed: 45 },
    { minimumLevel: 4, groundSpeed: 50 },
    { minimumLevel: 5, groundSpeed: 55 },
    { minimumLevel: 6, groundSpeed: 60 },
    { minimumLevel: 8, groundSpeed: 65 },
    { minimumLevel: 10, groundSpeed: 70 },
    { minimumLevel: 12, groundSpeed: 75 },
    { minimumLevel: 13, groundSpeed: 80 },
    { minimumLevel: 15, groundSpeed: 85 },
    { minimumLevel: 17, groundSpeed: 90 },
    { minimumLevel: 20, groundSpeed: 95 },
    { minimumLevel: 22, groundSpeed: 100 },
    { minimumLevel: 24, groundSpeed: 105 }
];

window.flightSpeedScaling = [

    { minimumLevel: 1, flightSpeed: 0 },
    { minimumLevel: 5, flightSpeed: 60 },
    { minimumLevel: 6, flightSpeed: 90 },
    { minimumLevel: 7, flightSpeed: 120 },
    { minimumLevel: 8, flightSpeed: 150 },
    { minimumLevel: 9, flightSpeed: 200 },
    { minimumLevel: 10, flightSpeed: 250 },
    { minimumLevel: 11, flightSpeed: 300 },
    { minimumLevel: 12, flightSpeed: 350 },
    { minimumLevel: 13, flightSpeed: 400 },
    { minimumLevel: 14, flightSpeed: 450 },
    { minimumLevel: 15, flightSpeed: 500 },
    { minimumLevel: 16, flightSpeed: 550 },
    { minimumLevel: 17, flightSpeed: 600 },
    { minimumLevel: 18, flightSpeed: 700 },
    { minimumLevel: 19, flightSpeed: 800 },
    { minimumLevel: 20, flightSpeed: 900 },
    { minimumLevel: 21, flightSpeed: 950 },
    { minimumLevel: 22, flightSpeed: 1100 },
    { minimumLevel: 23, flightSpeed: 1200 },
    { minimumLevel: 24, flightSpeed: 1350 },
    { minimumLevel: 25, flightSpeed: 1500 }
];

window.unarmedDamageProgression = [
        { numberOfDice: 1, dieSides: 6 },
        { numberOfDice: 1, dieSides: 8 },
        { numberOfDice: 1, dieSides: 10 },
        { numberOfDice: 2, dieSides: 6 },
        { numberOfDice: 2, dieSides: 10 },
        { numberOfDice: 3, dieSides: 8 },
        { numberOfDice: 4, dieSides: 8 },
        { numberOfDice: 5, dieSides: 8 }
];

window.stepProgression = [
        { minimumLevel: 5, maxDistance: 5, qpCostper5ft: 12 },
        { minimumLevel: 6, maxDistance: 10, qpCostper5ft: 11 },
        { minimumLevel: 9, maxDistance: 15, qpCostper5ft: 10 },
        { minimumLevel: 11, maxDistance: 20, qpCostper5ft: 9 },
        { minimumLevel: 13, maxDistance: 25, qpCostper5ft: 8 },
        { minimumLevel: 15, maxDistance: 30, qpCostper5ft: 8 },
        { minimumLevel: 17, maxDistance: 35, qpCostper5ft: 7 },
        { minimumLevel: 19, maxDistance: 40, qpCostper5ft: 6 },
        { minimumLevel: 21, maxDistance: 45, qpCostper5ft: 5 },
        { minimumLevel: 23, maxDistance: 50, qpCostper5ft: 5 },
        { minimumLevel: 25, maxDistance: 55, qpCostper5ft: 4 },
        { minimumLevel: 26, maxDistance: 60, qpCostper5ft: 4 },
        { minimumLevel: 27, maxDistance: 65, qpCostper5ft: 4 },
        { minimumLevel: 28, maxDistance: 70, qpCostper5ft: 4 },
        { minimumLevel: 29, maxDistance: 75, qpCostper5ft: 4 },
        { minimumLevel: 30, maxDistance: 80, qpCostper5ft: 4 }
];


window.bonusMeleeDamageScaling = [
        { level: 1, meleeBonusDamage: 4 },
        { level: 2, meleeBonusDamage: 6 },
        { level: 3, meleeBonusDamage: 7 },
        { level: 4, meleeBonusDamage: 8 },
        { level: 5, meleeBonusDamage: 9 },
        { level: 6, meleeBonusDamage: 10 },
        { level: 7, meleeBonusDamage: 11 },
        { level: 8, meleeBonusDamage: 12 },
        { level: 9, meleeBonusDamage: 13 },
        { level: 10, meleeBonusDamage: 14 },
        { level: 11, meleeBonusDamage: 16 },
        { level: 12, meleeBonusDamage: 18 },
        { level: 13, meleeBonusDamage: 19 },
        { level: 14, meleeBonusDamage: 20 },
        { level: 15, meleeBonusDamage: 22 },
        { level: 16, meleeBonusDamage: 23 },
        { level: 17, meleeBonusDamage: 25 },
        { level: 18, meleeBonusDamage: 26 },
        { level: 19, meleeBonusDamage: 28 },
        { level: 20, meleeBonusDamage: 30 },
        { level: 21, meleeBonusDamage: 33 },
        { level: 22, meleeBonusDamage: 35 },
        { level: 23, meleeBonusDamage: 38 },
        { level: 24, meleeBonusDamage: 40 },
        { level: 25, meleeBonusDamage: 42 }
];

window.dodgeACBonusScaling = [
        { level: 1, dodgeACBonus: 1 },
        { level: 2, dodgeACBonus: 2 },
        { level: 3, dodgeACBonus: 3 },
        { level: 4, dodgeACBonus: 3 },
        { level: 5, dodgeACBonus: 3 },
        { level: 6, dodgeACBonus: 4 },
        { level: 7, dodgeACBonus: 4 },
        { level: 8, dodgeACBonus: 4 },
        { level: 9, dodgeACBonus: 5 },
        { level: 10, dodgeACBonus: 5 },
        { level: 11, dodgeACBonus: 5 },
        { level: 12, dodgeACBonus: 6 },
        { level: 13, dodgeACBonus: 6 },
        { level: 14, dodgeACBonus: 7 },
        { level: 15, dodgeACBonus: 7 },
        { level: 16, dodgeACBonus: 8 },
        { level: 17, dodgeACBonus: 8 },
        { level: 18, dodgeACBonus: 9 },
        { level: 19, dodgeACBonus: 9 },
        { level: 20, dodgeACBonus: 10 },
        { level: 21, dodgeACBonus: 10 },
        { level: 22, dodgeACBonus: 11 },
        { level: 23, dodgeACBonus: 11 },
        { level: 24, dodgeACBonus: 12 },
        { level: 25, dodgeACBonus: 12 }
];

window.liftingStrengthMultiplierScaling = [
        { level: 1, strengthMultiplier: 3 },
        { level: 2, strengthMultiplier: 6 },
        { level: 3, strengthMultiplier: 8 },
        { level: 4, strengthMultiplier: 10 },
        { level: 5, strengthMultiplier: 12 },
        { level: 6, strengthMultiplier: 14 },
        { level: 7, strengthMultiplier: 16 },
        { level: 8, strengthMultiplier: 18 },
        { level: 9, strengthMultiplier: 22 },
        { level: 10, strengthMultiplier: 26 },
        { level: 11, strengthMultiplier: 32 },
        { level: 12, strengthMultiplier: 40 },
        { level: 13, strengthMultiplier: 45 },
        { level: 14, strengthMultiplier: 50 },
        { level: 15, strengthMultiplier: 60 },
        { level: 16, strengthMultiplier: 65 },
        { level: 17, strengthMultiplier: 75 },
        { level: 18, strengthMultiplier: 80 },
        { level: 19, strengthMultiplier: 90 },
        { level: 20, strengthMultiplier: 100 },
        { level: 21, strengthMultiplier: 115 },
        { level: 22, strengthMultiplier: 125 },
        { level: 23, strengthMultiplier: 140 },
        { level: 24, strengthMultiplier: 150 },
        { level: 25, strengthMultiplier: 160 }
];

window.elementalProgression = [
        { minimumLevel: 2, maxDice: 1, lineRange: 80, coneAOE: 10, radiusAOE: 5 },
        { minimumLevel: 4, maxDice: 2, lineRange: 80, coneAOE: 15, radiusAOE: 10 },
        { minimumLevel: 6, maxDice: 3, lineRange: 80, coneAOE: 25, radiusAOE: 20 },
        { minimumLevel: 8, maxDice: 3, lineRange: 80, coneAOE: 25, radiusAOE: 20 },
        { minimumLevel: 10, maxDice: 4, lineRange: 80, coneAOE: 30, radiusAOE: 25 },
        { minimumLevel: 12, maxDice: 5, lineRange: 80, coneAOE: 35, radiusAOE: 30 },
        { minimumLevel: 14, maxDice: 6, lineRange: 80, coneAOE: 40, radiusAOE: 35 },
        { minimumLevel: 16, maxDice: 6, lineRange: 80, coneAOE: 40, radiusAOE: 35 },
        { minimumLevel: 18, maxDice: 7, lineRange: 80, coneAOE: 45, radiusAOE: 40 },
        { minimumLevel: 20, maxDice: 8, lineRange: 80, coneAOE: 50, radiusAOE: 45 },
        { minimumLevel: 22, maxDice: 9, lineRange: 80, coneAOE: 60, radiusAOE: 50 },
        { minimumLevel: 24, maxDice: 9, lineRange: 80, coneAOE: 60, radiusAOE: 50 }
];


window.powerLevelProgression = [

    { adjustedLevel: 1, powerLevel: 100, battlePower: 100 },
    { adjustedLevel: 2, powerLevel: 200, battlePower: 200 },
    { adjustedLevel: 3, powerLevel: 300, battlePower: 300 },
    { adjustedLevel: 4, powerLevel: 400, battlePower: 500 },
    { adjustedLevel: 5, powerLevel: 500, battlePower: 750 },
    { adjustedLevel: 6, powerLevel: 600, battlePower: 1050 },
    { adjustedLevel: 7, powerLevel: 700, battlePower: 1500 },
    { adjustedLevel: 8, powerLevel: 800, battlePower: 2000 },
    { adjustedLevel: 9, powerLevel: 900, battlePower: 2500 },
    { adjustedLevel: 10, powerLevel: 1000, battlePower: 3250 },
    { adjustedLevel: 11, powerLevel: 1100, battlePower: 4000 },
    { adjustedLevel: 12, powerLevel: 1200, battlePower: 5000 },
    { adjustedLevel: 13, powerLevel: 1300, battlePower: 6000 },
    { adjustedLevel: 14, powerLevel: 1400, battlePower: 7000 },
    { adjustedLevel: 15, powerLevel: 1500, battlePower: 8350 },
    { adjustedLevel: 16, powerLevel: 1600, battlePower: 9750 },
    { adjustedLevel: 17, powerLevel: 1700, battlePower: 11200 },
    { adjustedLevel: 18, powerLevel: 1800, battlePower: 12850 },
    { adjustedLevel: 19, powerLevel: 1900, battlePower: 14600 },
    { adjustedLevel: 20, powerLevel: 2000, battlePower: 16500 },
    { adjustedLevel: 21, powerLevel: 2100, battlePower: 18550 },
    { adjustedLevel: 22, powerLevel: 2200, battlePower: 20700 },
    { adjustedLevel: 23, powerLevel: 2300, battlePower: 23000 },
    { adjustedLevel: 24, powerLevel: 2400, battlePower: 25500 },
    { adjustedLevel: 25, powerLevel: 2500, battlePower: 28000 },
    { adjustedLevel: 26, powerLevel: 2550, battlePower: 28500 },
    { adjustedLevel: 27, powerLevel: 2600, battlePower: 29000 },
    { adjustedLevel: 28, powerLevel: 2650, battlePower: 29500 },
    { adjustedLevel: 29, powerLevel: 2700, battlePower: 30000 },
    { adjustedLevel: 30, powerLevel: 2750, battlePower: 30500 },
    { adjustedLevel: 31, powerLevel: 2800, battlePower: 31000 },
    { adjustedLevel: 32, powerLevel: 2850, battlePower: 31500 },
    { adjustedLevel: 33, powerLevel: 2900, battlePower: 32000 },
    { adjustedLevel: 34, powerLevel: 2950, battlePower: 32500 },
    { adjustedLevel: 35, powerLevel: 3000, battlePower: 33000 },
    { adjustedLevel: 36, powerLevel: 3050, battlePower: 33500 },
    { adjustedLevel: 37, powerLevel: 3100, battlePower: 34000 },
    { adjustedLevel: 38, powerLevel: 3150, battlePower: 34500 },
    { adjustedLevel: 39, powerLevel: 3200, battlePower: 35000 },
    { adjustedLevel: 40, powerLevel: 3250, battlePower: 35500 },
    { adjustedLevel: 41, powerLevel: 3300, battlePower: 36000 },
    { adjustedLevel: 42, powerLevel: 3350, battlePower: 36500 },
    { adjustedLevel: 43, powerLevel: 3400, battlePower: 37000 },
    { adjustedLevel: 44, powerLevel: 3450, battlePower: 37500 },
    { adjustedLevel: 45, powerLevel: 3500, battlePower: 38000 },
    { adjustedLevel: 46, powerLevel: 3550, battlePower: 38500 },
    { adjustedLevel: 47, powerLevel: 3600, battlePower: 39000 },
    { adjustedLevel: 48, powerLevel: 3650, battlePower: 39500 },
    { adjustedLevel: 49, powerLevel: 3700, battlePower: 40000 },
    { adjustedLevel: 50, powerLevel: 3750, battlePower: 40500 },
    
];


// #endregion

// #region Transformations

// TODO: Resume here, transforming between forms at reduced cost is not implemented, except for the three levels of Beyond Super Saiyan ... important to implement this 

window.transformations = [    
    {
        // "Requires level 3. Berserk I gives 2 additional ki blast and ki wave dice; it increases flight speed by +50 ft (+5 ft on the ground) or by 15% of your base flight speed if that would be higher; it increases melee proficiency bonus by 3 and melee damage by 7; it increases hp per level by 5 and qp capacity per level by 2; however, it gives -2 to ac due to recklessness, or double that without proficiency. It also boosts lifting strength by about 1.5x. It lasts for 5 + con rounds, or for 3 + con rounds without proficiency; it costs 15 qp to use, and if you are using this ability without proficiency you must pass a DC 15 con + cha check (+3 bonus if you are a Saiyan) or else you lose the 15 qp without transforming. You are fatigued for 2d4 rounds afterward (-2 to physical attributes) and can't use this ability again until the fatigue wears off. +2 adjusted level (+200 power level). Dark green aura."

        id: "berserki",
        name: "Berserk I",

        bonusHpPerLevel: 5,
        bonusQpPerLevel: 2,
        bonusCombatPb: 3,
        dodgeAcBonus: -2,   // TO DO: Resume here, it's -4 without proficiency (probably implement this part in resolver). Have two versions, proficient and not proficient? Also, what about implementing fatigue? Just leave it in the combat log description or something?
        bonusMeleeDamage: 7,
        bonusLiftingStr: 1.5,
        bonusSpeed: 50,
        bonusSpeedPercentage: 15,
        bonusGroundSpeed: 5,
        bonusKiDice: 2,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 0,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 0,
        bonusReactionsPerRound: 0,
        bonusStepDistance: 0,
        adjustedLevelIncrease: 2,

        duration: 5,    // TO DO: Resume here, somehow I have to make it so it's 5 + con (with proficiency - otherwise 3 + con)
        qpCost: 15,  // // TO DO: Resume here, without proficiency you also have to make a DC 15 con + cha check

        levelRequirement: 3,
        prerequisites: [],

        special: "The user gains the standard benefits of Berserk I.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "{name} goes Berserk (they used Berserk I); their eyes begin to glow and their aura becomes visible - an angry, flaming dark green."
    },
    {
        // "Requires level 5. Kaioken I gives 3 additional ki blast and ki wave dice; it increases flight speed by +60 ft (+10 ft on the ground) or by 18% of your base flight speed if that would be higher; it increases combat proficiency bonus and dodge ac by 3; increases melee damage by 7; increases hp per level by 6 and qp capacity per level by 2; costs 12 qp to initiate then burns through -5 hp per turn. Boosts lifting strength by about 1.5x. +3 adjusted level (+300 power level). Dark red aura.",

        id: "kaiokeni",
        name: "Kaioken I",

        bonusHpPerLevel: 6,
        bonusQpPerLevel: 2,
        bonusCombatPb: 3,
        dodgeAcBonus: 3,
        bonusMeleeDamage: 7,
        bonusLiftingStr: 1.5,
        bonusSpeed: 60,
        bonusSpeedPercentage: 18,
        bonusGroundSpeed: 10,
        bonusKiDice: 3,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 0,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 0,
        bonusReactionsPerRound: 0,
        bonusStepDistance: 0,
        adjustedLevelIncrease: 3,

        duration: 100, // TO DO: Resume here - lasts for the encounter, how to represent this? 100 or null?
        qpCost: 12,

        levelRequirement: 5,
        prerequisites: [],

        special: "The user gains the standard benefits of Kaioken I.",   // TO DO: Resume here - what was "special" used for?
        // TO DO: Resume here - what about the -5 hp per turn?
        logOutput: "{name} uses the Kaioken technique to pull in energy faster, increase its circulation rate, and to simultaneously increase their power level (they used Kaioken I); their eyes begin to glow and their aura becomes visible - an unstable, flaming dark red."
    },
    {
        // Requires level 5. Berserk II gives 4 additional ki blast and ki wave dice; it increases flight speed by +80 ft (+10 ft on the ground) or by 20% of your base flight speed if that would be higher; it increases melee proficiency bonus by 4 and melee damage by 10; it increases hp per level by 10 and qp capacity per level by 4; however, it gives -3 to ac, or double that without proficiency. It costs 20 qp to initiate, and you must pass a DC 18 con + cha check (+3 bonus for Saiyans) if using it without proficiency; otherwise it is the same as Berserk I but the fatigue penalty goes up to -3, and it gives one extra reaction per turn. Boosts lifting strength by about 1.75x. Going up to Berserk II while Berserk I is active requires an action and 10 qp but doesn't require another check. It applies +cha rounds to the transformation duration and will increase the fatigue penalty. +4 adjusted level (+400 power level). Dark green aura.
        
        id: "berserkii",
        name: "Berserk II",

        bonusHpPerLevel: 10,
        bonusQpPerLevel: 4,
        bonusCombatPb: 4,
        dodgeAcBonus: -3,   // TO DO: Resume here, make it -6 without proficiency, think I might just need special resolver code 
        bonusMeleeDamage: 10,
        bonusLiftingStr: 1.75,
        bonusSpeed: 80,
        bonusSpeedPercentage: 20,
        bonusGroundSpeed: 10,
        bonusKiDice: 4,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 0,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 0,
        bonusReactionsPerRound: 1,
        bonusStepDistance: 0,
        adjustedLevelIncrease: 4,

        duration: 5,     // TO DO: Resume here, somehow I have to make it so it's 5 + con (with proficiency - otherwise 3 + con)
        qpCost: 20,

        levelRequirement: 5,
        prerequisites: [],

        special: "The user gains the standard benefits of Berserk II.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "{name} goes Berserk (they used an evolved form of Berserk); their eyes begin to glow and their aura becomes a fiery, luminous green."
    },
    {
        // Requires level 7. Kaioken II gives 5 additional ki blast and ki wave dice; it increases flight speed by +100 ft (+15 ft on the ground) or by 25% of your base flight speed if that would be higher; it increases combat proficiency bonus and dodge ac by 5; increases melee damage by 10; it increases hp per level by 12 and qp capacity per level by 4; it costs 18 qp to initiate then burns through -10 hp per turn. Boosts lifting strength by about 1.75x. You can go up from Kaioken I to Kaioken II by spending a bonus action and 6 qp, but you have to pay the extra 5 hp that round. Gives one extra reaction per turn. +5 adjusted level. (+500 power level). Dark red aura.

        id: "kaiokenii",
        name: "Kaioken II",

        bonusHpPerLevel: 12,
        bonusQpPerLevel: 4,
        bonusCombatPb: 5,
        dodgeAcBonus: 5,
        bonusMeleeDamage: 10,
        bonusLiftingStr: 1.75,
        bonusSpeed: 100,
        bonusSpeedPercentage: 25,
        bonusGroundSpeed: 15,
        bonusKiDice: 5,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 0,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 0,
        bonusActionsPerRound: 0,
        bonusReactionsPerRound: 1,
        bonusStepDistance: 0,
        adjustedLevelIncrease: 5,

        duration: 100,  // // TO DO: Resume here - -10 hp per turn?
        qpCost: 18,

        levelRequirement: 7,
        prerequisites: [],

        special: "The user gains the standard benefits of Kaioken II.",
        logOutput: "{name} uses an advanced version of the Kaioken technique to pull in energy faster, increase its circulation rate to an unsafe level, and to simultaneously increase their power level (they used Kaioken II); their eyes begin to glow and their aura becomes visible - a highly unstable, fiery bright red."
    },
    {
        // This is a stable Tier II transformation that requires level 9, and is most notably used by Master Roshi. It is identical to Berserk II in terms of the bonuses gained, but it is not anger based and instead the user grows in size and muscularity. Also, there is no defense penalty due to recklessness. In addition to the bonuses from increasing power level, it affects your base stats. The physical part of the transformation increases base strength and constitution by 4, but reduces dexterity by 4. Costs 30 qp to initiate, then lasts for up to 12 + con rounds. You can spend an additional 5 qp to further increase base strength and constitution by another 2 points, but at the cost of further reducing dexterity by 2 points. It boosts lifting strength by changing the base strength in addition to the 1.75x from the power level increase. After activating this transformation, the user gets 1d12 * con temporary qp. After it ends, you have to wait 1d4 hours before using it again since the shapechange stresses the body. Aura may intensify but no special color associated with this transformation. Useable 1 + con times per day. +6 adjusted level (+600 power level).

        id: "bufftransformation",
        name: "Buff Transformation",

        bonusHpPerLevel: 10,
        bonusQpPerLevel: 4,
        bonusCombatPb: 4,
        dodgeAcBonus: -3,   // TO DO: Resume here, make it -6 without proficiency, think I might just need special resolver code 
        bonusMeleeDamage: 10,
        bonusLiftingStr: 1.75,
        bonusSpeed: 80,
        bonusSpeedPercentage: 20,
        bonusGroundSpeed: 10,
        bonusKiDice: 4,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 0,
        bonusStrength: 4,
        bonusDexterity: -4,
        bonusConstitution: 4,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 0,
        bonusReactionsPerRound: 1,
        bonusStepDistance: 10,
        adjustedLevelIncrease: 6,

        duration: 12,   // TO DO: Resume here, 12 + con; also, 1d12 * con temporary qp
        qpCost: 30,

        levelRequirement: 9,
        prerequisites: [],

        special: "The user gains the standard benefits of Buff Transformation.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "{name} transforms into larger, hulking version of themselves. Their aura intensifies."
    },
    {
        // "Requires level 11, charisma 13, and Saiyan race (or related lineage). Super Saiyan I gives 7 additional ki blast and ki wave dice; it increases flight speed by 160 ft (+25 ft ground speed) or by by 35% if that would be higher; it increases combat proficiency bonus and dodge ac by 8; increases melee damage by 16; it increases hp per level by 16; and it gives +12 charisma for determining ki blast and ki wave damage, qp capacity, and for calculating values associated with other psychic powers. Boosts lifting strength by about 2.25x. Costs 40 qp to initiate and then lasts until the end of the encounter; gives one extra action (which could be an attack) plus an extra reaction per turn. Adjusted level is +9 (+900 power level). Golden aura with sparks and dramatic psychokinesis when transforming (you have to watch the anime to understand) and blue-green irises. 1 + con uses per day."

        id: "ssji",
        name: "Super Saiyan",

        bonusHpPerLevel: 16,
        bonusQpPerLevel: 0,
        bonusCombatPb: 8,
        dodgeAcBonus: 8,
        bonusMeleeDamage: 16,
        bonusLiftingStr: 2.25,
        bonusSpeed: 160,
        bonusSpeedPercentage: 35,
        bonusGroundSpeed: 25,
        bonusKiDice: 7,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 12,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 1,
        bonusStepDistance: 10,
        adjustedLevelIncrease: 9,

        duration: null,
        qpCost: 40,

        levelRequirement: 11,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Saiyan.",
        logOutput: "The earth around them quakes as {name} transforms into a Super Saiyan. The air around them crackles with sparks, their eyes begin to glow blue-green, and their aura becomes an intense, luminous gold."

    },
    {

        // When transforming into a Super Saiyan, you can choose a more muscular form at the cost of some speed and agility. Get +2 strength, bonus melee damage, and hp per level, but -2 dexterity and -1 dodge ac bonus. For SSJ II/III, the stat changes are the same, but instead get +4 bonus melee damage and +3 hp per level but -2 to dodge ac bonus. The transformation cost increases by 10 qp for SSJ I or by 15 qp for SSJ II/III.

        id: "buffssj",
        name: "Super Saiyan (Buff)",

        bonusHpPerLevel: 18,
        bonusQpPerLevel: 0,
        bonusCombatPb: 8,
        dodgeAcBonus: 7,
        bonusMeleeDamage: 18,
        bonusLiftingStr: 2.25,
        bonusSpeed: 160,
        bonusSpeedPercentage: 35,
        bonusGroundSpeed: 25,
        bonusKiDice: 7,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 12,
        bonusStrength: 2,
        bonusDexterity: -2,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 1,
        bonusStepDistance: 10,
        adjustedLevelIncrease: 9,

        duration: null,
        qpCost: 50,

        levelRequirement: 11,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Saiyan (Buff).",
        logOutput: "The earth around them quakes as {name} transforms into a Super Saiyan. The air around them crackles with sparks, their eyes begin to glow blue-green, their muscles bulge, and their aura becomes an intense, luminous gold."

    },
    // Beyond Super Saiyan: This is a way of increasing power level when using the Super Saiyan form, but unlike with SSJ II, it has the side effect of increasing bulk in proportion to the power level increase. If n is the power increase factor, then 2 <= n <= 6, and the bonuses and penalties for this transformation are:
    {
        // n = 2:
        // + n strength, + n * 2 bonus melee damage, + n * 2 hp per level, + n qp per level, + (n - 1) additional ki blast and ki wave dice, - n dexterity, - (1 + 0.5 * n) dodge ac bonus, - 20 * n ft flight speed, and + (n / 2) adjusted level.
                // The transformation costs n * 10 qp plus a full round action, and you must already be transformed into a Super Saiyan. Beyond Super Saiyan requires level 13 and it is only useable with SSJ I (and it doesn't require an additional odd level ability slot).

        id: "beyondssji_i", //only available when transformed into ssj i and at least level 13
        name: "Beyond Super Saiyan (Bulky)",

        bonusHpPerLevel: 20,
        bonusQpPerLevel: 2,
        bonusCombatPb: 8,
        dodgeAcBonus: 6,
        bonusMeleeDamage: 20,
        bonusLiftingStr: 2.25,
        bonusSpeed: 120,
        bonusSpeedPercentage: 35,
        bonusGroundSpeed: 25,
        bonusKiDice: 8,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 12,
        bonusStrength: 2,
        bonusDexterity: -2,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 1,
        bonusStepDistance: 10,
        adjustedLevelIncrease: 10,

        duration: null,
        qpCost: 20,

        levelRequirement: 13,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Saiyan (Bulky).",   // TO DO: Resume here, this transformation should only show while SSJ or Buff SSJ is active
        logOutput: "The fabric of reality shudders as {name} transforms into a form beyond Super Saiyan. The air around them is so tense it crackles with electric discharges, their eyes glow brighter, and then their body and muscles abruptly grow larger as their power skyrockets!"
    },
    {
        // n = 4:
        // + n strength, + n * 2 bonus melee damage, + n * 2 hp per level, + n qp per level, + (n - 1) additional ki blast and ki wave dice, - n dexterity, - (1 + 0.5 * n) dodge ac bonus, - 20 * n ft flight speed, and + (n / 2) adjusted level.
                // The transformation costs n * 10 qp plus a full round action, and you must already be transformed into a Super Saiyan. Beyond Super Saiyan requires level 13 and it is only useable with SSJ I (and it doesn't require an additional odd level ability slot).

        id: "beyondssji_ii",
        name: "Beyond Super Saiyan (Bulkier)",

        bonusHpPerLevel: 24,
        bonusQpPerLevel: 4,
        bonusCombatPb: 8,
        dodgeAcBonus: 5,
        bonusMeleeDamage: 24,
        bonusLiftingStr: 2.25,
        bonusSpeed: 80,
        bonusSpeedPercentage: 35,
        bonusGroundSpeed: 25,
        bonusKiDice: 10,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 12,
        bonusStrength: 4,
        bonusDexterity: -4,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 1,
        bonusStepDistance: 10,
        adjustedLevelIncrease: 11,

        duration: null,
        qpCost: 20,

        levelRequirement: 13,
        prerequisites: [],

        special: "The user gains the standard benefits of Beyond Super Saiyan (Bulkier).",   // TO DO: Resume here, this transformation should only show while Beyond Super Saiyan (Bulky) is active
        logOutput: "{name} strains to pull in more energy, and then abruptly their power spikes and their muscles grow even bulkier - they have ascended beyond Beyond Super Saiyan."
    },
    {
        // n = 6:
        // + n strength, + n * 2 bonus melee damage, + n * 2 hp per level, + n qp per level, + (n - 1) additional ki blast and ki wave dice, - n dexterity, - (1 + 0.5 * n) dodge ac bonus, - 20 * n ft flight speed, and + (n / 2) adjusted level.
                // The transformation costs n * 10 qp plus a full round action, and you must already be transformed into a Super Saiyan. Beyond Super Saiyan requires level 13 and it is only useable with SSJ I (and it doesn't require an additional odd level ability slot).

        id: "beyondssji_iii",
        name: "Beyond Super Saiyan (Bulkiest)",

        bonusHpPerLevel: 28,
        bonusQpPerLevel: 6,
        bonusCombatPb: 8,
        dodgeAcBonus: 4,
        bonusMeleeDamage: 28,
        bonusLiftingStr: 2.25,
        bonusSpeed: 40,
        bonusSpeedPercentage: 35,
        bonusGroundSpeed: 25,
        bonusKiDice: 12,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 12,
        bonusStrength: 6,
        bonusDexterity: -6,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 1,
        bonusStepDistance: 10,
        adjustedLevelIncrease: 12,

        duration: null,
        qpCost: 20,

        levelRequirement: 13,
        prerequisites: [],

        special: "The user gains the standard benefits of Beyond Super Saiyan (Bulkiest).",   // TO DO: Resume here, this transformation should only show while Beyond Super Saiyan (Bulkier) is active
        logOutput: "{name} screams as they push Beyond Super Saiyan to its limit - their muscles bulk up to the maximum size their skeletal structure can handle and their power spikes one more time."
    },
    {
        // "Requires level 15 and Super Saiyan I. Super Saiyan II gives 11 additional ki blast and ki wave dice; gives +280 ft flight speed (+35 ft ground speed) or +50% flight speed if higher; gives +10 to combat proficiency bonus and dodge ac; gives +24 to melee damage; increases hp per level by 24; and it gives +16 to charisma for determining ki blast and ki wave damage, qp capacity, and for calculating values associated with other psychic powers; costs 60 qp to initiate unless you already have Super Saiyan I active – then you can spend only 20 qp and an action; gives one extra action plus two extra reactions. Boosts lifting strength by about 3x. Adjusted level is +12 (+1200 power level). Golden aura, glowing irises, and even more sparks and psychic turbulence when transforming than SSJ I. Useable 1 + con times per day. Once you attain SSJ II, you get +3 uses per day of SSJ I."

        id: "ssjii",
        name: "Super Saiyan II",

        bonusHpPerLevel: 24,
        bonusQpPerLevel: 0,
        bonusCombatPb: 10,
        dodgeAcBonus: 10,
        bonusMeleeDamage: 24,
        bonusLiftingStr: 3,
        bonusSpeed: 270,
        bonusSpeedPercentage: 50,
        bonusGroundSpeed: 36,
        bonusKiDice: 11,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 16,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 2,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 2,
        bonusStepDistance: 15,
        adjustedLevelIncrease: 12,

        duration: 100,
        qpCost: 60,

        levelRequirement: 15,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Saiyan II.",
        logOutput: "The earth around {name} shakes as they transform into a Super Saiyan II. A crater forms where {name} stands, nearby debris levitate, and the air around them crackles with lightning and sparks. {name}'s eyes begin to glow bright blue-green, and their aura becomes a brilliant, flaming gold."
    },
    {
        // When transforming into a Super Saiyan, you can choose a more muscular form at the cost of some speed and agility. Get +2 strength, bonus melee damage, and hp per level, but -2 dexterity and -1 dodge ac bonus. For SSJ II/III, the stat changes are the same, but instead get +4 bonus melee damage and +3 hp per level but -2 to dodge ac bonus. The transformation cost increases by 10 qp for SSJ I or by 15 qp for SSJ II/III.

        id: "buffssjii",
        name: "Super Saiyan II (Buff)",

        bonusHpPerLevel: 27,
        bonusQpPerLevel: 0,
        bonusCombatPb: 10,
        dodgeAcBonus: 8,
        bonusMeleeDamage: 28,
        bonusLiftingStr: 3,
        bonusSpeed: 270,
        bonusSpeedPercentage: 50,
        bonusGroundSpeed: 36,
        bonusKiDice: 11,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 16,
        bonusStrength: 2,
        bonusDexterity: -2,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 2,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 2,
        bonusStepDistance: 15,
        adjustedLevelIncrease: 12,

        duration: 100,
        qpCost: 75,

        levelRequirement: 15,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Saiyan II (Buff).",
        logOutput: "The earth around {name} shakes as they transform into a Super Saiyan II. A crater forms where {name} stands, nearby debris levitate, and the air around them crackles with lightning and sparks. {name}'s eyes begin to glow bright blue-green,their muscles bulge, and their aura becomes a brilliant, flaming gold."

    },
    {
        // Requires level 17 and Super Saiyan II. Super Saiyan III is Super Saiyan taken to an extreme. It is a reckless transformation that can massively boost power at the cost of life force and risk to the user. It gives 13 additional ki blast and ki wave dice; gives +400 ft flight speed (+45 ft ground speed) or +60% flight speed if higher; gives +13 to combat proficiency bonus and dodge ac; gives +34 to melee damage; increases hp per level by 34; and it gives +4 qp per level in addition to +16 to charisma for determining ki blast and ki wave damage, qp capacity, and for calculating values associated with other psychic powers; costs 80 qp to initiate unless you already have Super Saiyan II active – then you can spend only 20 qp and an action; gives one extra action plus two extra reactions. Boosts lifting strength by about 3.5x. Lasts for 7 + con rounds and useable only once per encounter. Adjusted level is +14 (+1400 power level). Brilliant golden aura and the user becomes the center of an electric storm of power when transforming. Each use costs two uses of SSJ II.

        id: "ssjiii",
        name: "Super Saiyan III",

        bonusHpPerLevel: 34,
        bonusQpPerLevel: 4,
        bonusCombatPb: 13,
        dodgeAcBonus: 13,
        bonusMeleeDamage: 34,
        bonusLiftingStr: 3.5,
        bonusSpeed: 400,
        bonusSpeedPercentage: 60,
        bonusGroundSpeed: 45,
        bonusKiDice: 13,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 16,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 2,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 2,
        bonusStepDistance: 15,
        adjustedLevelIncrease: 14,

        duration: 7,    // TO DO: Resume here, 7 + con rounds and once per encounter
        qpCost: 80,

        levelRequirement: 17,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Saiyan III.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "The world quakes and lightning flashes as {name} transforms into a Super Saiyan III. Their eyes begin to glow bright blue-green their aura a blindingly bright gold - they become the center of an electrical storm of power."
    },
    {
        // When transforming into a Super Saiyan, you can choose a more muscular form at the cost of some speed and agility. Get +2 strength, bonus melee damage, and hp per level, but -2 dexterity and -1 dodge ac bonus. For SSJ II/III, the stat changes are the same, but instead get +4 bonus melee damage and +3 hp per level but -2 to dodge ac bonus. The transformation cost increases by 10 qp for SSJ I or by 15 qp for SSJ II/III.

        id: "buffssjiii",
        name: "Super Saiyan III (buff)",

        bonusHpPerLevel: 37,
        bonusQpPerLevel: 4,
        bonusCombatPb: 13,
        dodgeAcBonus: 11,
        bonusMeleeDamage: 38,
        bonusLiftingStr: 3.5,
        bonusSpeed: 400,
        bonusSpeedPercentage: 60,
        bonusGroundSpeed: 45,
        bonusKiDice: 13,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 16,
        bonusStrength: 2,
        bonusDexterity: -2,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 2,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 2,
        bonusStepDistance: 15,
        adjustedLevelIncrease: 14,

        duration: 7,    // TO DO: Resume here, 7 + con rounds and once per encounter
        qpCost: 95,

        levelRequirement: 17,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Saiyan III.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "The world quakes and lightning flashes as {name} transforms into a Super Saiyan III. Their eyes begin to glow bright blue-green, their muscles bulge, and their aura becomes a blindingly bright gold - they become the center of an electrical storm of power."
    },
    {
        // Requires level 11 and charisma or wisdom 13. Magic Kaioken I gives 6 additional ki blast and ki wave dice; it gives 5 additional elemental dice, and boosts cone and radius aoe for elemental effects by 25%; it increases flight speed by +160 ft (+20 ft ground speed) or +35% if higher; increases wisdom and charisma by +10 for determining ki blast and ki wave damage, elemental effect magnitudes, qp capacity, wis to ac, and for other psychic powers; it increases combat proficiency bonus by 10 and melee damage by 12; it increases dodge ac by 6; and it increases hp per level by 12. Gives an extra action (which could be an extra attack) plus an extra reaction per turn. Increases lifting strength by about 1.75x and moreso increases lifting stamina due to increased rate of super qi metabolism (as opposed to just increasing power level). Also, this transformation increases qp recharge rate by 10% if using a full round action or by 5% if using individual actions (using up to 3 actions this way). Costs 35 qp to initiate then lasts until the end of the encounter. Adjusted level is +9 (+900 power level). The aura and iris color depend on the individual (a blue aura is common), and the aura need not be monochrome. Useable 1 + con times per day.

        id: "mki",
        name: "Magic Kaioken",

        bonusHpPerLevel: 12,
        bonusQpPerLevel: 0,
        bonusCombatPb: 10,
        dodgeAcBonus: 6,
        bonusMeleeDamage: 12,
        bonusLiftingStr: 1.75,
        bonusSpeed: 170,
        bonusSpeedPercentage: 35,
        bonusGroundSpeed: 20,
        bonusKiDice: 6,
        bonusElementalDice: 5,  // TO DO: Resume here, boosts cone and radius aoe for elemental effects by 25%? +10% qp recharge rate? (***implement in the qp recharge button***)
        bonusWisdom: 10,
        bonusCharisma: 10,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 1,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 1,
        bonusStepDistance: 10,
        adjustedLevelIncrease: 9,

        duration: 100,
        qpCost: 35,

        bonusKiRegenPerAction: 5,
        bonusKiRegenPerRound: 10,

        levelRequirement: 11,
        prerequisites: [],

        special: "The user gains the standard benefits of Magic Kaioken.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "{name} uses the Magic Kaioken transformation technique to jump up an energy level and improve energy circulation at the cost of life force. Their eyes begin to glow and their aura intensifies and becomes visible."
    },
    {
        // Requires level 15 and Magic Kaioken I. Magic Kaioken II gives 9 additional ki blast and ki wave dice; it gives 7 additional elemental dice, and boosts cone and radius aoe for elemental effects by 50% (including the increments for extended range, i.e. damage is reduced by 25% every 15 ft for Sages and Healers); increases flight speed by 280 ft (+30 ft ground speed) or 50% if higher; it gives +14 to wisdom and charisma for determining ki blast and ki wave damage, elemental effect magnitudes, qp capacity, wis to ac, and for other psychic powers; it increases combat proficiency bonus by 12 and melee damage by 18; it increases dodge ac by 8; it increases hp per level by 18; and it gives an extra action plus two extra reactions per turn; costs 50 qp to initiate unless already using Magic Kaioken I, then it only costs 15 qp and an action. Increases lifting strength by about 2.25x and greatly increases lifting stamina. Increases qp recharge rate by 10% if using a full round action or by 5% if using individual actions (using up to 3 actions this way). Adjusted level is +12 (+1200 power level). Aura depends on individual, and it might be brighter or more complex than MK I's aura. Useable 1 + con times per day. +3 daily uses of MK I

        id: "mkii",
        name: "Magic Kaioken II",

        bonusHpPerLevel: 18,
        bonusQpPerLevel: 0,
        bonusCombatPb: 12,
        dodgeAcBonus: 8,
        bonusMeleeDamage: 18,
        bonusLiftingStr: 2.25,
        bonusSpeed: 280,
        bonusSpeedPercentage: 50,
        bonusGroundSpeed: 30,
        bonusKiDice: 9,
        bonusElementalDice: 7,  // TO DO: Resume here, boosts cone and radius aoe for elemental effects by 50%? +10% qp recharge rate? (***implement in the qp recharge button***)
        bonusWisdom: 14,
        bonusCharisma: 14,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 2,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 2,
        bonusStepDistance: 15,
        adjustedLevelIncrease: 12,

        duration: 100,
        qpCost: 50,
        
        bonusKiRegenPerAction: 5,
        bonusKiRegenPerRound: 10,    

        levelRequirement: 15,
        prerequisites: [],

        special: "The user gains the standard benefits of Magic Kaioken II.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "{name} uses an advanced version of the Magic Kaioken transformation technique (Magic Kaioken II) to jump up their energy level and improve energy circulation at the cost of life force. Their eyes begin to glow and their aura intensifies and becomes visible and bright."
    },
    {
        // This is a version of a Tier II transformation available to Namekians that requires level 17 as well as wisdom 15 and charisma 13. Super Namekian gives 12 additional ki blast and ki wave dice; it gives 9 additional elemental dice; it gives +320 ft flight speed (+40 ft ground speed) or +55% if higher; it gives +12 to combat proficiency bonus, +28 to melee damage, and +9 to dodge ac; it increases hp per level by 28; and it gives +12 to wisdom and +8 to charisma for determining ki blast and ki wave damage, qp capacity, wis to ac, and for calculating values associated with other psychic powers. Gives one extra action plus two extra reactions. It costs 70 qp and an action to initiate. In addition, this transformation increases the Namekian's size by a small amount, giving +4 to base strength and constitution and -2 to dexterity, while also granting an extra 2 qp per level (for a total +12 qp per level including the bonuses to wisdom and charisma). It boosts lifting strength by increasing base strength as well as power level. The increase to power level boosts lifting strength by 3.25x. Adjusted power level is +13 (+1300 power level). Usually a sparkly orange aura and glowing irises. Useable 1 + con times per day. Gohan went “Mystic” after receiving a similar power up (except a more permanent one) from Elder Kai.

        id: "supernamekian",
        name: "Super Namekian", // basically canon Orange Piccolo, not the Super Namekian that results from Piccolo and Kami fusing in DBZ

        bonusHpPerLevel: 28,
        bonusQpPerLevel: 0,
        bonusCombatPb: 12,
        dodgeAcBonus: 9,
        bonusMeleeDamage: 28,
        bonusLiftingStr: 3.25,
        bonusSpeed: 320,
        bonusSpeedPercentage: 55,
        bonusGroundSpeed: 40,
        bonusKiDice: 12,
        bonusElementalDice: 9,
        bonusWisdom: 12,
        bonusCharisma: 8,
        bonusStrength: 4,
        bonusDexterity: -2,
        bonusConstitution: 4,
        unarmedDiceProgressionBonus: 2,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 2,
        bonusStepDistance: 15,
        adjustedLevelIncrease: 13,

        duration: 100,
        qpCost: 70,

        levelRequirement: 17,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Namekian.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "{name} unleashes power hidden deep in their soul and transforms into a Super Namekian. They grow in size and muscularity, their eyes begin to glow brightly, and their aura becomes a brilliant, sparkly orange."
    },
    {
        // This is basically Super Saiyan 4 from Dragon Ball GT. It requires level 19 and the character to be a Saiyan with a tail who has mastered Super Saiyan I and II. It is a Tier II transformation fueled by the energy that accumulates in the tail that would normally be used for the Great Ape (Oozaru) transformation. It gives 14 additional ki blast and ki wave dice; +600 ft to flight speed (+50 ft ground speed) or +65% if that would be higher; +13 to combat proficiency bonus and and +35 to melee damage; +13 dodge ac; no charisma bonus. Boosts hp per level by 35 and qp per level by 10. This transformation has a physical component that boosts strength and constitution by 6 while reducing dexterity by 4 (to a minimum of 10 dexterity). Boosts lifting strength by increasing base strength and then by about 3.5x due to the increase in power level. It costs 75 qp and an action to initiate, and it gives one extra action plus two extra reactions. Lasts for the duration of the encounter. Adjusted level is +15 (+1500 power level). Usually a reddish purple aura and glowing irises. Useable 1 + con times per month. To use this with fusion, both characters must be Saiyans.

        id: "oss",     // Oozaru Super Saiyan; canon SSJ4
        name: "Oozaru Super Saiyan",

        bonusHpPerLevel: 35,
        bonusQpPerLevel: 10,
        bonusCombatPb: 13,
        dodgeAcBonus: 13,
        bonusMeleeDamage: 35,
        bonusLiftingStr: 3.5,
        bonusSpeed: 600,
        bonusSpeedPercentage: 65,
        bonusGroundSpeed: 50,
        bonusKiDice: 14,
        bonusElementalDice: 0,
        bonusWisdom: 0,
        bonusCharisma: 0,
        bonusStrength: 6,
        bonusDexterity: -4, // TO DO: Resume here, -4 but to a minimum of 10
        bonusConstitution: 6,
        unarmedDiceProgressionBonus: 2,
        bonusActionsPerRound: 1,
        bonusReactionsPerRound: 2,
        bonusStepDistance: 20,
        adjustedLevelIncrease: 15,

        duration: 100,
        qpCost: 75,

        levelRequirement: 19,
        prerequisites: [],

        special: "The user gains the standard benefits of Oozaru Super Saiyan.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "{name} transforms into an Oozaru Super Saiyan using the energy stored in their tail. They grow in size and muscularity and parts of their body grow fur; their aura becomes a radiant magenta."
    },
    {
        // This power doesn't require an upgrade slot if you are level 21 and already know Kaioken. Also, it doesn't damage your body unlike regular Kaioken. Gives 14 additional ki blast and ki wave dice; gives 10 additional elemental dice, and boosts cone and radius elemental aoe by 50% (also increases extended range increments, as with MK II); +700 ft flight speed (+55 ft ground speed) or +70% if that would be higher; +12 wisdom and charisma; +15 combat proficiency bonus; increases melee damage and hp per level by 40; +10 to dodge ac; costs 80 qp to initiate but lasts for the rest of the encounter (requires passing DC 35 proficiency + cha + wis checks every minute to maintain after that). Increases lifting strength by about 3.5x. It gives two extra actions and two extra reactions per turn. +16 adjusted level (+1600 power level). This form has a red-magenta aura and red iris color. God ki can be used to transform 1 + con times per week.
        
        id: "gkk",         // God Ki Kaioken; canon SSG
        name: "God Ki Kaioken",

        bonusHpPerLevel: 40,
        bonusQpPerLevel: 0,
        bonusCombatPb: 15,
        dodgeAcBonus: 10,
        bonusMeleeDamage: 40,
        bonusLiftingStr: 3.5,
        bonusSpeed: 700,
        bonusSpeedPercentage: 70,
        bonusGroundSpeed: 55,
        bonusKiDice: 14,
        bonusElementalDice: 10, // TO DO: Resume here, boosts cone and radius aoe by 50% (and extended range increments, like MK II)
        bonusWisdom: 12,
        bonusCharisma: 12,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 2,
        bonusReactionsPerRound: 2,
        adjustedLevelIncrease: 16,

        duration: 100,
        qpCost: 80,

        levelRequirement: 21,
        prerequisites: [],

        special: "The user gains the standard benefits of God Ki Kaioken.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "The heavens tremble and then go quiet as {name} transforms using God Ki Kaioken. Their eyes begin to glow and their aura becomes a brilliant red that seems to almost hum with a calm yet profound power."
    },
    {
        // Requires god ki, level 21, and Super Saiyan II. Gives 16 additional ki blast and ki wave dice; increase base flight speed by +800 ft (+55 ft ground speed) or +75% if that would be higher; gives +17 to combat proficiency bonus and +54 to melee damage; gives +12 to dodge ac; gives +10 wisdom and +20 charisma for determining ki blast and ki wave damage, qp capacity, and for magnitudes for other psychic powers; boosts hp per level by 55; costs 90 qp to initiate but lasts for the rest of the encounter (requires passing DC 20 cha + con checks every minute to maintain after that); gives two extra actions and three extra reactions per turn. Boosts lifting strength by about 4x. Adjusted level is +18 (+1800 power level). Metallic silver aura with lots of sparks and dramatic psychokinesis when transforming; usually violet irises. Achieving this form gives +2 weekly uses of god ki."
            // You get access to 'blur magic', a state of enhanced reality warping ability ('blurring the lines between real and unreal') that relies on god ki and and boosted psychic ability. Blur magic lets you heal 4d20 + cha hp or 3d20 + cha qp up to three times per encounter by passing a DC 30 charisma saving throw as a bonus action on your turn or as a reaction on an opponent's turn. It is up to the players and game master what other feats of reality warping might be possible, and they generally require more difficult charisma saving throws and higher qp costs based on the scale of reality warping.

        id: "ssg",         // Super Saiyan God; sort of similar to canon SSGSS, but silver aura
        name: "Super Saiyan God",

        bonusHpPerLevel: 55,
        bonusQpPerLevel: 0,
        bonusCombatPb: 17,
        dodgeAcBonus: 12,
        bonusMeleeDamage: 54,
        bonusLiftingStr: 4,
        bonusSpeed: 800,
        bonusSpeedPercentage: 75,
        bonusGroundSpeed: 55,
        bonusKiDice: 16,
        bonusElementalDice: 0,
        bonusWisdom: 10,
        bonusCharisma: 20,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 2,
        bonusReactionsPerRound: 3,
        adjustedLevelIncrease: 18,

        duration: 100,
        qpCost: 90,

        levelRequirement: 21,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Saiyan God.",   // TO DO: Resume here - what was "special" used for? "blur magic"?
        logOutput: "The earth shakes for miles and lightning flashes as {name} transforms into a Super Saiyan God. Sparks fly around them, their eyes begin to glow, and their aura becomes an unfathomably intense metallic silver."
    },
    {
        // Requires god ki, level 21, and MK II. Gives 15 additional ki blast and ki wave dice; gives 12 additional elemental dice, and boosts cone elemental aoe by 75% and radius elemental aoe by 100% (also increases extended range increments, as with MK II); +800 ft flight speed (+55 ft ground speed) or +75% if that would be higher; +18 wisdom and charisma; +16 combat proficiency bonus; increases melee damage by 44; +10 to dodge ac; increases hp per level by 45; costs 85 qp to initiate but lasts for the rest of the encounter (requires passing DC 40 proficiency + cha + wis checks every minute to maintain after that). It gives two extra actions and three extra reactions. Gain such mastery over super qi that you can manifest physical constructs, for instance a sword made of super qi that has the same damage as your unarmed strike but has double the critical threat range and grants advantage on attacks against an unarmed super or other foe. Requires a DC 45 proficiency + cha + wis check (using boosted attributes) and spending 50 qp; the sword lasts for 1d4 + cha rounds. As with Magic Kaioken, greatly increases lifting stamina and increases lifting strength by about 3.5x. Increases qp recharge rate by 10% if using a full round action or by 5% if using individual actions (using up to 3 actions). +18 adjusted level (+1800 power level). +2 uses of god ki per week. Brilliant blue aura and iris color.

        id: "gkmk",        // God Ki Magic Kaioken; looks like Suepr Saiyan Blue/SSGSS
        name: "God Ki Magic Kaioken",

        bonusHpPerLevel: 45,
        bonusQpPerLevel: 0,
        bonusCombatPb: 16,
        dodgeAcBonus: 10,
        bonusMeleeDamage: 44,
        bonusLiftingStr: 3.5,
        bonusSpeed: 800,
        bonusSpeedPercentage: 75,
        bonusGroundSpeed: 55,
        bonusKiDice: 15,
        bonusElementalDice: 12, // TO DO: Resume here, boosts cone elemental aoe by 75% and radius elemental aoe by 100% (also increases extended range increments, as with MK II)
        bonusWisdom: 18,
        bonusCharisma: 18,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 2,
        bonusReactionsPerRound: 3,
        adjustedLevelIncrease: 18,

        duration: 100,
        qpCost: 85,

        bonusKiRegenPerAction: 5,
        bonusKiRegenPerRound: 10,

        levelRequirement: 21,
        prerequisites: [],

        special: "The user gains the standard benefits of God Ki Magic Kaioken.",   // TO DO: Resume here - what was "special" used for? Also, ki constructs and qp recharge rate.
        logOutput: "Even the denizens of Otherworld can feel the power spike as {name} transforms using God Ki Magic Kaioken. {name}'s eyes begin to glow brightly and their aura becomes a brilliant, luminous blue. Their complex aura radiates incredibly potent power and magic."
    },
    {
        // Requires god ki as well as SSJ or MK and level 21 – the character does not actually have to be a Saiyan. Take Beast Form as the base, but you can't use Blur Magic. Instead, you get +2 charisma and a +5 bonus to any rolls involving magic or manifestation powers (doesn't increase PB but does increase damage with manifested weapons and the DC for offensive spells). Also, the damage bonus is +46, the bonus hp per level is 45, and the lifting strength multiplier is 3.5x. +18 AL (+1800 power level). +2 uses of god ki per week.

        id: "ssjrose",
        name: "Super Saiyan Rose",

        bonusHpPerLevel: 45,
        bonusQpPerLevel: 0,
        bonusCombatPb: 16,
        dodgeAcBonus: 11,
        bonusMeleeDamage: 46,
        bonusLiftingStr: 3.5,
        bonusSpeed: 700,
        bonusSpeedPercentage: 70,
        bonusGroundSpeed: 55,
        bonusKiDice: 16,
        bonusElementalDice: 10, // TO DO: Resume here, boosts cone and radius elemental aoe by 50% (also increases extended range increments, as with MK II)
        bonusWisdom: 12,
        bonusCharisma: 18,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 2,
        bonusReactionsPerRound: 2,
        adjustedLevelIncrease: 18,

        duration: 100,
        qpCost: 85,

        levelRequirement: 21,
        prerequisites: [],

        special: "The user gains the standard benefits of Super Saiyan Rose.",   // TO DO: Resume here - what was "special" used for? Also, +5 to any rolls involving magic or manifestation powers (doesn't increase PB but increases damage with manifested weapons and the DC for offensive spells)
        logOutput: "{name} tears energy from the fabric of the cosmos to transform using Super Saiyan Rose. Their eyes begin to glow and their aura shines a brilliant hue of rose that radiates frightening occult power."
    },
    {
        // Requires god ki, level 21, and SSJ. A combination of aspects of Super Saiyan God and of other Tier III forms only available to Saiyan hybrids. Take God Ki Kaioken as the base, but: it gives 16 extra ki blast and ki wave dice and 10 extra elemental dice, +50 bonus melee damage and hp per level, +16 to combat proficiency bonus, +11 to dodge ac, +16 charisma and +12 wisdom, boosts lifting strength by about 3.75x, and costs 85 qp to transform. Gives two extra actions and three extra reactions. You can use Saiyan Blur Magic as with Super Saiyan God or manifest physical constructs as with God Ki Magic Kaioken. Your character gets the ability to passively regenerate 8 qp per round. +18 AL (+1800 power level). +2 uses of god ki per week. Usually a silvery white aura and red irises.

        id: "beastform",
        name: "Beast Form",

        bonusHpPerLevel: 50,
        bonusQpPerLevel: 0,
        bonusCombatPb: 16,
        dodgeAcBonus: 11,
        bonusMeleeDamage: 50,
        bonusLiftingStr: 3.75,
        bonusSpeed: 700,
        bonusSpeedPercentage: 70,
        bonusGroundSpeed: 55,
        bonusKiDice: 16,
        bonusElementalDice: 10, // TO DO: Resume here, boosts cone and radius elemental aoe by 50% (also increases extended range increments, as with MK II)
        bonusWisdom: 12,
        bonusCharisma: 16,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 2,
        bonusReactionsPerRound: 2,
        adjustedLevelIncrease: 18,

        duration: 100,
        qpCost: 85,

        levelRequirement: 21,
        prerequisites: [],

        special: "The user gains the standard benefits of Beast Form.",   // TO DO: Resume here - what was "special" used for?
        logOutput: "{name} simultaneously unleashes power hidden deep inside their soul and pulls in energy from the cosmos to transform into Beast Form. Their eyes begin to glow and their aura becomes a bright silvery-white that radiates a preternatural, mysterious power."
    },
    {
        // Requires god ki and level 25. These are the strongest three forms that differ based on the character's cosmic alignment. Take God Ki Kaioken as the base, but: 18 additional ki blast and ki wave dice, 15 additional elemental dice, boost elemental cone aoe by 150% and radius aoe by 200%, +1200 ft flight speed (+70 ft ground speed) or +80% base flight speed if that would be higher, +20 wisdom and charisma, +18 combat proficiency bonus and +12 dodge ac, +60 melee damage and hp per level, 4.5x lifting strength, and 100 qp to initiate. +20 adjusted level (+2000 power level). Gives 3 extra actions and reactions. +1 uses of god ki per week, and each use of god form counts as 2 uses of god ki."
        
        // Good version (looks like Ultra Instinct) requires a pure heart, or being a born again Christian. All classes get an additional +4 wisdom and -2 charisma. Sages and Healers get a lay on hands power that can automatically remove any afflictions from anyone they use their healing dice on; this transformation also removes any afflictions or curses from its user. A warm bright white aura grants a +2 morale bonus to they and their allies' proficiency bonus. As long as this transformation is active, they passively regenerate 4 hp and 6 qp per round. Sages and Healers don't get true UI with this form, so they get -2 ac. For Z Fighters, this god form is the same as canon Ultra Instinct, and they technically don't have to be pure of heart as long as they can learn to dissolve ego. They get +2 combat proficiency bonus, +2 dodge ac, and they passively regenerate 8 qp per round."

        id: "godformultrainstinct",
        name: "Ultra Instinct",

        bonusHpPerLevel: 60,
        bonusQpPerLevel: 0, // TO DO: Resume here, passively regenerates 8 qp per round
        bonusCombatPb: 20,
        dodgeAcBonus: 14,
        bonusMeleeDamage: 60,
        bonusLiftingStr: 4.5,
        bonusSpeed: 1200,
        bonusSpeedPercentage: 80,
        bonusGroundSpeed: 70,
        bonusKiDice: 18,
        bonusElementalDice: 15, // TO DO: Resume here, boosts elemental cone aoe by 150% and radius aoe by 200%
        bonusWisdom: 24,
        bonusCharisma: 18,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 3,
        bonusReactionsPerRound: 3,
        adjustedLevelIncrease: 20,

        duration: 100,
        qpCost: 100,

        levelRequirement: 25,
        prerequisites: [],

        special: "The user gains the standard benefits of Ultra Instinct.",   // TO DO: Resume here - what was "special" used for? 
        logOutput: "The heavens light up and divine power descends as {name} transforms using Ultra Instinct. Their eyes begin to glow and their aura becomes a bright luminous white that radiates calm, controlled divine energy."
    },
    {
        // Requires god ki and level 25. These are the strongest three forms that differ based on the character's cosmic alignment. Take God Ki Kaioken as the base, but: 18 additional ki blast and ki wave dice, 15 additional elemental dice, boost elemental cone aoe by 150% and radius aoe by 200%, +1200 ft flight speed (+70 ft ground speed) or +80% base flight speed if that would be higher, +20 wisdom and charisma, +18 combat proficiency bonus and +12 dodge ac, +60 melee damage and hp per level, 4.5x lifting strength, and 100 qp to initiate. +20 adjusted level (+2000 power level). Gives 3 extra actions and reactions. +1 uses of god ki per week, and each use of god form counts as 2 uses of god ki."
        
        // Good version (looks like Ultra Instinct) requires a pure heart, or being a born again Christian. All classes get an additional +4 wisdom and -2 charisma. Sages and Healers get a lay on hands power that can automatically remove any afflictions from anyone they use their healing dice on; this transformation also removes any afflictions or curses from its user. A warm bright white aura grants a +2 morale bonus to they and their allies' proficiency bonus. As long as this transformation is active, they passively regenerate 4 hp and 6 qp per round. Sages and Healers don't get true UI with this form, so they get -2 ac. For Z Fighters, this god form is the same as canon Ultra Instinct, and they technically don't have to be pure of heart as long as they can learn to dissolve ego. They get +2 combat proficiency bonus, +2 dodge ac, and they passively regenerate 8 qp per round."

        id: "godformgoodsage",
        name: "Angelic God Form",

        bonusHpPerLevel: 60,
        bonusQpPerLevel: 0,
        bonusCombatPb: 18,
        dodgeAcBonus: 10,
        bonusMeleeDamage: 60,
        bonusLiftingStr: 4.5,
        bonusSpeed: 1200,
        bonusSpeedPercentage: 80,
        bonusGroundSpeed: 70,
        bonusKiDice: 18,
        bonusElementalDice: 15, // TO DO: Resume here, boost elemental cone aoe by 150% and radius aoe by 200%
        bonusWisdom: 24,
        bonusCharisma: 18,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 3,
        bonusReactionsPerRound: 3,
        adjustedLevelIncrease: 20,

        duration: 100,
        qpCost: 100,

        levelRequirement: 25,
        prerequisites: [],

        special: "The user gains the standard benefits of Angelic God Form.",   // TO DO: Resume here - what was "special" used for? Sages/Healers using this transformation passively regenerate 4 hp and 6 qp per round. Also lay on hands power and abiilty to remove afflictions from yourself when you transform. Also aura that gives +2 morale bonus to ally's PB.
        logOutput: "The heavens sing as {name} transforms into their Angelic God Form. Their aura becomes a soft glowing white, their eyes begin to glow, and they become the embodiment of inspiring, uplifting divine power."
    },
    {
        // Requires god ki and level 25. These are the strongest three forms that differ based on the character's cosmic alignment. Take God Ki Kaioken as the base, but: 18 additional ki blast and ki wave dice, 15 additional elemental dice, boost elemental cone aoe by 150% and radius aoe by 200%, +1200 ft flight speed (+70 ft ground speed) or +80% base flight speed if that would be higher, +20 wisdom and charisma, +18 combat proficiency bonus and +12 dodge ac, +60 melee damage and hp per level, 4.5x lifting strength, and 100 qp to initiate. +20 adjusted level (+2000 power level). Gives 3 extra actions and reactions. +1 uses of god ki per week, and each use of god form counts as 2 uses of god ki."

        // Neutral version (looks like Ultra Ego) requires mastery of destruction ki for Z Fighters (canon Ultra Ego); for Sages, it represents apotheosis through sheer willpower. Both classes get +4 to charisma and -2 ac. As a Sage, you gain god tier manifesting powers in this form and get +10 to any roll involving magic or manifestation powers (same as with Rosé). It also lets you passively regenerate 12 qp per round. Z Fighters ignore 75% of DR with melee attacks, they get 1 free ki dice, and they get the following power: For every 45 points worth of hp damage you take you can get +4 to melee damage, +1 bonus ki dice that has no qp cost, +2 charisma, and +1 adjusted level if you can make a DC 25 + (current charisma bonus from this ability) charisma saving throw. You can use your boosted charisma stat for this saving throw, and you can use your full PB (not your boosted combat PB). So if you have +8 to charisma from taking 180 damage and take another 45 points of damage, you would have to pass a DC 33 charisma check to get the bonus to +10. Wears off when the transformation ends."
        
        id: "godformultraego",
        name: "Ultra Ego",

        bonusHpPerLevel: 60,
        bonusQpPerLevel: 0,
        bonusCombatPb: 18,
        dodgeAcBonus: 10,
        bonusMeleeDamage: 60,
        bonusLiftingStr: 4.5,
        bonusSpeed: 1200,
        bonusSpeedPercentage: 80,
        bonusGroundSpeed: 70,
        bonusKiDice: 18,
        bonusElementalDice: 15, // TO DO: Resume here, boost elemental cone aoe by 150% and radius aoe by 200%
        bonusWisdom: 20,
        bonusCharisma: 24,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 3,
        bonusReactionsPerRound: 3,
        adjustedLevelIncrease: 20,

        duration: 100,
        qpCost: 100,

        levelRequirement: 25,
        prerequisites: [],

        special: "The user gains the standard benefits of Ultra Ego.",   // TO DO: Resume here - what was "special" used for? Z Fighters ignore 75% of DR with melee attacks, they get 1 free ki dice, and they get the following power: For every 45 points worth of hp damage you take you can get +4 to melee damage, +1 bonus ki dice that has no qp cost, +2 charisma, and +1 adjusted level if you can make a DC 25 + (current charisma bonus from this ability) charisma saving throw. You can use your boosted charisma stat for this saving throw, and you can use your full PB (not your boosted combat PB). So if you have +8 to charisma from taking 180 damage and take another 45 points of damage, you would have to pass a DC 33 charisma check to get the bonus to +10. Wears off when the transformation ends."
        logOutput: "The earth and heavens grow still with foreboding as {name} transforms using Ultra Ego. Their eyes begin to glow and their aura becomes a deep purple; their power is overwhelming and terrifying."
    },
    {
        // Requires god ki and level 25. These are the strongest three forms that differ based on the character's cosmic alignment. Take God Ki Kaioken as the base, but: 18 additional ki blast and ki wave dice, 15 additional elemental dice, boost elemental cone aoe by 150% and radius aoe by 200%, +1200 ft flight speed (+70 ft ground speed) or +80% base flight speed if that would be higher, +20 wisdom and charisma, +18 combat proficiency bonus and +12 dodge ac, +60 melee damage and hp per level, 4.5x lifting strength, and 100 qp to initiate. +20 adjusted level (+2000 power level). Gives 3 extra actions and reactions. +1 uses of god ki per week, and each use of god form counts as 2 uses of god ki."

        // Neutral version (looks like Ultra Ego) requires mastery of destruction ki for Z Fighters (canon Ultra Ego); for Sages, it represents apotheosis through sheer willpower. Both classes get +4 to charisma and -2 ac. As a Sage, you gain god tier manifesting powers in this form and get +10 to any roll involving magic or manifestation powers (same as with Rosé). It also lets you passively regenerate 12 qp per round. Z Fighters ignore 75% of DR with melee attacks, they get 1 free ki dice, and they get the following power: For every 45 points worth of hp damage you take you can get +4 to melee damage, +1 bonus ki dice that has no qp cost, +2 charisma, and +1 adjusted level if you can make a DC 25 + (current charisma bonus from this ability) charisma saving throw. You can use your boosted charisma stat for this saving throw, and you can use your full PB (not your boosted combat PB). So if you have +8 to charisma from taking 180 damage and take another 45 points of damage, you would have to pass a DC 33 charisma check to get the bonus to +10. Wears off when the transformation ends."

        id: "godformneutralsage",
        name: "God Form Apotheosis",

        bonusHpPerLevel: 60,
        bonusQpPerLevel: 0,
        bonusCombatPb: 18,
        dodgeAcBonus: 10,
        bonusMeleeDamage: 60,
        bonusLiftingStr: 4.5,
        bonusSpeed: 1200,
        bonusSpeedPercentage: 80,
        bonusGroundSpeed: 70,
        bonusKiDice: 18,
        bonusElementalDice: 15, // TO DO: Resume here, boost elemental cone aoe by 150% and radius aoe by 200%
        bonusWisdom: 20,
        bonusCharisma: 24,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 3,
        bonusReactionsPerRound: 3,
        adjustedLevelIncrease: 20,

        duration: 100,
        qpCost: 100,

        levelRequirement: 25,
        prerequisites: [],

        special: "The user gains the standard benefits of God Form Apotheosis.",   // TO DO: Resume here - what was "special" used for? As a Sage, you gain god tier manifesting powers in this form and get +10 to any roll involving magic or manifestation powers (same as with Rosé). It also lets you passively regenerate 12 qp per round.
        logOutput: "The heavens and earth quake as {name} uses their power and Will to ascend to God Form Apotheosis. Their eyes begin to glow and their aura becomes a bright complex purple that radiates divine authority accompanied by overwhelming power."
    },
    {
        // Requires god ki and level 25. These are the strongest three forms that differ based on the character's cosmic alignment. Take God Ki Kaioken as the base, but: 18 additional ki blast and ki wave dice, 15 additional elemental dice, boost elemental cone aoe by 150% and radius aoe by 200%, +1200 ft flight speed (+70 ft ground speed) or +80% base flight speed if that would be higher, +20 wisdom and charisma, +18 combat proficiency bonus and +12 dodge ac, +60 melee damage and hp per level, 4.5x lifting strength, and 100 qp to initiate. +20 adjusted level (+2000 power level). Gives 3 extra actions and reactions. +1 uses of god ki per week, and each use of god form counts as 2 uses of god ki."

        // Evil version just requires you to have a black soul, and once you achieve it you are considered a 'demon' rather than a mortal. Permanently get +4 charisma and -2 wisdom, which replace the bonuses from Divine Transformation. Lets you absorb life force from fallen foes to heal yourself (+8 hp per level of slain foe) or gain temporary hp (your total hp can be up to twice your hp capacity). Your attacks (unarmed, weapons made of ki, ki blasts, or spells) do bonus 2d8 un-blockable necrotic damage. Gives you a shadowy aura that demoralizes opponents. They must make a DC 15 + cha wisdom saving throw or take -4 to proficiency bonus and ac for 1d4 + cha rounds (only once per encounter).

        id: "godformevilwarrior",
        name: "Demon Form",

        bonusHpPerLevel: 60,
        bonusQpPerLevel: 0,
        bonusCombatPb: 18,
        dodgeAcBonus: 12,
        bonusMeleeDamage: 60,
        bonusLiftingStr: 4.5,
        bonusSpeed: 1200,
        bonusSpeedPercentage: 80,
        bonusGroundSpeed: 70,
        bonusKiDice: 18,
        bonusElementalDice: 15, // TO DO: Resume here, boost elemental cone aoe by 150% and radius aoe by 200%
        bonusWisdom: 20,
        bonusCharisma: 20,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 3,
        bonusReactionsPerRound: 3,
        adjustedLevelIncrease: 20,

        duration: 100,
        qpCost: 100,

        levelRequirement: 25,
        prerequisites: [],

        special: "The user gains the standard benefits of Demon Form.",   // TO DO: Resume here - what was "special" used for? Evil version just requires you to have a black soul, and once you achieve it you are considered a 'demon' rather than a mortal. Permanently get +4 charisma and -2 wisdom, which replace the bonuses from Divine Transformation. Lets you absorb life force from fallen foes to heal yourself (+8 hp per level of slain foe) or gain temporary hp (your total hp can be up to twice your hp capacity). Your attacks (unarmed, weapons made of ki, ki blasts, or spells) do bonus 2d8 un-blockable necrotic damage. Gives you a shadowy aura that demoralizes opponents. They must make a DC 15 + cha wisdom saving throw or take -4 to proficiency bonus and ac for 1d4 + cha rounds (only once per encounter).
        logOutput: "Echoes of anger and hate fill the air for miles as {name} uses Demon Form. They exude an inky black aura that radiates corruption and evil."
    },
    {
        // Requires god ki and level 25. These are the strongest three forms that differ based on the character's cosmic alignment. Take God Ki Kaioken as the base, but: 18 additional ki blast and ki wave dice, 15 additional elemental dice, boost elemental cone aoe by 150% and radius aoe by 200%, +1200 ft flight speed (+70 ft ground speed) or +80% base flight speed if that would be higher, +20 wisdom and charisma, +18 combat proficiency bonus and +12 dodge ac, +60 melee damage and hp per level, 4.5x lifting strength, and 100 qp to initiate. +20 adjusted level (+2000 power level). Gives 3 extra actions and reactions. +1 uses of god ki per week, and each use of god form counts as 2 uses of god ki."

        // Evil version just requires you to have a black soul, and once you achieve it you are considered a 'demon' rather than a mortal. Permanently get +4 charisma and -2 wisdom, which replace the bonuses from Divine Transformation. Lets you absorb life force from fallen foes to heal yourself (+8 hp per level of slain foe) or gain temporary hp (your total hp can be up to twice your hp capacity). Your attacks (unarmed, weapons made of ki, ki blasts, or spells) do bonus 2d8 un-blockable necrotic damage. Gives you a shadowy aura that demoralizes opponents. They must make a DC 15 + cha wisdom saving throw or take -4 to proficiency bonus and ac for 1d4 + cha rounds (only once per encounter).
            // Sages can get the Shadow Vampire upgrade separately

        id: "godformevilsage",
        name: "Shadow Form",

        bonusHpPerLevel: 60,
        bonusQpPerLevel: 0,
        bonusCombatPb: 18,
        dodgeAcBonus: 12,
        bonusMeleeDamage: 60,
        bonusLiftingStr: 4.5,
        bonusSpeed: 1200,
        bonusSpeedPercentage: 80,
        bonusGroundSpeed: 70,
        bonusKiDice: 18,
        bonusElementalDice: 15, // TO DO: Resume here, boost elemental cone aoe by 150% and radius aoe by 200%
        bonusWisdom: 20,
        bonusCharisma: 20,
        bonusStrength: 0,
        bonusDexterity: 0,
        bonusConstitution: 0,
        unarmedDiceProgressionBonus: 3,
        bonusActionsPerRound: 3,
        bonusReactionsPerRound: 3,
        adjustedLevelIncrease: 20,

        duration: 100,
        qpCost: 100,

        levelRequirement: 25,
        prerequisites: [],

        special: "The user gains the standard benefits of Shadow Form.",   // TO DO: Resume here - what was "special" used for? Evil version just requires you to have a black soul, and once you achieve it you are considered a 'demon' rather than a mortal. Permanently get +4 charisma and -2 wisdom, which replace the bonuses from Divine Transformation. Lets you absorb life force from fallen foes to heal yourself (+8 hp per level of slain foe) or gain temporary hp (your total hp can be up to twice your hp capacity). Your attacks (unarmed, weapons made of ki, ki blasts, or spells) do bonus 2d8 un-blockable necrotic damage. Gives you a shadowy aura that demoralizes opponents. They must make a DC 15 + cha wisdom saving throw or take -4 to proficiency bonus and ac for 1d4 + cha rounds (only once per encounter).
        logOutput: "The entire world grows a little bit colder as {name} uses Shadow Form. Their aura becomes shadowy and radiates a sinister, evil power."
    }
];


// #endregion

// #region Magic and Other Techniques

window.magicAndOtherTechniques = [    
    {
        id: "airmagicprof",
        name: "Air Magic Proficiency",
        category: "Magic",
        description: "Power over wind and lightning. Specific uses include but are not limited to:"
        +
        "\n  -Lightning bolt/shock attack: A line attack costs 4 qp per dice. A cone attack targeting multiple foes costs 6 qp per dice. Shock damage can stun non-supers for 1d4+1 rounds if they don't have high tech armor, requiring a constitution saving throw of DC 10 + (number of damage dice) + wis. Supers without air element proficiency are vulnerable to electricity damage, but they can dodge lightning or shock attacks and their additional hit points from dense body still reduce the damage. Shock does double damage to mechs or super androids that lack a built in defense against it, and it can be used to disable machines with sensitive electronics including most unshielded robots." 
        +
        "\n  -Resist Lightning Damage: Proficiency with air element techniques lets a super absorb the damage from lightning or shock attacks using super qi at a rate of 1 qp per 2 points of damage."
        +
        "\n  -Control Over Wind: High level supers can use air magic to create strong winds in order to damage structures (each dice does 1d12 structural damage) or to control the wind and air directly in order to do anything else provided they have a high enough power level. In combat, this can be used to knock targets over, including non-supers, vehicles, or mechs. This is generally a cone aoe or a radius aoe with the super qi user in the middle. As a line attack used against one opponent or a cone against multiple, the strength or dexterity saving thow to avoid being knocked over is DC 12 + (number of dice used) + wis. A line attack costs 2 qp per dice while a cone attack costs 4 qp per dice."
        +
        "\n  -Whirlwind: For instance, use an action to trap an opponent in a whirlwind so they are unable to attack or take most actions or reactions. Requires a DC 15 concentration check each round to maintain (an action), and you are limited to regular movement (no boost or dash) and energy attacks or elemental effects while concentrating. This is mainly only useable against non-supers. The dexterity saving throw to avoid being trapped is DC 12 + (number of dice used) + wis. You can split the dice to use this on up to 1 + wis foes.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "firemagicprof",
        name: "Fire Magic Proficiency",
        category: "Magic",
        description: "Proficiency with fire magic is not required to use super qi to absorb damage from fire based attacks. However, it can reduce the qp cost to absorb heat from fire attacks (but not ki blasts), since you can directly control fire. In general, it can be used to feed, shape or move, or to dissipate flames. Combustible matter is still required to create and sustain flames – you could think of this as like a material component for some of these effects."
        +
        "\n  -Control Flames: Control over flames (ignite, feed, starve, or put out). Use the elemental damage dice from the table on pages 24-25 of the manual to figure out the range and how much damage you can do. An example of a line attack would be gout of fire that damages a single opponent, while a cone aoe attack would be something like burning hands. A radius aoe would be something like radiating your super qi as heat to melt ice, or trying to put out a fire."
        +
        "\n  -Flame Resistance: You can negate fire damage or generally divert a fire based attack when it gets close to you by spending 1 qp per 5 points of damage (or 1 qp per dice if that is easier). This does not work against ki blasts. If the attack you are defending against is an elemental magic attack, you must use a reaction and win an opposed proficiency bonus + wis + cha roll. If you lose, you can still use your force field to absorb damage, but it will cost the normal amount of 1 qp per 1 point of damage.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "fireplusairmagic",
        name: "Fire and Air Magic",
        category: "Magic",
        description: "Examples include cooking food, creating plasma, making a compressed ball of air that can explode like a fireball, or manipulating light."
        +
        "\n  -Plasma: An example of using both these elements is creating plasma. Creating plasma does not require combustible matter, just air and both of these element proficiencies. Plasma can be shaped or compressed into an orb, or shaped into streams or anything else provided the plasma is in one contiguous piece. Super heated air compressed into a ball can still be an effective weapon even if it isn't heated to the point of becoming plasma (but it deals 1d6 per dice rather than 1d12). Gathering and heating the air to create plasma requires a full round action or two consecutive actions plus 3 qp per dice. Releasing the attack requires only an action and 1 qp per dice."
        +
        "\n  -Air Blast: You compress a ball of air and ki, and once it reaches its target you release it so the ball of air explodes. Compressing the air and launching the blast requires a full round action or two consecutive actions, and costs 3 qp per 2 dice. This works like detonating an orb ki blast, except it only does direct damage to structures and otherwise it just inflicts knockback. As with an orb ki blast, you can overcharge it, which involves compressing more air and adding more energy. This attack inflicts 10 ft of knockback per 5 ft it pushes those caught in its aoe radius. The knockback is instead 15 ft per 5 ft and the damage to structures is doubled for Sages and Healers."
        +
        "\n  -Light Manipulation: You can create an orb of qi that emits light like a ki blast but cannot be used as an attack. You can reduce damage from laser weapons by 1 qp per 2 points of damage by enhancing your force field. At high levels, you can also bend laser beams – it costs 4 qp per dice of damage and a reaction to bend a laser within your radial aoe so it misses you and/or hits someone or something else."
    },
    {
        id: "watermagicprof",
        name: "Water Magic Proficiency",
        category: "Magic",
        description: "Water element techniques can be used to manipulate water or to turn it into ice. High level supers can create destructive waves to disrupt ships or they can calm the seas within an area of effect. Water element proficiency can also be used to swim faster."
        +
        "\n  -Control Flow: You can shape water, make it flow differently, and even move it through the air (control a gallon of water per 1 qp per dice). This cannot usually deal damage directly unless you heat the water (which also requires Fire proficiency) or freeze it. Normally supers can swim at up to half their movement speed (or 20 ft, whichever is higher), but with water element magic they can swim at up to 1/2th their flight speed."
        +
        "\n  -Freeze Water: You can freeze water, for instance to create an ice spike that uses d4s for damage. Trying to freeze water around a target requires at least 4 dice for a medium target or 8 dice for a large one. This requires a ranged touch attack using enough water, and then the target gets a DC 12 + (number of dice used) strength saving throw as a reaction and then at the start of each round to break free. The target takes 2d6 + wis cold damage each round until they freeze or suffocate after 2 * (10 + con) rounds."
        +
        "\n  -Still/Agitate Waves: You can calm seas in a radius aoe around you, or try to agitate the ocean to generate waves capable of disrupting small ships. The number of elemental dice determines how large of a wave you can make (for instance to capsize a ship), or how large of a wave(s) you can cancel out if you are trying to calm the seas.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "waterplusairmagic",
        name: "Water and Air Magic",
        category: "Magic",
        description: "You can condense air vapor into water, slowly evaporate water, or create freezing wind capable of slowing or blinding opponents."
        +
        "\n  -Freezing Wind: You can use a line attack to target a single opponent or cone to target multiple and attempt to slow them down or blind them if they don't have a helmet (DC 10 + number of dice used + wis constitution saving throw; supers add half their adjusted level). If they fail their saving throw they are blinded, take -6 to dexterity, and have their movement speed halved for 1d4 + wis rounds. Supers can spend an action or reaction and 15 qp to negate the penalties to movement speed and dexterity."
    },
    {
        id: "waterplusfiremagic",
        name: "Water and Fire Magic",
        category: "Magic",
        description: "Two common uses of this are to rapidly turn water into steam or to boil water for tea."
    },
    {
        id: "earthmagicprof",
        name: "Earth Magic Proficiency",
        category: "Magic",
        description: "Supers might learn how to harden the earth under their feet if they are maneuvering on soft or muddy ground – this is a simple form of Earth magic that does not require proficiency. With earth element proficiency, you can also soften or shape earth in order to sabotage structures or disable vehicles or mechs. Very high level supers can use it to create minor localized earthquakes. Most useful to Z Fighters, you can use it to increase your rate of qp regeneration while you are in contact with the earth (but not an elevated floor in a building). Earth element techniques include other useful abilities like being able to neutralize acid, or giving onself resistance to acid (absorb the damage with qp). As with all super qi techniques, earth element techniques cannot typically be used inside another living being. Outside combat, earth magic is commonly used to encourage plant growth."
        +
        "\n  -Fracture Rock or Bend Metal: Easier to fracture rocks with or without striking them. Can bend metal with qp (use d12s for damage dice), for instance to disable a mech without the proper shielding – but you must be able to touch the metal. 3 qp per dice."
        +
        "  -Neutralize Acid: You can neutralize elemental (magical) acid or mundane acid with your super qi. For instance, you can reduce acid damage by 1 qp per 2 points of damage."
        +
        "\n  -Pothole, Quake, and Sabotage: You can use a line attack to touch the earth and create a pothole within the range limit capable of disabling a vehicle or mech. The pilot must make a pilot (vehicle) or pilot (mech) check with a DC of 12 + (number of dice used) in order to not get stuck or trip. You can cause the earth around you to shake in a radius, which can have multiple effects including forcing mech pilots to make a pilot (mech) check of DC 10 + (number of dice used) + wis or have their mechs fall and take damage from the fall. You can also use this to damage structures (d12 per dice), mainly using the radius aoe though a line attack could be used against a specific vulnerable point."
        +
        "\n  -Cultivate Plants: Besides making your garden produce a much larger yield, this can be used to cultivate magical plants for alchemy – including some version of sensu beans if you want those in your game."
        +
        "\n  -Sinkhole: Typically this is a line attack and requires a full round action. Works like 'pothole' but can completely bury a target and not merely trip it. 4 qp per dice for a medium sized target or 6 qp for a large one, and each dice represents 3 ft of depth."
        +
        "\n  -Buried in Sand: They can try to resist with a dexterity saving throw of DC 10 + (number of dice used) + wis or else become buried in sand and possibly unable to dig their way out without help. This is only useable in desert areas or very sandy beaches where the sand isn't all super wet. Cone aoe or radial aoe and 4 or 7 qp per dice, respectively.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "earthplusairmagic",
        name: "Earth and Air Magic",
        category: "Magic",
        description: "You can use this to create a dust cloud equal to your radius aoe that obscures vision (-1 ac and attack per dice for ground units). Other uses include using sand as a weapon to blind opponents – they must make a DC 12 + (number of dice used) dexterity saving throw or be blinded for 1d4 rounds (line or cone aoe). If you also have fire magic you can use sand as a weapon dealing d4 dice in a cone or line while forcing those without a helmet to make a DC 12 + (number of dice) dexterity saving throw or be blinded for at least 2d4 rounds (supers can negate the damage with super qi, but if they fail their saving throw they might still be blinded for 1d4 rounds). Using at least 6 dice, you could spend a full round action to create a sandstorm that disrupts your foes' attacks and obscures vision."
    },
    {
        id: "earthplusfiremagic",
        name: "Earth and Fire Magic",
        category: "Magic",
        description: "You are better at heating rocks and metals and other forms of earth – you can do this very efficiently with super qi and without needing to use burning qi. Gain powers like heat metal from D&D (possibly ruining tech or equipment) or the ability to shape iron without a forge. Control lava flows with your super qi or force lava to harden; may be able to sense volcanic activity. Lava does the same amount of damage as plasma, and having both these proficiencies lets you harmlessly harden it at a cost of 1 qp per 5 points of damage."
    },
    {
        id: "earthpluswatermagic",
        name: "Earth and Water Magic",
        category: "Magic",
        description: "Proficiency with both earth and water can enable a super to use their super qi to turn water into acid, provided they have both water and some earth (organic matter or dirt) to work with. It can also be used to make poison if you take the Poison Kinesis technique, or to turn earth into mud."
        +
        "\n  -Acid Splash: Converting the water into elemental (magical) acid requires touching it, and at least a cup or so of it is needed per elemental dice. This glowing liquid can then be used as an elemental attack, but it is not particularly effective in combat (each dice uses only a d4 for damage but costs 5 qp) unless it is used to blind an opponent. The victim must roll a DC 10 + (proficiency bonus + number of dice used) dexterity saving throw or neutralize the acid with qp to avoid the blinding effect, which can only be removed with healing or a cure poison effect. Earth plus Water magic can also be used to make poison, but that is a specialized high level technique that must be learned separately."
        +
        "\n  -Earth to Mud: This is usually a radius aoe effect. Provided you have a source of water (even water vapor), you can rapidly turn earth into mud. This requires an action and touching the ground if the earth is already wet, or a full round action or two consecutive actions if it is not. This can be used to make maneuvering difficult, penalizing ground movement by 50% (to a minimum of 5 ft of movement per round) and giving ground units -4 to ac. Units trying to maneuver also must make a DC 5 + (number of dice used) dexterity saving throw each round they move or trip, requiring an action to get up again (supers with flight can 'catch themselves', but then they switch to their flight speed and can't draw extra power from the Earth)."
    },
    {
        id: "powers_telekinesis",
        name: "Telekinesis",
        category: "Psychic Powers",
        description: "Controlled Telekinesis: Max power with things that are within reach of your hands (up to 5 ft away, adjacent squres); drops by half every 10 ft after that. Power available for telekinesis is based on level, and I tried to suggest reasonable limits in the table on pages 24-25 of the manual. Requires a DC 15 concentration check (an action) to use. You can't use it directly on supers or powered robots due to their energy fields, and you definitely can't use it inside anyone's body. The table shows the maximum power for TK you can use per level and how much it costs to use this much power. Each action lets you move something up to a few yards, using up to 3 actions this way, and you have to consider that the power is halved every 10 ft away from adjacent squares. Sages and Healers are slightly better at controlled telekinesis, as is described in the next part of this chapter. Telekinesis gets a bonus based on your wisdom modifier (wis) and charisma modifier (cha). You can slowly lift an object that is twice as heavy as given in the table, but at twice the qp per round and +3 to the DC. Maximum 'dice' is half your adjusted level rounded down, and qp cost per dice depends on the ability."
        +
        "  - Emotional Telekinesis: Requires roleplaying your reason to be emotional and must make a DC 18 charisma saving throw to use (after the first check, it only requires a DC 12 charisma check to maintain for each uninterrupted round spent focusing). It is the same as controlled telekinesis but counts as 1d4+1 levels higher, and it is useable 1 + cha times per encounter (if you fail a roll, it still counts as a use). You can use emotional TK with any telekinesis technique but the freeze technique, and you still can't use it inside someone's body. You can't use emotional TK with Tier II or Tier III transformations."
        +
        "  - Tactile Telekinesis: You can lift heavy bulky things without them bending, breaking, or deforming. Assume this might work for things that you are strong enough to lift as long as it's not much bulkier than a large vehicle. You can calculate lifting ability based on the d20 SRD table for carrying capacity, and/or you could just calculate it based on the base strength and the dense body multipliers given under Main Abilities (pages 14-15)",
        levelRequirement: 1,
        prerequisites: []
    },
    {
        id: "powers_tkprojectile",
        name: "TK Projectile",
        category: "Psychic Powers",
        description: "Can launch rocks, shuriken, or anything else like that as a projectile. You must launch the projectile from close to your body to get maximum damage. For every 10 ft past the range given in the table on pages 24-25 of the manual, reduce the damage dice by 1. The cost is 1.5 qp per dice, and you can split the dice among multiple foes if you have enough projectiles. 1.5x damage for Sages,Healers, and Frieza race members.",
        levelRequirement: 1,
        prerequisites: []
    },
    {
        id: "powers_tklauncheavy",
        name: "Launch Heavy Object",
        category: "Psychic Powers",
        description: "In the table on pages 24-25 of the manual, find the maximum value you can rapidly lift and calculate it. Multiply the resulting number of pounds by 10 and the qp cost by 5. You can launch an object approximately that heavy for up to the same distance as your range for TK Projectile (+50% range for Sages, Healers, and Frieza race members) using a full round action and a DC 18 concentration check. The heavy object can do crushing damage (3d6 per 100 lbs). The object can be avoided with a DC 15 dexterity saving throw. Supers can ignore half as many lbs worth of damage as they can lift (pgs 14-15).",
        levelRequirement: 1,
        prerequisites: []
    },
    {
        id: "powers_freeze",
        name: "Freeze",
        category: "Psychic Powers",
        description: "You can use a form of controlled telekinesis to paralyze an opponent. Using this requires an action and winning an opposed roll, and costs 2 qp per dice used per round. Roll concentration + (number of dice used) + TK modifiers (Saiyans get -4, Frieza race members get +4) vs the opponent's strength saving throw. Using this in melee range triggers an opportunity attack, and for every 10 ft away from adjacent sqares you take -6 (Sages and Frieza Race members have more range). If you win, they are held paralyzed in an orb made of ki particles. You can use an action on your turn to keep repeating the opposed roll in order to keep your opponent frozen – once they win, they can escape the paralyzed condition. You can move or do other actions that don't require concentration while this is active, but you take a -4 to your concentration check when doing so.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "powers_tkpush",
        name: "TK Push",
        category: "Psychic Powers",
        description: "Does not require a high power level (generally at least level 3, again depends on individual talent), and it is hard to use against most supers due to auras and other powers – their adjusted level must be half yours or lower to use this against them. TK Push can send your opponent flying and knock them prone if they fail a DC 10 + (number of dice used) + cha dexterity or strength saving throw. Non-supers must make a DC 12 constitution saving throw if knocked prone to avoid being stunned for 1 round. The maximum knockback is 10 ft per dice (15 ft per dice for Sages, Healers, and Frieza race members), and targets may take knockback damage and risk being stunned (see page 12). This is different than ki wave because it doesn't create a pressure wave that deals damage on its own (it is more like burst), but it can use the same cone aoe as ki wave. Costs 1 qp per dice against a single foe or 3 qp for a cone aoe",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "stepandteleport",
        name: "Step and Teleport",
        category: "Psychic Powers",
        description: "Step is a form of accelerated movement while phased into a super low inertia state that appears to be nearly instantaneous (but it is not at the speed of light so it is still much slower than teleporting) and is usually short range. It enables you to avoid attacks, set up counterattacks, or gain advantage. Using step to move behind someone gives you advantage on your melee attack (but you must win an opposed proficiency + wis roll) and can be used as a bonus action as part of an attack but only once per round against a specific opponent. Teleportation (long range transmission) has up to triple the range and lets you bypass physical obstacles in your way but requires learning the technique. It takes longer to concentrate and pull off the technique but the teleporting part occurs at the speed of light. Energy fields or magic can be used to block areas from being teleported into, and while you can lock onto someone's energy to teleport to them (if they are within range) you can't teleport too close usually because of their aura. Also, magic can be used to set up long range portals that may not have these imitations.",
        levelRequirement: 5,
        prerequisites: []
    },
    {
        id: "powers_tkchoke",
        name: "TK Choke",
        category: "Psychic Powers",
        description: "Requires an adjusted level of 5 or higher. Not useable against most supers due to their auras. 2 qp and 1d4 damage per dice, max dice is halved and qp cost doubled at the same rate as for TK (Sages, Healers, and Frieza race members have more range).",
        levelRequirement: 5,
        prerequisites: []
    },

    {
        id: "afterimage",
        name: "Afterimage",
        category: "Techniques",
        description: "Requires dexterity 13. You can use a reaction in response to an attack to spend 5 qp to create a temporary afterimage double of yourself before jumping upward or dodging to the side or backward.Roll a dexterity saving throw(supers add wis + dodge ac bonus) vs the opponent's perception skill + dex + dodge ac bonus. If you win, your opponent must attack the afterimage.This provokes an opportunity attack from you.The opportunity attack has advantage and could be melee or ranged.If your opponent wins, their attack automatically hits the real you.When you jump or dodge, you must move at least 5 ft but can move up to 30 ft.The range limit for melee opportunity attacks still applies(see pg 17).",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "burst",
        name: "Burst",
        category: "Techniques",
        description: "Requires charisma 15. You can release a telekinetic burst of energy that targets all adjacent units. This is similar to ki wave, except the knockback and stun effect apply to all adjacent units and it doesn't directly do damage. Make an opposed 2 * (number of dice used) + cha check against their adjusted level (default 0 for non-supers) + str. They get knocked back 10 ft for every point they lose, and take damage if knocked into solid objects (see Knockback from attacks on page 12). You take a -2 to your check for every additional 5 ft of distance between you and the target. The range is 5 ft + (5 ft * cha) away, up to a maximum of 30 ft. You can use bonus ki dice from transformations, but not bonus cha. Characters are stunned for 2d4 rounds unless they make a DC 10 + number of dice used + cha constitution saving throw. Supers can add half their adjusted level to the saving throw, and they only risk being stunned for 1 round. Costs 3 qp per dice. You can use this as a reaction to block an equivalent amount of damage dice from a super ki blast volley." 
        +
        "\n  - If you have this power, you can use a denser version of force field bubble that protects against physical attacks and physical projectiles as well as energy attacks. You can absorb damage from physical projectiles or opponents attacking you or trying to enter your square (pushing or flying against the barrier uses unarmed damage) at a rate of 1 qp per 3 points of damage. It also works against energy attacks at the normal rate, but you can't do anything else but make your DC 15 concentration check each round while maintaining the bubble. The force bubble breaks if you fail your concentration check or run out of qp. You can spend 12 qp to create the bubble as a reaction or on your turn, and you can 'burst' the bubble by using the burst power as a bonus action on one of your turns. If you use a reaction to create it, you can't cancel it or burst it until your next turn.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "solarflare",
        name: "Solar Flare",
        category: "Techniques",
        description: "Requires wisdom 13 and a level that grants at least two ki blast dice. Blind one or more opponents, costing 2 qp per dice (up to maximum ki blast dice). Has a cone area of effect that can blind opponents caught within 10 ft + 5 ft per dice used. Roll insight against deception to use (+6 to deception if the opponent has never seen this technique before). If the foe loses the opposed roll, they are blinded for 1d4 + wis rounds (-6 ac and proficiency bonus, can't see; use base form wis). If a target has psychic perception, this only applies a penalty of -3 to proficiency bonus and ac for 1d4 + wis rounds. If you have used this against your foe before, they gain a +6 bonus to their insight check. Only useable 1 + wis times per day (again, use base form wis).",
        levelRequirement: 3,
        prerequisites: []
    }, 
    {
        id: "diskkiblast",
        name: "Disk Ki Blast",
        category: "Techniques",
        description: "Requires wisdom 15 and a level that grants at least one ki blast dice. Takes a full round action or two consecutive actions to shape and launch. Requires passing a DC 12 concentration check to shape the blast, and if you take damage while shaping it you must make a DC 15 concentration check or you lose your turn and any qp spent (DC 18 if the damage is more than 1/3rd your max hp, DC 20 if it is more than half). You are vulnerable while shaping the blast, taking -6 to defense and triggering an opportunity attack from foes who are aware of you, and you cannot attack or do anything that requires concentration. Does slashing damage with d8s and a 19-20 x3 critical chance. On a natural 20 for the critical confirmation roll, if the attack does more than 1/4th the target's maximum hp in damage they lose a limb (roll d6, left arm, right arm, left leg, right leg, head, tail).",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "superkiblastvolley",
        name: "Super Ki Blast Volley",
        category: "Techniques",
        description: "Requires charisma 13 and constitution 13. You can spend a full round action or two consecutive actions to rapid fire ki blasts at a single opponent or multiple in a cone shape (each individual ki blast targets opponents chosen from this aoe). Each ki blast individually gets cha + wis to damage but takes penalty to hit of (-1) * (half the number of ki blasts in the volley rounded down), maximum 12 ki blasts. You can throw a volley of 1d6 + cha + wis blasts, a volley of 2d6 + cha + wis blasts, or a volley of 3d6 + cha + wis blasts, but the total dice cannot exceed your ki blast dice allotment. For instance, if you have 12 ki blast dice you can throw a volley of 6 ki blasts that each deal 2d6 + cha + wis damage but take -3 to hit. If you have dice left over, they are not used and you spend fewer qp.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "poisonkinesis",
        name: "Poison Kinesis",
        category: "Techniques",
        description: "Requires intelligence 15 and wisdom 13 as well as both Earth and Water magic. Spend an action and use a DC 15 concentration check to turn water (at least an ounce or two) plus a small amount of organic material or dirt into elemental poison. Poison does necrotic damage (use the elemental attack chart; costs 5 qp per dice and uses a d6) and can damage a single physical attribute by 2 per round if the character fails a DC 15 + (number of dice used) + int constitution saving throw (roll at the start of each turn, supers add half their adjusted level). The attribute affected depends on the type of poison, which becomes inert after 1d4 rounds. Any type of healing magic or tech that restores the lost hit points will reverse the attribute damage as well. If an attribute is reduced to 0, the character dies.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "heal",
        name: "Heal",
        category: "Techniques",
        description: "Requires a divine or angelic super qi lineage, wisdom 13, and charisma 13. Sages and Healers get the ability to heal automatically and don't benefit from taking this feat. You can use super qi to heal up to (level)/2 rounded down worth of d4's of hp per encounter. It requires a DC 15 concentration check to use, and you lose the action and qp if you fail. Add cha + wis to the amount healed each round. You don't have to use the dice all at once, so taking longer will allow you to benefit more from your wis and cha. Each dice costs 2 qp.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "radiantkiblast",
        name: "Radiant Ki Blast",
        category: "Techniques",
        description: "Requires the ability to heal with super qi. You can use a ki blast technique of your choice that deals extra damage to evil undead, demons, or possessed people. Z Fighters multiply their ki blast damage by 3 instead of 2 after rolling. Sages and Healers multiply their ki blast damage by 3 after rolling. Costs an additional 1 qp per dice.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "spiritbomb",
        name: "Spirit Bomb",
        category: "Techniques",
        description: "Requires a pure heart and level 7. The spirit bomb is like an orb shaped ki blast, except the dice are all d20s for evil foes caught in the blast, or d4s versus non-evil targets. The capacity of a spirit bomb is increased beyond your normal limitations because the energy is not all yours. Each action you spend overcharging it gives 1 extra ki dice up to 2 * (your max base form ki dice) + (dice from transformations) in addition to increasing its size and hence its detonation aoe. Each round you spend doubles its diameter up to a max of 12 ft. Also, using a full round action lets you charge 1 more ki dice. Costs 3 qp per dice for the initial blast, then 2 qp per extra dice after that. Forming the initial blast requires two full rounds, and during this time or while overcharging you cannot attack and take a -6 to ac. If hit you must make a DC 15 constitution saving throw or concentration check (DC 18 if the damage is more than 1/3rd your max hp, or DC 20 if it is more than 1/2 your max hp) or you lose the spirit bomb and qp you spent. Only works if you have pure intentions and your opponent is evil and intends to harm innocents. Gets +wis and +4 proficiency bonus to attack against an evil foe. Damage is not doubled for Z Fighters; instead, both Z Fighters and Sages or Healers multiply the damage by 1.5x after rolling. Useable once per encounter, but you can try again after 2d4 rounds if you are interrupted before launching the attack.",
        levelRequirement: 7,
        prerequisites: []
    },
    {
        id: "deathball",
        name: "Death Ball",
        category: "Techniques",
        description: "Requires a demonic lineage or possession by an evil spirit or entity – also, you must be non-good unless you are possessed. You can form a ki blast that is pure black and does necrotic damage. It can't be blocked (unless you are like Jesus), only deflected or dodged. If hit by it, you must make a DC 15 constitution or wisdom saving throw or become demoralized and take a -4 penalty to your proficiency bonus (which can become negative) and ac for 1d4 rounds. Costs 2 extra qp per dice and has a 1d4 round cooldown.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "magictelekinesis",
        name: "Magic Telekinesis",
        category: "Techniques",
        description: "This ability usually requires a magical lineage in addition to being able to use super qi. Witches and Channelers class can learn this, but they will be limited by the small amounts of mp they have unless they pool their mp together. In power it is like controlled telekinesis but with twice the strength and range. It cannot be used to induce sudden accelerations. This means it is not good for flinging projectiles, but it can lift heavier objects. Another use is to cast 'hold person', which works like freeze (see page 22) but has twice the range and gets +4 to the TK modifier. Costs the same as controlled telekinesis, but uses qp or mp, and requires a DC 12 or more concentration check to use.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "astralprojection",
        name: "Astral Projection",
        category: "Techniques",
        description: "Requires wisdom 13. Sages, Healers, Witches, and Channelers get this automatically. This can be used to explore the world in between the material and spirit worlds outside of body, or to share a mental space with an ally in order to train while linked through meditation. If attacked, you can instantly return to your body.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "shield",
        name: "Shield",
        category: "Techniques",
        description: "Requires magic telekinesis. You can erect a telekinetic force barrier to protect yourself and allies. It requires an action and 12 qp plus 8 qp per adjacent ally to set up. Maintaining it requires a DC 15 concentration check each round or when you take damage, and during this time you can't use actions or reactions or else it cancels the force barrier. The shield absorbs damage from physical projectiles at a rate of 1 qp per 10 points of damage, and from elemental or energy attacks (including explosions) at a rate of 1 qp per 2 damage.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "fusion",
        name: "Fusion",
        category: "Techniques",
        description: "Only useable by natural supers; requires level 5 and wisdom 13. If both you and an ally have this ability, you can fuse into a new, more powerful humanoid. Requires spending 20 qp and a full round action. Both supers must pass a DC 15 proficiency + wis + int check. If both fail, the fusion is just unsuccessful and they both lose 20 qp and they have to wait 2d4+1 rounds to try again. If only one fails, then it is partially successful but the new character has the lower of their two power levels and ability scores, and must stay in this state for at least one minute (10 rounds). If both succeed, the new character has double the weaker character's power level (just add them if they are the same). The fused character knows both of their skills and techniques and transformations, and has the better of each of their attributes. If the new level is above 25, see page 10. If the fusion is successful it lasts for 25 + con + cha minutes (use the fused character's attributes; each minute is 10 rounds). You can use Tier I or Tier II transformations while fused, but not Tier III transformations. Tier II transformations shorten the duration of fusion and can cause it to end prematurely: SSJ I or MK I makes the clock run at twice the rate, while SSJ II or MK II makes it run at three times the rate, and SSJ3/SN/OSS at four times the rate. Fusion has 1+con uses per day.",
        levelRequirement: 3,
        prerequisites: [] 
    },
    {
        id: "homingkiblast",
        name: "Homing Ki Blast",
        category: "Techniques",
        description: "Requires wisdom 13 or higher and the ability to use ki blasts. When using a beam attack, orb, or disk (but not ray attacks), you can add your wis + cha to the attack roll using your base form cha and wis. This costs 5 qp plus an additional +2 qp per dice.",
        levelRequirement: 3,
        prerequisites: [],
        stateKey: "homingKiBlast",
        stateValue: true,
    },
    {
        id: "timemanipulation",
        name: "Time Manipulation",
        category: "Techniques",
        description: "Requires wisdom 18 and level 11. If the character has a magical lineage, they can create an altered time rate field of no more than a few cubic feet in size (depends on power level) that makes time flow faster or slower for things within. This is generally not useable against other organics or supers, with the exception of small animals or insects. It costs a lot of energy to use, and it's unlikely a super or magic user could maintain an altered time rate field for more than a few minutes. For supers, this ability lets them enhance their altered time rate and super speed, giving bonuses for that round. Costs a bonus action and 30 qp to use, gain 1 extra action and reaction, and gain a +20% bonus to flight speed and a +4 to ac until your next turn. Has a 1d4 round cooldown.",
        levelRequirement: 11,
        prerequisites: []
    },
    {
        id: "immolationblast",
        name: "Immolation Blast",
        category: "Techniques",
        description: "Requires charisma 15 and level 13. This is the attack that Vegeta uses a few times where he puts his hands on the opponent's chest and incinerates them with a big ki blast. It only works if your opponent is half your adjusted level or lower. You must succeed on a melee touch attack, and then make an opposed proficiency + cha roll (use base form cha). If you win, deal maximum damage using d10's and at least 6 dice, but it costs 5 qp per dice. If you lose, your opponent gets an opportunity attack against you with advantage.",
        levelRequirement: 13,
        prerequisites: []
    },
    {
        id: "instanttransformation",
        name: "Instant Transformation",
        category: "Techniques",
        description: "Requires wisdom and charisma 13 and level 7. You can use a reaction to use a Tier I or Tier II transformation, or do it as a bonus action on your turn. Also, the qp cost to initiate these transformations is reduced by half.",
        levelRequirement: 7,
        prerequisites: []
    },
    {
        id: "specialbeamcannon",
        name: "Special Beam Cannon",
        category: "Techniques",
        description: "Requires wisdom 15, proficiency with the concentration skill, and the ability to use ki blasts. You can overcharge a ray attack to up to 2x the normal damage dice instead of just 1.5x. In addition, once overcharged to at least 1.5x max dice, its damage costs 4 qp per 1 damage to resist using super qi (or a super science force field) instead of 2 qp per 1 damage, and each point of damage counts as double against damage reduction. I.e., if you use this against armor plating that provides DR 10 and you roll 20 damage, the first 5 points of damage negate the DR and the remaining 15 points can damage the target.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "superbeamattack",
        name: "Super Beam Attack",
        category: "Techniques",
        description: "Requires wisdom or charisma 13 and constitution 15 and the ability to use ki blasts. You can spend an extra 1 qp per dice to do a beam attack that does d12 per dice instead of d10, and you can keep the blast going by spending 5 qp per 2 dice; if you are rooted to the Earth, you can instead spend 3 qp per 2 dice to maintain the blast. This technique cannot be used as a reaction to initiate a beam contest unless your opponent is also using a super beam attack technique (because it takes longer to charge). You can turn a beam attack into a super beam attack while doing damage or during a beam contest, but you must pay the extra 1 qp per 2 dice per action; doing this will give you a +2 bonus to the opposed rolls for a beam contest. Otherwise the same rules apply as for a regular beam attack.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "stormavatar",
        name: "Storm Avatar",
        category: "Techniques",
        description: "Requires intelligence and wisdom 13 and proficiency with air magic. When using a lightning attack against a foe, you can make it branch out to a number of nearby foes (up to half the attack's range away from the primary target) equal to 3 + int. In addition, when targeted with shock damage, you can absorb up to your own maximum elemental damage dice worth of damage. Instead of damaging you, you absorb 2 qp for each damage dice. Damage in excess of this can be negated normally by spending qp.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "instanttransmission",
        name: "Instant Transmission",
        category: "Techniques",
        description: "Requires wisdom 15 and level 9. You can teleport up to three times as far as using step (and unlike with step you can teleport through things), but it requires a full round action and passing a DC 15 concentration check. If you have more than one action per turn, you can use two consecutive actions instead, and you still have to pass the DC 15 concentration check. The qp cost is the same as if you were using step. You can assume your character uses some form of psychic perception if they can't see their destination. Areas can be blocked off from teleportation using super science or magic.",
        levelRequirement: 9,
        prerequisites: []
    },
    {
        id: "multiform",
        name: "Multiform",
        category: "Techniques",
        description: "Requires level 5 and wisdom 13. Uses some kind of 'shadow super qi' to replicate the physical body and lower spiritual bodies while retaining the control of the soul and higher spiritual bodies. These shadow clones only last for a few rounds. Other matter within your energy field (i.e. clothes) is also temporarily duplicated. Requires a full round action, costs 20 qp for one clone or 35 qp for two clones. Lasts for 3 + wis + cha rounds, plus one round for every additional 15 qp you spend. More than two clones is normally not possible. Only useable 1 + con times per day because it stresses your energetic bodies." 
        + 
        "\n  – For one duplicate, reduce your ME by (current level * 300), and give this ME to your duplicate. While this power is active, you and your duplicate are two levels lower. If your duplicate dies, you lose the ME. Otherwise after the matter dissipates (when the time limit runs out) the ME and spiritual essence returns to you. You don't lose any odd level features gained while using this ability, but everything else including maximum hp and qp is two levels lower."
        +
        "\n  – For two duplicates, reduce your ME by (current level * 400). Split this ME with your two duplicates. You and they are four levels lower than normal. Otherwise this works the same.",
        levelRequirement: 5,
        prerequisites: []
    },
    {
        id: "divineMagic",
        name: "Divine Magic I-III",
        category: "Magic",
        description: "Divine magic gives supers similar powers to what Sages and Healers get, but with an arcane flavor. The second and third level feats for Divine magic represent increased ability to channel and manipulate Divine energy. See pages 6 and 7 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "evocationMagic",
        name: "Evocation Magic I-III",
        category: "Magic",
        description: "Evocation lets supers use magical energy and ki to manifest physically tangible constructs. In combination with elemental magic, Evocation lets them use elemental ki blasts or add elemental damage to their melee attacks. The second and third level Evocation feats represent increased ability to harness and shape magical and subtle energies. See pages 8 - 11 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "cosmicMagic",
        name: "Cosmic Magic I-III",
        category: "Magic",
        description: "Cosmic magic gives supers power over gravity and the space-time continuum; eventually they can learn to travel between dimensions. So, the domain of cosmic magic is not just the material world and physics but also the supernatural layers of reality and metaphysics. There are many powers that proficiency with this school of magic can grant, but some of the main ones relevant to supers are: level 1 improves their step power and gives them some control over gravity and pocket dimensions, level 2 gives them the ability to teleport by warping space time and the ability to temporarily phase into another dimension to avoid attacks, and level 3 lets them travel in between the physical universe and Otherworld or Hell. Proficiency with Cosmic magic plus other schools of magic can grant a few other useful powers. See pages 12 and 13 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "transmutationMagic",
        name: "Transmutation Magic I-III",
        category: "Magic",
        description: "Transmutation magic lets supers alter matter and energy. This could be direct physical alteration, or it could be alteration of physical, energetic, or magical properties. This alteration is usually temporary, but at higher levels it might be possible to transmute something semi-permanently. Supers can use transmutation magic to change properties such as mass, time rate, and size. Transmutation has synergy with a few other magic schools. See pages 14 - 17 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "arcaneMagic",
        name: "Arcana Magic I-III",
        category: "Magic",
        description: "The Arcana school is concerned with the nature and workings of magic and of the magic reality warping field itself. Arcana specialists are highly attunted to magic. They learn to channel magic more efficiently; they are better at detecting magic and at analyzing magical auras; they can learn to nullify, reflect, or absorb spells cast at them; and they get the ability to create, mend, or destroy enchanted items. This magic school has synergy with many others. See pages 17 - 19 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "shadowMagic",
        name: "Shadow Magic I-III",
        category: "Magic",
        description: "Shadow magic is opposed to Divine magic. It is rare but not unheard of for a mage to become skilled at channeling the dark and light sides of magic, but it is impossible to truly devote oneself to both. Shadow magic can grant dark powers over life and death to those who are willing to go against their better natures to learn to channel it, but it is inherently evil with a tendency to corrupt its users. See pages 19 - 21 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "faerieMagic",
        name: "Faerie Magic I-III",
        category: "Magic",
        description: "Faerie magic is tied to nature spirits and other beings who inhabit regions close to the astral plane. It is used by these beings to fulfill the purpose for which they were originally created, which is to watch over the animals, plants, fungi, and other living things that belong to the natural world. Mortals can also learn to harness this type of magic to gain powers that affect living things directly at the biological level as well as at the energetic, magical, or spiritual levels. See pages 21 - 23 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "enchantmentMagic",
        name: "Enchantment Magic I-III",
        category: "Magic",
        description: "The Enchantment school of magic works directly on the minds and hearts of other intelligent beings. It is usually used to control or manipulate them, but it has some benign uses as well. It is a very powerful type of magic, but mastering it requires a strong will as well as a lot of subtlety and natural empathic ability. See pages 23 - 25 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    },
    {
        id: "illusionMagic",
        name: "Illusion Magic I-III",
        category: "Magic",
        description: "Illusion magic gives skilled users the ability to create convincing illusions. These may be made of real light and sound, though they lack physical substance unless Evocation magic is also used. Illusion can be especially effective against opponents who don't have a way of telling the caster's llusions from reality. Some powers useful to supers include making illusory copies of themselves while fighting, disguising themselves or others to look like someone else while adventuring, making themselves partially or fully invisible, or tricking their opponents in order to gain advantage during combat. See pages 25 - 27 in DBZ Arcana for the full description of spells and abilities granted at each tier.",
        levelRequirement: 3,
        prerequisites: []
    }
];

// #endregion

// #region items

// keep this list small for version 1.0. will be fun adding to it later though.
window.items = [
    // powered armor, advanced powered armor, saiyan armor (grunt), saiyan armor (elite), steel sword, capsule corp. sword, martial arts gear, clothing, force field belt, cybernetic implant (+2 intelligence +2 wisdom, -1 constitution), battle stimulant (+2 attack and damage in melee, +2 attack and +1 critical threat range with ranged weapons, and +15 temporary hp for 15 minutes; -5 hp when it wears off), witch's potion of might (+4 strength for 30 minutes), witch's potion of alacrity (+4 dexterity for 30 minutes), witch's potion of vitality (+4 constitution for 30 minutes), witch's potion of cunning (+4 intelligence for 30 minutes), witch's potion of insight (+4 wisdom for 30 minutes), witch's potion of personality (+4 charisma for 30 minutes)
    
    {
        id: "poweredArmor",
        name: "Powered Armor",
        category: "Armor",
        equipmentSlot: "body",

        description: "This is high tech powered armor created by super science. It is made with exotic materials and can absorb a lot of damage from attacks. It can also increase the wearer's physical strength and movement speed.",

        bonuses: {
            armorClass: 10,
            maxDex: 0,
            damageResistance: 10,
            strength: 6, 
            bonusSpeed: 15
            
        }
    },
    {
        id: "advPoweredArmor",
        name: "Advanced Powered Armor",
        category: "Armor",
        equipmentSlot: "body",

        description: "This is high tech powered armor created by super science. It is made with exotic materials and can absorb a lot of damage from attacks. It can also increase the wearer's physical strength and movement speed. This particular suit of powered armor is very high quality and made from more expensive materials than the type used by most regular super soldiers or mercenaries.",

        bonuses: {
            armorClass: 12,
            maxDex: 0,
            damageResistance: 15,
            strength: 10,
            bonusSpeed: 30
        }
    },
    {
        id: "saiyanArmorGrunt",
        name: "Saiyan Armor (Grunt)",
        category: "Armor",
        equipmentSlot: "body",

        description: "This is high tech armor for supers made with alien super science. It is highly flexible but capable of deflecting attacks or absorbing damage. This mass produced version isn't as effective as the more expensive version used by elites.",

        bonuses: {
            armorClass: 2,
            maxDex: 8,
            damageResistance: 3
        }
    },
    {
        id: "saiyanArmorElite",
        name: "Saiyan Armor (Elite)",
        category: "Armor",
        equipmentSlot: "body",

        description: "This is high tech armor for supers made with alien super science. It is highly flexible but capable of deflecting attacks or absorbing damage. This expensive version used by elites can absorb more damage than the mass produced version.",

        bonuses: {
            armorClass: 4,
            maxDex: 6,
            damageResistance: 5
        }
    },
    {
        id: "martialArtsGear",
        name: "Martial Arts Gear",
        category: "Armor",
        equipmentSlot: "body",

        description: "The material this martial arts clothing is made from is thick enough to provide a small amount of protection without limiting mobility.",

        bonuses: {
            armorClass: 1,
            maxDex: null,   // do i need to list the null bonuses at all?
            damageResistance: null
            
        }    
    },
    {
        id: "clothing",
        name: "Clothing",
        category: "Armor",
        equipmentSlot: "body",

        description: "This is just ordinary clothing that provides a small amount of protection against the elements.",

        bonuses: {
            armorClass: 0,
            maxDex: null,
            damageResistance: null
        }    
    },
    {
        id: "forceFieldBelt",
        name: "Force Field Belt",
        category: "Belt",
        equipmentSlot: "belt",

        forceField: {
            absorptionPerHit: 10,
            maxCapacity: 100,
            protectedAgainst: [
                "energyWeapon",
                "kiBlast"
            ]
        },

        description: "The force field generated by this belt can absorb up to 10 points of damage per hit from energy weapons or ki blasts; it can sustain a total of 100 points of damage before being depleted. It has no effect against firearms, primitive projectile weapons, thrown weapons, or melee attacks.",

        bonuses: {
            // does anything go here?
        }    
    },
    {
        id: "cyberneticImplant",
        name: "Cybernetic Implant",
        category: "Implant",
        equipmentSlot: "implant type 1",

        description: "This super science implant increases the user's intelligence and willpower but has the drawback that prolonged use can be slightly taxing on the user.",

         bonuses: {
            intelligence: 2,
            wisdom: 2,
            constitution: -1
        }   
    },
    {
        id: "battleStimulant",
        name: "Battle Stimulant",
        category: "Super Science Consumable",
        itemType: "consumable",
        durationMinutes: 15,

        description: "This battle stimulant made with super science is very effective but taxing on the user. After it wears off the user takes 5 points of damage.",

        effects: 
        [
           { type: "meleeAttackBonus", value: 2 },
           { type: "meleeDamageBonus", value: 2 },
           { type: "rangedAttackBonus", value: 2 },
           { type: "rangedCriticalThreatBonus", value: 1 },
           { type: "temporaryHP", value: 15 }
        ],
        
        onExpire: 
        [
            { type: "hpDamage", value: 5 }
        ]
    },
    {
        id: "steelSword",
        name: "Steel Sword",
        category: "Weapons",
        equipmentSlot: "mainHand",

        damageType: "slashing or piercing",

        weaponProperties: {
            damageResistance: 10,
            maxHP: 30,
            drPenetrationMultiplier: 1
        },

        description: "This is an ordinary double-edged sword made from stainless steel. It has DR 10 and 30 hit points. Attacks with a melee weapon against an unarmed opponent have advantage, but a weapon can be sundered or its wielder disarmed.",

        bonuses: {
            // whatever eventually belongs here
        }
    },
    {
        id: "capcorpsSword",
        name: "Capsule Corporation Sword",
        category: "Weapons",
        equipmentSlot: "mainHand",

        damageType: "slashing or piercing",

        weaponProperties: {
            damageResistance: 30,
            maxHP: 50,
            drPenetrationMultiplier: 2
        },

        description: "This is double-edged sword made using Capsule Corporation super science and exotic materials. It has DR 30 and 50 hit points. Because of its hardness and keen edge each point of damage counts twice for penetrating damage resistance, but this doesn't stack with the level 4 DR Penetration ability that supers get. Attacks with a melee weapon against an unarmed opponent have advantage, but a weapon can be sundered or its wielder disarmed.",

        bonuses: {
            // whatever eventually belongs here
        }
    },
    {
        id: "witchPotionMight",
        name: "Witch's Potion of Might",
        category: "Magic Items",
        itemType: "consumable",
        durationMinutes: 30,

        effects: [
            {
                type: "attributeBonus",
                attribute: "strength",
                value: 4
            }
        ]
    },
    {
        id: "witchPotionAlacrity",
        name: "Witch's Potion of Alacrity",
        category: "Magic Items",
        itemType: "consumable",
        durationMinutes: 30,

        effects: [
            {
                type: "attributeBonus",
                attribute: "dexterity",
                value: 4
            }
        ]
    },
    {
        id: "witchPotionVitality",
        name: "Witch's Potion of Vitality",
        category: "Magic Items",
        itemType: "consumable",
        durationMinutes: 30,

        effects: [
            {
                type: "attributeBonus",
                attribute: "constitution",
                value: 4
            }
        ]
    },
    {
        id: "witchPotionCunning",
        name: "Witch's Potion of Cunning",
        category: "Magic Items",
        itemType: "consumable",
        durationMinutes: 30,

        effects: [
            {
                type: "attributeBonus",
                attribute: "intelligence",
                value: 4
            }
        ]
    },
    {
        id: "witchPotionInsight",
        name: "Witch's Potion of Insight",
        category: "Magic Items",
        itemType: "consumable",
        durationMinutes: 30,

        effects: [
            {
                type: "attributeBonus",
                attribute: "wisdom",
                value: 4
            }
        ]
    },
    {
        id: "witchPotionPersonality",
        name: "Witch's Potion of Personality",
        category: "Magic Items",
        itemType: "consumable",
        durationMinutes: 30,

        effects: [
            {
                type: "attributeBonus",
                attribute: "charisma",
                value: 4
            }
        ]
    }

    
]

// #endregion