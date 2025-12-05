function startMoving(directionFn) {
  clearInterval(intervalID);
  intervalID = setInterval(directionFn, 150);
}
