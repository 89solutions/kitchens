// A typical running order. ok/no flags drive the "what works today" lights.
export default {
  kitchen: {
    label: 'Kitchen', lights: ['Sink', 'Cooker', 'Dust-free'],
    days: [
      ['Strip out', 'Floors and doorways are covered, then the old units, worktops and tiles come out and go in the skip.', 0, 0, 0],
      ['Pipes and cables', 'Water, waste, gas and electrics are moved to where the new plan needs them.', 0, 0, 0],
      ['Walls made good', 'Chased-out channels are filled and rough walls are plastered or boarded.', 0, 0, 0],
      ['Floor', 'The floor is levelled and laid. Plaster dries while this happens.', 0, 0, 0],
      ['Base units', 'Everything is set level from the highest point of the floor. This is the day that decides how good the finished room looks.', 0, 0, 1],
      ['Wall and tall units', 'Wall units and the larder go up, fixed to solid points in the wall.', 0, 0, 1],
      ['Worktops and sink', 'Worktops are cut, joined and sealed, then the sink and tap are connected. Quartz takes longer, because it is measured now and made off site.', 1, 0, 1],
      ['Appliances', 'Oven, hob, extractor and dishwasher are connected and tested.', 1, 1, 1],
      ['Tiling and second fix', 'Splashback tiles go up and socket fronts, lights and handles go on.', 1, 1, 0],
      ['Finish and handover', 'Doors are lined up, joints sealed and the room cleaned. You walk round with the fitter and list anything you want put right.', 1, 1, 1],
    ],
  },
  bathroom: {
    label: 'Bathroom', lights: ['Toilet', 'Shower', 'Dust-free'],
    days: [
      ['Strip out', 'The route to the room is covered, water is isolated and the old suite and tiles come out.', 0, 0, 0],
      ['Pipes and cables', 'Hot, cold and waste pipes move to their new positions. Fan, light and shower cables go in.', 0, 0, 0],
      ['Boards and waterproofing', 'Wet walls are boarded and sealed behind where the tiles will go.', 0, 0, 0],
      ['Wall tiling', 'Tiles are set out from the most visible corner, so the thin cuts land where you will not notice them.', 0, 0, 0],
      ['Floor', 'The floor is laid and left to set. Nobody can walk on it this evening.', 0, 0, 0],
      ['Grout and toilet', 'Walls and floor are grouted, then the toilet is fitted and flushing by the end of the day.', 1, 0, 1],
      ['Bath, shower and basin', 'The rest of the suite is fitted, connected and tested for leaks.', 1, 0, 1],
      ['Seal and handover', 'Joints are sealed and mirrors, rails and screens go up. Sealant needs about a day before the shower is used.', 1, 0, 1],
    ],
  },
};
