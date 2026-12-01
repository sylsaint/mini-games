// Coordinates are on the same 256-point illustration grid players use.
const p=(i,x=128,y=128)=>({kind:'tap',i,x,y});
const m=(i,j)=>({kind:'move',i,j});
export const solutions={
 tide:[
  [p(0,97,207),p(3,144,118),m(3,1)],
  [p(3,154,110),m(0,1),m(1,3)],
  [p(0,129,181),m(1,3),m(2,1),p(1),p(1)],
  [p(1,107,190),m(1,0),p(2,131,195),m(2,3),m(0,3)]
 ],
 garden:[
  [p(3,133,177),m(0,2),m(3,0)],
  [m(2,1),p(1)]
 ],
 clock:[
  [m(3,1),p(1),p(1)],
  [m(1,0),m(2,1),p(0),p(1),p(1),p(1)]
 ],
 snow:[
  [p(0,133,110),m(2,3)],
  [m(1,3),p(2),p(2),p(2)]
 ],
 shadow:[
  [m(0,1),p(1),m(1,3)],
  [m(3,0),m(2,3),m(3,1)]
 ],
 desert:[
  [p(3,145,132),m(0,2),m(3,0),p(0),p(0)],
  [m(1,3),m(0,1),m(1,3)]
 ],
 deep:[
  [m(3,0),p(0)],
  [m(3,2),p(2)]
 ]
};
const advancedSolutions={
 garden:[
  [m(3,0),m(2,1),p(1),p(1),p(3)],
  [m(3,0),p(0),m(3,2),m(2,1)]
 ],
 clock:[
  [m(2,1),m(3,1),p(0),p(3)],
  [m(2,0),p(0),m(2,3),m(3,1)]
 ],
 snow:[
  [m(2,0),m(3,1),m(3,2),p(1),p(1),p(3),p(3),p(3)],
  [m(3,2),p(2),p(0),m(1,3),m(3,0)]
 ],
 shadow:[
  [m(1,3),m(0,1),p(1),m(1,2)],
  [m(1,0),m(2,1),p(0),p(1),p(1),m(2,3),m(3,1)]
 ],
 desert:[
  [m(3,0),m(3,1),m(2,3),p(0),p(1),p(1),p(1),p(3)],
  [m(1,0),p(0),p(0),m(1,3),m(3,2)]
 ],
 deep:[
  [m(1,0),m(2,1),p(1),p(1),p(3),p(3),p(3),p(0)],
  [m(2,0),p(0),p(1),m(2,3),m(3,1)]
 ]
};
for(const [id,steps] of Object.entries(advancedSolutions))solutions[id].push(...steps);
