'use strict';

// text.js - every word the game speaks, in one place.
// Lines are [speaker, text] pairs; '' as speaker is narration in Wren's voice.
// Mara's answers are flag-driven: what she says depends on what Wren has done,
// which is how she remembers the night.

window.LK = window.LK || {};

LK.TEXT = {
  opening: [
    ['', 'Midnight on Gull Rock, and the great lamp is dark for the first time in forty years.'],
    ['', 'Keeper Tomas rowed out at dusk to a buoy light that had failed. He has not come back.'],
    ['', 'At dawn the Meridian makes the harbour - Tomas\u2019s brother\u2019s ship, running straight for the rocks the lamp warns of. Relight the lamp before dawn.']
  ],

  maraFirst: [
    ['Mara', 'Wren. Tell me that dark up there is the fog and not the lamp.'],
    ['Wren', 'It is the lamp, Mara. It went out at midnight and I cannot say why yet.'],
    ['Mara', 'Then take my storm lantern before you go anywhere. A keeper\u2019s apprentice climbing those steps blind is a second funeral.'],
    ['', 'Mara presses her storm lantern into Wren\u2019s hands. (Storm Lantern taken.)'],
    ['Mara', 'Tomas rowed out at dusk, to the buoy. Ask me what you need. I mend nets and I watch the water; I see more than people think.']
  ],

  maraTopics: [
    ['Mara', 'Ask, then. Tomas, the ship, or the lamp - I have words for all three.']
  ],

  maraTomas: [
    ['Wren', 'Tell me about Tomas tonight.'],
    ['Mara', 'He rowed out cheerful, which for Tomas is a kind of singing. The buoy light failed at dusk and he would not leave it dark with his brother due at dawn.'],
    ['Mara', 'He took the spare fuse coil with him, in case the buoy\u2019s box had burned its own. Remember that, Wren. It may matter.']
  ],

  maraShip: [
    ['Wren', 'The Meridian - when does she make the harbour?'],
    ['Mara', 'First light, on the flood tide, running before this wind. Captain Hale does not slow for weather, and he trusts that lamp the way he trusts his own eyes.'],
    ['Mara', 'If it is dark when she rounds the point, she will come straight onto the Teeth. Forty years that light has kept her off them.']
  ],

  maraLamp: [
    ['Wren', 'What does the lamp need, when it fails like this?'],
    ['Mara', 'Oil in the reservoir, a sound fuse in the box, and a match. Tomas always said the lamp is a simple beast - it only ever wants three things.'],
    ['Mara', 'The oil and the can are in the storehouse. The rest is wherever the rest has wandered.']
  ],

  maraBoatSeen: [
    ['Mara', 'You have been in my boat, Wren. I can see the thwart wiped clean of rain.'],
    ['Wren', 'The fuse coil was under it, where the sea washed it back. I meant to ask first.'],
    ['Mara', 'You found what Tomas lost and the tide returned. That is not stealing, keeper\u2019s apprentice. That is the harbour working as it should.']
  ],

  maraIdle: [
    ['Mara', 'The wind is getting up, Wren. Whatever the lamp wants, it wants it before dawn.'],
    ['Mara', 'I will be here, watching the point. When that light comes on, I will know whose hands lit it.']
  ],

  maraFinal: [
    ['Mara', 'There she burns. There she burns, and there is the Meridian answering her.'],
    ['Mara', 'And that - look, Wren, low on the water - that is a small boat rowing into the light. Tomas Hale, you stubborn old gull, you rowed home after all.']
  ],

  crateOpen: [
    ['', 'The dock crate is full of the harbour\u2019s odds and ends: tarred twine, a broken gaff, and at the bottom, an iron wrench. (Iron Wrench taken.)']
  ],
  crateAgain: [
    ['', 'Twine, a broken gaff, and the smell of tar. Nothing else the night needs.']
  ],

  board: [
    ['', 'The harbour board: tide tables, a notice about gulls, and a chalk line in Tomas\u2019s hand - MERIDIAN, DAWN, DO NOT BE DARK.']
  ],

  gull: [
    ['', 'Pip the gull is asleep on the harbour board, one eye open, entirely unbothered by the end of the world.']
  ],

  sea: [
    ['', 'The sea is up and the point is a line of white water. Somewhere past it, a ship is running toward this rock in the dark.']
  ],

  windowStuck: [
    ['Wren', 'The cottage window has swollen in its frame. My hands alone will not move it - I need leverage, something iron.']
  ],
  windowPried: [
    ['', 'The wrench goes under the frame, Wren leans, and the window gives with a crack like a shot. Warm air and woodsmoke breathe out. (The cottage is open.)']
  ],
  windowOpen: [
    ['', 'Through the window, the way Tomas always said a keeper should never have to enter his own house.']
  ],

  coat: [
    ['', 'Tomas\u2019s coat hangs by the door, still damp at the shoulders. In the pocket: his brass storehouse key. (Brass Key taken.)']
  ],
  coatAgain: [
    ['', 'An empty pocket, smelling of pipe smoke and paraffin.']
  ],

  mantel: [
    ['', 'On the mantel: a stopped clock, a pipe, and a box of long matches, kept dry under the clock\u2019s dome. (Matchbox taken.)']
  ],
  mantelAgain: [
    ['', 'The stopped clock says twelve. It has said twelve since midnight, which is when everything stopped.']
  ],

  portrait: [
    ['', 'Two brothers in oilskins, forty years younger, standing in front of a lamp that has never once been dark. Until tonight.']
  ],

  logbook: [
    ['', 'The logbook, last entry, in Tomas\u2019s square hand: "Buoy light failed at dusk. Rowed out with the spare coil in case hers has burned. Lamp trimmed, oil low but enough. Wren can be trusted with the rest."'],
    ['', 'The spare fuse coil went out in the rowboat. If the sea gave it back, it will still be there. (Logbook taken.)']
  ],
  logbookAgain: [
    ['', '"Wren can be trusted with the rest." It is written down, so it is an order.']
  ],

  boatEarly: [
    ['Mara', 'Mind you ask before you go through a fisher\u2019s boat, Wren.'],
    ['Wren', 'She is right, and besides - I would not know what I was looking for in there. Not yet.']
  ],
  boatSearch: [
    ['', 'Under the stern thwart, where the wash of the harbour leaves what it steals: a coil of fuse wire, Tomas\u2019s spare, carried out at dusk and carried home by the tide. (Spare Fuse Coil taken.)']
  ],
  boatAgain: [
    ['', 'Oars, a bailer, and the harbour\u2019s smell. The boat has given up its secret.']
  ],

  storeLocked: [
    ['Wren', 'The storehouse door is locked, and the lock is Tomas\u2019s good brass one. It wants its key, not my shoulder.']
  ],
  storeUnlock: [
    ['', 'The brass key turns like it was oiled yesterday. Inside: oil, rope, and order - everything Tomas touched is in its place.']
  ],
  storeEnter: [
    ['', 'Into the storehouse, where the air smells of paraffin and dry rope.']
  ],

  shelf: [
    ['', 'On the shelf, between the wick tins and the spare mantles: the keeper\u2019s oil can, long-spouted, empty and ready. (Oil Can taken.)']
  ],
  shelfAgain: [
    ['', 'Wick tins, spare mantles, a tin of tea gone to dust. The shelf has given what the night needs.']
  ],

  sacks: [
    ['', 'Sacks of coal for the cottage stove, stacked to the ceiling. Tomas laid in enough for a winter of storms.']
  ],

  drumNoCan: [
    ['Wren', 'Lamp oil, a whole drum of it - and nothing to carry it in but my pockets. I need the oil can first.']
  ],
  drumFill: [
    ['', 'The can fills at the drum\u2019s tap, slow and golden, right to the brim. It weighs like a promise now.']
  ],
  drumFull: [
    ['', 'The can is full. Any more would be for the floor.']
  ],

  reservoirEmpty: [
    ['', 'The reservoir is dry as a bone. The great lamp drinks oil by the canful, and it has had none.']
  ],
  reservoirPour: [
    ['', 'The long spout finds the reservoir\u2019s mouth and the oil goes in without a drop lost, the way Tomas taught. The lamp has its drink.']
  ],
  reservoirDone: [
    ['', 'The reservoir stands full. One of the lamp\u2019s three wants is answered.']
  ],

  fuseboxEmpty: [
    ['', 'The ignition box. Its fuse coil is burned through to a black thread - that is the midnight failure, right there. It wants a sound coil.']
  ],
  fuseboxRefuse: [
    ['Wren', 'The box wants a sound fuse coil, and I have nothing that will serve. Whatever Tomas carried out to the buoy - that is what fits here.']
  ],
  fuseboxFit: [
    ['', 'The spare coil seats into the box with a click that sounds like a lock turning the right way. Two of the lamp\u2019s three wants are answered.']
  ],
  fuseboxDone: [
    ['', 'A sound coil, seated and ready. The box only waits for oil and a match now.']
  ],

  lampDark: [
    ['', 'The great lens stands dark, tier on tier of glass, patient as a held breath. Below it, the whole harbour is waiting.']
  ],
  lampRefuseDry: [
    ['Wren', 'Strike a match now and I light nothing but the match. The lamp wants oil in its reservoir and a sound fuse in its box first.']
  ],
  lampRefuseOil: [
    ['Wren', 'The fuse is sound, but the reservoir is dry. A lit lamp with no oil is a five-second lie. Oil first.']
  ],
  lampRefuseFuse: [
    ['Wren', 'The oil is in, but the ignition coil is a burned thread. Without a sound fuse, no match will catch. The fuse first.']
  ],
  lampLight: [
    ['', 'The match flares. The wick takes it. And the great lamp of Gull Rock comes up like a second, slower sunrise -'],
    ['', '- and turns, and throws its beam out over the water, over the Teeth, over the whole black road of the harbour.'],
    ['', 'Far out, three lights answer: the Meridian, altering course, safe. And low on the water, a small boat rows into the light.']
  ],

  endingCard: 'The light holds.',

  hints: {
    start: 'Think: Mara first. She watches the water and she always has something useful - and her lantern would not hurt on those steps.',
    lantern: 'Think: the cottage holds the logbook, the key, the matches. Its window is swollen shut, but the dock crate might hold something iron.',
    wrench: 'Think: iron on swollen wood. The cottage window wants the wrench, and the cottage wants to be entered.',
    window: 'Think: go through the window. Coat, mantel, desk - Tomas kept his house the way he kept his lamp: everything in its place.',
    cottage: 'Think: the logbook, on the desk where he left it. Whatever Tomas meant to say about a night like this, he will have written it there first.',
    fuseKnown: 'Think: the fuse came home in Mara\u2019s rowboat. It is time to search the boat - with her pardon asked by the logbook, if not by me.',
    fuse: 'Think: the storehouse wants its brass key, and the key is in my hand. Oil next.',
    store: 'Think: the oil can is on the storehouse shelf, and the drum will fill it. Take both steps before the lamp room.',
    oil: 'Think: up the steps. Oil in the reservoir, coil in the box, match under the lens. In that order, the way Tomas taught.',
    ready: 'Think: oil, fuse, and a dry match. The lens is waiting. Light it.',
    done: 'Think: it is done. The light holds, the ship is safe, and Tomas is rowing home. There is nothing left the night can ask of me.'
  }
};
