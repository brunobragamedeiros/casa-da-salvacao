export const progress = {
  noteRead: false,
  clockHeard: false,
  phoneResisted: false,
  maskExamined: false,
  plaqueRead: false,
  gateOpened: false,
  bookOpened: false,
  chairSat: false,
  windowSeen: false,
  atticRiddleDone: false,

  reset() {
    this.noteRead = false;
    this.clockHeard = false;
    this.phoneResisted = false;
    this.maskExamined = false;
    this.plaqueRead = false;
    this.gateOpened = false;
    this.bookOpened = false;
    this.chairSat = false;
    this.windowSeen = false;
    this.atticRiddleDone = false;
  },
};
