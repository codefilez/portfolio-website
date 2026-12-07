export type Piece = {
  title: string;
  story: string;
  photo: string;
  photoDescription: string;
};

export const pieces: Piece[] = [
  {
    title: `Stool`,
    story: `A stool I made for my kids, shown here still unfinished. I wanted it wide enough that they could all stand on it together and brush their teeth. My grandfather made me one for the same job, and that's really where I got the idea.`,
    photo: `/workshop/kids-stool.jpg`,
    photoDescription: `A long, low stool with a pale top on dark slab legs, joined by a dark stretcher`,
  },
  {
    title: `Kids' room shelf`,
    story: `A floating shelf I made for the kids' room.`,
    photo: `/workshop/kids-room-shelf.jpg`,
    photoDescription: `A long open box shelf with mitred corners resting on the workbench`,
  },
  {
    title: `Mallet`,
    story: `A mallet I made for the shop. It's taken quite a few beatings since this photo was taken.`,
    photo: `/workshop/mallet.jpg`,
    photoDescription: `A wooden mallet with a square head and a tapered handle`,
  },
  {
    title: `Crosscut sled`,
    story: `v1 and v2`,
    photo: `/workshop/crosscut-sleds.jpg`,
    photoDescription: `Two table saw sleds side by side: a simple early one and a newer one with a track and stop block`,
  },
  {
    title: `First workbench`,
    story: `My initial workbench. I didn't know what I was doing, and the shoddy design shows. Still, it's worked well enough so far, and I'll use it to build v2 when I get around to it.`,
    photo: `/workshop/first-workbench.jpg`,
    photoDescription: `A rolling workbench with a table saw and a jointer set into its plywood top`,
  },
];
