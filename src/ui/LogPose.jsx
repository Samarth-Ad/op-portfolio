import React from 'react';
import {describeBearing} from '../voyage/logPose';

export function LogPose({readings}){
 return <span className="pose-case" aria-hidden="true">{readings.map(({port,angle,arrived},i)=>
  <span key={i} className={'pose-glass glass-'+i} title={port.name}>
    <span className={'pose-spindle'+(arrived?' berthed':'')} style={{transform:'rotate('+angle+'deg)'}}><i/><b/></span>
  </span>)}</span>
}

export function BearingList({readings}){
 return <ol className="bearing-list" aria-label="Log Pose bearings relative to the bow">{readings.map((r,i)=><li key={r.port.kind}><span>{['Top','Left','Right'][i]}</span><b>{r.port.name}</b><small>{describeBearing(r)}</small></li>)}</ol>
}
