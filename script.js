let count = 0 
let count_dsp = document.querySelector("#count")
let incr = document.querySelector("#incr")
let dcr = document.querySelector("#dcr")

let rst = document.querySelector("#reset")

function increase () {
  count ++
  count_dsp.textContent = count
}

incr.addEventListener("click",increase)

function decrease () {
  count --
  count_dsp.textContent = count
  
}

dcr.addEventListener("click",decrease)


// add reset logic 
function reset(param) {
  count = 0
  count_dsp.textContent = count
}

rst.addEventListener("click",reset)
