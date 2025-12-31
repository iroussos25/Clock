const face = document.getElementById('face');
for (let i = 0; i < 60; ++i) {
  const tick = document.createElement('div');
  tick.className = 'tick';
  if (i % 5 === 0) tick.classList.add('hour');
  tick.style.transform = `translateX(-50%) rotate(${i * 6}deg)`;
  face.appendChild(tick);
}

setInterval(setHands, 1000)

function setHands() {

  const secondHand = document.querySelector('.hand__second');
  const minuteHand = document.querySelector('.hand__minute');
  const hourHand = document.querySelector('.hand__hour');
  
  let time = new Date();
  
  let seconds = time.getSeconds();
  let minutes = time.getMinutes();
  let hours = time.getHours();
  const minuteIncrements = seconds * 0.1;
  const hourIncrements = minutes * 0.5;

  const secondsAngle = seconds * 6;
  const minutesAngle = minutes * 6 + minuteIncrements;
  const hourAngle =  hours * 30 + hourIncrements;
  

  secondHand.style.transform = `translateX(-50%) rotate(${secondsAngle}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${minutesAngle}deg)`;
  hourHand.style.transform = `translateX(-50%) rotate(${hourAngle}deg)`
}
