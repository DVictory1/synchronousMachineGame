export default class HandlerKeyBoardInput {
  constructor(inputEventRegister, pressThreshold = 500) {
    this.pressedKeys = new Map();
    this.pressThreshold = pressThreshold;
    this.lastKeyPressExceededThreshold = false;

    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);

    this.inputEventRegister = inputEventRegister
  }

  bindWindowEvents($window){
      $window.on("keydown",this.onKeyDown.bind(this))
      $window.on("keyup",this.onKeyUp.bind(this))
  }

  onKeyDown(event) {
    if (!this.pressedKeys.has(event.key)) {
      this.pressedKeys.set(event.key, Date.now());
    }
  }

  onKeyUp(event) {
    const pressedAt = this.pressedKeys.get(event.key);
    if (pressedAt !== undefined) {
      if(Date.now() - pressedAt <= this.pressThreshold)
        this.inputEventRegister.addEvent("keyPressed",event)
    }
    this.pressedKeys.delete(event.key);
  }

  isPressed(key) {
    return this.pressedKeys.has(key);
  }

  getPressedKeys() {
    return [...this.pressedKeys.keys()];
  }

  clear() {
    this.pressedKeys.clear();
  }
}
