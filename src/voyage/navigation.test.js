import test from 'node:test';
import assert from 'node:assert/strict';
import {createVoyage,bottle,berth} from './navigation.js';
import {stops} from './ports.js';
import {exhibitsFor} from './exhibits.js';

for(const from of [null,...stops])for(const to of stops){
 test(`${from?.name||'Open water'} to ${to.name}`,()=>{
  const voyage=createVoyage();
  if(from){voyage.x=from.x;voyage.z=berth(from).z}
  voyage.sail(to);
  for(let i=0;i<3600&&voyage.route;i++)voyage.tick(1/60);
  assert.equal(voyage.route,null);assert.equal(voyage.near,to);assert.ok(exhibitsFor(to).length);
 });
}
test('manual turn takes control of a plotted course',()=>{
 const voyage=createVoyage(),heading=voyage.a;voyage.sail(stops[0]);voyage.manual('a',true);voyage.tick(.05);assert.equal(voyage.route,null);assert.ok(voyage.a<heading);
});
test('shore reading pauses movement and supports the drifting bottle',()=>{
 const voyage=createVoyage();voyage.x=bottle.x;voyage.z=bottle.z;voyage.tick(1/60);assert.equal(voyage.near,bottle);
 voyage.manual('w',true);voyage.paused=true;voyage.tick(.05);assert.equal(voyage.z,bottle.z);
});

test('the hull builds speed gradually and coasts farther than a braked ship',()=>{
 function run(brake){const v=createVoyage();v.a=0;v.manual('w',true);v.tick(.1);assert.ok(v.v>0&&v.v<.3);for(let i=0;i<110;i++)v.tick(1/60);v.manual('w',false);if(brake)v.manual(' ',true);const start=v.z;for(let i=0;i<60;i++)v.tick(1/60);return v.z-start}
 assert.ok(run(false)>run(true)*1.5);
});
test('forward motion increases rudder authority and reverse is governed',()=>{
 function turn(speed){const v=createVoyage();v.a=0;v.v=speed;v.manual('d',true);for(let i=0;i<25;i++)v.tick(1/60);return v.a}
 assert.ok(turn(5)>turn(0)*2);assert.ok(turn(-2)<0);
 const v=createVoyage();v.x=-42;v.manual('s',true);for(let i=0;i<500;i++)v.tick(1/60);assert.ok(v.v>=-2.65&&v.v<-1);
});
test('a fast pass does not moor and contact dissipates inward velocity',()=>{
 const v=createVoyage(),p=stops[0];v.x=p.x;v.z=p.z-(p.footprint?.[1]??4.9)-5.4;v.a=0;v.v=v.vz=6;
 v.tick(.1);assert.equal(v.moored,null);for(let i=0;i<53;i++)v.tick(1/60);
 assert.ok(v.z<=p.z-(p.footprint?.[1]??4.9)-2.5+.001);assert.ok(v.contactTime>0);assert.ok(v.vz<1);
});
test('swell is sampled at the hull and changes with position and heading',async()=>{
 const {waterPose,waterHeight,swellGLSL}=await import('./swell.js');
 const v=createVoyage();v.a=0;const pose=waterPose(v,2);
 assert.equal(pose.pitch,-Math.atan2(waterHeight(0,2,2)-waterHeight(0,-2,2),4));
 assert.ok(swellGLSL.includes('sin('));v.a=Math.PI/2;assert.notEqual(waterPose(v,2).pitch,pose.pitch);
});



import {logPoseReadings,describeBearing} from './logPose.js';

test('Log Pose follows the selected berth, wraps the heading and chooses two other harbors',()=>{
 const selected=stops[0],target=berth(selected);
 const ship={x:target.x-10,z:target.z,a:0};
 let readings=logPoseReadings(ship,selected);
 assert.equal(readings[0].port,selected);
 assert.equal(describeBearing(readings[0]),'90° starboard');
 assert.equal(new Set(readings.map(r=>r.port)).size,3);
 assert.ok(readings[1].distance<=readings[2].distance);
 ship.a=Math.PI*2+Math.PI/2;
 assert.equal(describeBearing(logPoseReadings(ship,selected)[0]),'Ahead');
 assert.equal(describeBearing(logPoseReadings({...target,a:0},selected)[0]),'At berth');
});
