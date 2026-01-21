let room1 = 1;
let room2 = 2;
let room3= 4;
let room4 = 8;
let BookedRoom= room1 | room3;
console.log("booked rooms:", BookedRoom);
//room 1 = 0001 and room3= 0100 output = 5
let isroom1booked=((BookedRoom & room1) > 0);
//booked room= 0101 and room1= 0001 output =1 `(`true)
let isroom2booked=((BookedRoom & room2)>0);
//booked room= 0101 and room2= 0010 output =0 (false)
console.log("IsRoom 1 Booked?", isroom1booked);
console.log("isroom2BOOKED?", isroom2booked);
console.log("booked rooms:", ~BookedRoom);
let a=6
console.log(~a);