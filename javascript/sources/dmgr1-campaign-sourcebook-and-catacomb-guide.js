const {SOURCE, GAME_SYSTEM , ATTRIBUTE} = require('../constants')

const CAMPAIGN_SOURCEBOOK_AND_CATACOMB_GUIDE = {
    publication_year: '1990',
    publication_month: 'March',
    publication_print: '',
    title: 'Campaign Sourcebook and Catacomb Guide',
    shortTitle: 'DMGR1:CS&CG',
    id: 'dmgr1',
    sourceAttribute: SOURCE.DMGR1,
    chapters: [],
};
CAMPAIGN_SOURCEBOOK_AND_CATACOMB_GUIDE.chapters.push({
    name: 'Chapter',
    number: '3',
    heading: 'Pacing and Theatrics',
    sections: [
        {
            id: 'suspenseful-disinformation',
            heading: 'Suspenseful Disinformation',
            sections: [
                {
                    id: 'magical-misinformation',
                    heading: 'Magical Misinformation',
                    entries: [
                        {
                            page_number: '24-25',
                            entry: [
                                `While this might sound like the sort of thing you receive at a White House press conference, it is actually a wonderful tool for spicing up your games which involves the distribution and description of magical items. The rules provide a rich selection of useful magical objects. Without a *detect magic* spell, characters will not be able to distinguish between a *sword +1* and a normal one (or worse yet, a cursed one). In fact, even if the character knows that the item is magical, he will not be aware of its precise abilities until they are used. Yet, once the players think that they have a magical item, they begin to dig into their rule books to rapidly narrow down the possibilities of what they have found. For example, a character will know that he has a *sword +1* the first time he uses it in combat, but any other abilities, like detection of secret doors, will remain unknown unless activated.`,
                                `...`,
                                `For proper identification of treasure in hand, a high-level bard might be the most likely source. Unfortunately, high-level bards do not grow on trees and those few of sufficient power are probably also too important to deal directly with adventuring nobodies. Therefore, the players will usually be left to discover the properties of a magical item by trial and error or through the use of spells like *identify*. Sometimes, the players attempts to discover just how an item works leads to a whole new campaign.`
                            ],
                            attributes: [GAME_SYSTEM.SECOND_EDITION, ATTRIBUTE.IDENTIFY]
                        }
                    ]
                }
            ]
        },
    ],
});

module.exports = CAMPAIGN_SOURCEBOOK_AND_CATACOMB_GUIDE;