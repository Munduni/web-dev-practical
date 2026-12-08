var selectedSeat = "";
var fares = {"Soroti to Kampala":45000,"Kampala to Soroti":50000,"Soroti to Mbale":15000,"Soroti to Kumi":10000,"Soroti to Lira":20000,"Kaberamaido to Soroti":15000
};

function getBookings(){ return JSON.parse(localStorage.getItem("kjBookings") || "[]"); }
function saveBookings(b){ localStorage.setItem("kjBookings", JSON.stringify(b)); }

function calculateFare(){
  var route = document.getElementById("route").value;
  document.getElementById("fare").innerHTML = fares[route];
}

function createSeats(){
  var div = document.getElementById("seats");
  if(!div) return;
  var booked = getBookings().map(b=>b.seat + "-" + b.route + "-" + b.date);
  div.innerHTML = "";
  for(var i=1;i<=28;i++){
    var s = document.createElement("div");
    s.className = "seat"; s.innerHTML = i;
    // check if booked for current route/date - simplified: if seat number is booked at all
    var isBooked = getBookings().some(b=>b.seat == i);
    if(isBooked){ s.classList.add("booked"); }
    else { s.onclick = (function(n){ return function(){ selectedSeat = n; document.getElementById("selectedSeat").innerHTML = n; document.querySelectorAll(".seat").forEach(e=>e.classList.remove("selected")); this.classList.add("selected"); } })(i); }
    div.appendChild(s);
  }
}

function bookTicket(){
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var route = document.getElementById("route").value;var date = document.getElementById("date").value;
  var time = document.getElementById("time").value;
  if(name.length < 3){ alert("Name must be at least 3 letters"); return; }
  if(phone.length != 10 || !phone.startsWith("07")){ alert("Phone must be 10 digits starting with 07"); return; }
  if(!date){ alert("Select travel date"); return; }
  if(!selectedSeat){ alert("Select a seat"); return; }
  var bookings = getBookings();
  bookings.push({name:name, phone:phone, route:route, date:date, time:time, seat:selectedSeat, fare:fares[route]});
  saveBookings(bookings);
  alert("Booking Successful! " + name + " Seat " + selectedSeat);
  window.location.href = "bookings.html";
}

function displayBookings(){
  var tbody = document.getElementById("bookingsTable");
  if(!tbody) return;
  var bookings = getBookings();
  tbody.innerHTML = "";
  var total = 0;
  for(var i=0;i<bookings.length;i++){
    tbody.innerHTML += "<tr><td>"+bookings[i].name+"</td><td>"+bookings[i].route+"</td><td>"+bookings[i].seat+"</td><td>"+bookings[i].date+"</td><td>"+bookings[i].fare+"</td></tr>";
    total += bookings[i].fare;
  }
  document.getElementById("totalBookings").innerHTML = bookings.length;
  document.getElementById("totalMoney").innerHTML = total;
}

function filterBookings(){
  var q = document.getElementById("search").value.toLowerCase();
  var rows = document.querySelectorAll("#bookingsTable tr");
  rows.forEach(r=>{ r.style.display = r.innerText.toLowerCase().includes(q) ? "" : "none"; });
}

function clearBookings(){
  if(confirm("Clear all?")){ localStorage.removeItem("kjBookings"); displayBookings(); }
}

createSeats();
displayBookings();