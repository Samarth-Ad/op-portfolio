// Coordinates follow the chart, with positive Z north; the rendered sea uses negative Z.
const swells=[[.15,.39,-.22,.8],[.081,.15,.57,-.61],[.029,-.82,.29,1.31]];
export const swellGLSL=swells.map(([h,x,z,w])=>`(${h})*sin(p.x*(${x})+p.y*(${z})+t*(${w}))`).join('+');
export function waterHeight(x,z,t){return swells.reduce((sum,[h,kx,kz,w])=>sum+h*Math.sin(x*kx+z*kz+t*w),0)}
export function waterPose(ship,t){
 const f=Math.sin(ship.a),n=Math.cos(ship.a);
 const fore=waterHeight(ship.x+2*f,ship.z+2*n,t),aft=waterHeight(ship.x-2*f,ship.z-2*n,t);
 const left=waterHeight(ship.x+n,ship.z-f,t),right=waterHeight(ship.x-n,ship.z+f,t);
 return {height:(fore+aft+left+right)*.25,pitch:-Math.atan2(fore-aft,4),roll:Math.atan2(right-left,2)-ship.yaw*ship.v*.018};
}
