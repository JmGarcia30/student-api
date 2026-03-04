console.log("Program starts");
let count = 1;

const timer = setInterval(() => {
  console.log("Tick", count);
  count++;

  if (count > 3){
    clearInterval(timer);
    console.log("Program Ends");
  }
}, 1000);