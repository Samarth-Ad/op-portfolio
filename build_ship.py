"""Build the Sunny Seas ship. Run inside Blender with --background --python."""
import bpy
import math
from mathutils import Vector
from pathlib import Path

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
materials = {}

def material(color):
    if color not in materials:
        m = bpy.data.materials.new(color)
        c = [int(color[i:i+2], 16)/255 for i in (0, 2, 4)]
        m.diffuse_color = tuple(((v+.055)/1.055)**2.4 if v>.04045 else v/12.92 for v in c)+(1,)
        m.use_nodes = True
        shader = m.node_tree.nodes.get("Principled BSDF")
        shader.inputs["Base Color"].default_value = m.diffuse_color
        shader.inputs["Roughness"].default_value = .82
        materials[color] = m
    return materials[color]

def paint(obj,name,color):
    obj.name=name
    obj.data.materials.append(material(color))
    return obj

def mesh(name,points,faces,color):
    data=bpy.data.meshes.new(name)
    data.from_pydata(points,[],faces)
    obj=bpy.data.objects.new(name,data)
    bpy.context.collection.objects.link(obj)
    return paint(obj,name,color)

def ball(name,location,scale,color):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,location=location)
    obj=bpy.context.object
    obj.scale=scale
    for polygon in obj.data.polygons: polygon.use_smooth=True
    return paint(obj,name,color)

def beam(name,a,b,r,color,r2=None,sides=10):
    d=Vector(b)-Vector(a)
    bpy.ops.mesh.primitive_cone_add(vertices=sides,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(Vector(a)+Vector(b))/2)
    obj=bpy.context.object
    obj.rotation_euler=d.to_track_quat("Z","Y").to_euler()
    return paint(obj,name,color)

def box(name,loc,scale,color):
    bpy.ops.mesh.primitive_cube_add(size=2,location=loc)
    obj=bpy.context.object
    obj.scale=scale
    for polygon in obj.data.polygons: polygon.use_smooth=True
    return paint(obj,name,color)

# Blender's negative Y points towards the bow (glTF positive Z).
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from ship_hull import build as build_hull
build_hull(beam,ball,box,mesh)
# The sail artwork is baked into the GLB, with stitched linen and a hand-drawn insignia.
import numpy as np
res=768
vv,uu=np.mgrid[0:res,0:res]/(res-1)
im=np.empty((res,res,4),dtype=np.float32); im[:]=[.97,.927,.806,1]
linen=np.sin(uu*res*2.3)*.0025+np.sin(vv*res*2.46)*.0025
im[:,:,:3]+=(linen-.034*(np.sin(uu*math.pi*6)**4))[:,:,None]
def ink(mask,colour):
    im[mask,:3]=colour
def ellipse(x,y,rx,ry):
    return ((uu-x)/rx)**2+((vv-y)/ry)**2<1
def stroke(x0,y0,x1,y1,r):
    dx=x1-x0;dy=y1-y0;f=np.clip(((uu-x0)*dx+(vv-y0)*dy)/(dx*dx+dy*dy),0,1)
    return (uu-x0-f*dx)**2+(vv-y0-f*dy)**2<r*r
dark=[.16,.135,.12];ivory=[.98,.94,.82]
ink((np.minimum(uu,1-uu)<.011)|(np.minimum(vv,1-vv)<.012),[.70,.55,.34])
for k in range(1,6):
    ink((abs(uu-k/6)<.0009)&(np.sin(vv*349)>0),[.73,.63,.45])
for side in [-1,1]:
    x0=.5-.246*side;x1=.5+.246*side
    ink(stroke(x0,.28,x1,.68,.016),dark)
    for x,y in [(x0,.28),(x1,.68)]:
        for off in [-.013,.013]:ink(ellipse(x+off,y,.021,.025),dark)
    ink(stroke(x0,.28,x1,.68,.008),ivory)
    for x,y in [(x0,.28),(x1,.68)]:
        for off in [-.013,.013]:ink(ellipse(x+off,y,.014,.017),ivory)
ink(ellipse(.5,.481,.169,.181),dark);ink(ellipse(.5,.487,.153,.163),ivory)
ink((abs(uu-.5)<.083)&(vv>.291)&(vv<.395),dark)
for k in range(4):ink((abs(uu-(.441+k*.039))<.016)&(vv>.304)&(vv<.385),ivory)
for x in [.439,.561]:ink(ellipse(x,.491,.037,.046),dark)
ink(ellipse(.5,.435,.018,.027),dark)
ink(ellipse(.5,.630,.131,.098),dark);ink(ellipse(.5,.632,.122,.084),[.92,.70,.31])
ink((abs(uu-.5)<.13)&(vv>.607)&(vv<.630),[.74,.23,.13])
ink(ellipse(.5,.611,.187,.027),dark);ink(ellipse(.5,.615,.177,.016),[.92,.71,.36])
img=bpy.data.images.new('Painted linen and straw hat',width=res,height=res)
img.pixels.foreach_set(im.ravel());img.pack()
canvas_mat=bpy.data.materials.new('Sun-bleached painted canvas');canvas_mat.use_nodes=True
bsdf=canvas_mat.node_tree.nodes.get('Principled BSDF');bsdf.inputs['Roughness'].default_value=.93
node=canvas_mat.node_tree.nodes.new('ShaderNodeTexImage');node.image=img
coords=canvas_mat.node_tree.nodes.new('ShaderNodeUVMap');coords.uv_map='UVMap'
canvas_mat.node_tree.links.new(coords.outputs['UV'],node.inputs['Vector'])
canvas_mat.node_tree.links.new(node.outputs['Color'],bsdf.inputs['Base Color'])
for m,y,height in [(0,-.72,6.37),(1,1.72,4.91)]:
    beam('Mast',(0,y,1.2),(0,y,height),.095,'965e39',.065)
    bottom,top,width=(2.85,5.28,3.55) if not m else (3.03,4.54,2.32)
    def cloth(u,v):
        return ((u-.5)*width*(1-.2*v),y-.11-.68*math.sin(u*math.pi)*math.sin(v*math.pi)+.09*math.sin(u*math.pi),bottom+v*(top-bottom)-.12*math.sin(u*math.pi))
    for j in range(8):
        p=[cloth(u/12,(j+k)/8) for k in [0,1] for u in range(13)]
        panel=mesh('Canvas sail',p,[(i,i+1,i+14,i+13) for i in range(12)],('f3dfba' if m and j%3==0 else 'fff0cc'))
        if not m:
            panel.data.materials[0]=canvas_mat
            uv=panel.data.uv_layers.new(name='UVMap')
            for loop in panel.data.loops:
                vi=loop.vertex_index
                uv.data[loop.index].uv=(vi%13/12,(j+vi//13)/8)
    beam('Yardarm',(-width*.44,y-.11,top),(width*.44,y-.11,top),.063,'956541')
    for side in [-1,1]:
        beam('Standing rigging',(side*1.08,y+.55,1.3),(0,y,top+.19),.019,'836c50',sides=5)
        beam('Running rigging',(side*width*.39,y,top),(side*1.1,y-.45,1.3),.013,'988462',sides=5)
    mesh('Swallowtail pennant',[(0,y,height),(.88,y+.12,height-.04),(.65,y+.16,height-.2),(.84,y+.22,height-.34),(0,y,height-.32)],[(0,1,2,3,4)],'e36b46')
# Triangular headsail follows the forestay; cut its foot high above the carving.
head=Vector((0,-1.46,3.85));tack=Vector((0,-2.79,2.43));clew=Vector((.14,-1.20,2.72))
def jib(u,v):
    p=tack.lerp(clew,u).lerp(head,v)
    p.x+=.28*math.sin(math.pi*u)*(1-v)*math.sin(math.pi*(v+.1)*.9)
    return tuple(p)
for j in range(7):
    for i in range(7):
        u=i/7;v=j/7
        corners=[jib(u,v),jib(u+1/7,v),jib(u+1/7,v+1/7)]
        if j<6:corners.append(jib(u,v+1/7))
        mesh('Fore staysail',corners,[tuple(range(len(corners)))],'f7e6c4')
beam('Forestay',(0,-2.81,1.72),head,.018,'8a7254',sides=6)
ball('Lion mane',(0,-2.77,1.74),(.56,.32,.56),'e68c32')
ball('Lion face',(0,-3.05,1.76),(.51,.33,.51),'ffd158')
for side in [-1,1]:
    ball('Ear',(side*.41,-2.94,2.15),(.17,.15,.17),'ffcd57')
    ball('Eye',(side*.18,-3.344,1.85),(.084,.044,.105),'473e34')
    ball('Muzzle',(side*.1,-3.34,1.63),(.135,.065,.09),'fff0af')
ball('Nose',(0,-3.401,1.72),(.073,.034,.049),'694738')
for side in (-1,1):
    # Ivory crossed bones behind the orange mane.
    a=(side*.77,-2.76,1.04)
    b=(-side*.77,-2.76,2.48)
    beam('Figurehead crossbone',a,b,.10,'fff2ce')
    for x,y,z in [a,b]:
        for offset in [-.055,.055]:ball('Rounded bone end',(x+offset,y,z),(.115,.10,.13),'fff2ce')
# Crow's nest and raised observation rail.
beam('Crow nest',(0,-.72,5.29),(0,-.72,5.54),.20,'925b3a',.39,12)
for i in range(10):
    a=i*math.tau/10;b=(i+1)*math.tau/10
    p=(.36*math.cos(a),-.72+.36*math.sin(a))
    q=(.36*math.cos(b),-.72+.36*math.sin(b))
    beam('Nest stanchion',(*p,5.52),(*p,5.78),.021,'c48b52',sides=5)
    beam('Nest rail',(*p,5.78),(*q,5.78),.024,'cf995c',sides=5)
# Helm on the lawn, including the spindle and eight spokes.
box('Binnacle',(0,-1.54,1.47),(.12,.10,.22),'895c3d')
for i in range(8):
    a=i*math.tau/8;b=(i+1)*math.tau/8
    def wheel(t,r):return(r*math.cos(t),-1.56,1.87+r*math.sin(t))
    beam('Wheel spoke',(0,-1.56,1.87),wheel(a,.33),.023,'925e37',sides=6)
    beam('Wheel rim',wheel(a,.25),wheel(b,.25),.032,'dcaa58',sides=6)
# A second ivory topsail, with curved leather seams on the main canvas.
for j in range(6):
    u=j/6;v=(j+1)/6
    def topcloth(t,h):return ((t-.5)*(1.70-.35*h),-.72+.13*math.sin(t*math.pi),5.58+.62*h)
    mesh('Short topsail',[topcloth(u,0),topcloth(v,0),topcloth(v,1),topcloth(u,1)],[(0,1,2,3)],'f8e9ce')
beam('Top yard',(-.76,-.72,6.21),(.76,-.72,6.21),.046,'8f653f')
# A smiling figurehead with eyelids, catchlights, and rounded flame-shaped mane locks.
for side in [-1,1]:
    ball('Lion cheek',(side*.27,-3.292,1.63),(.116,.057,.080),'ffc26a')
    ball('Lion catchlight',(side*.178,-3.385,1.877),(.022,.012,.023),'fff5d0')
    beam('Lion brow',(side*.11,-3.31,1.994),(side*.242,-3.274,1.963),.026,'ad7732',.018,8)
    beam('Lion smile',(0,-3.39,1.575),(side*.12,-3.359,1.52),.015,'84542d',.013,8)
    beam('Lion smile',(side*.12,-3.359,1.52),(side*.20,-3.325,1.56),.014,'84542d',.012,8)
for k in range(12):
    a=k*math.tau/12
    lock=ball('Lion mane lock',(.57*math.cos(a),-2.87,1.73+.57*math.sin(a)),(.13,.15,.255),'ee9633' if k%2 else 'f8a540')
    lock.rotation_euler[1]=math.pi/2-a
# Group related parts into a handful of named, transform-baked meshes.
groups = {}
for obj in list(bpy.context.scene.objects):
    name=obj.name.lower()
    if any(key in name for key in ('lion','mane','bone','muzzle','nose','ear','eye')):
        group='Bow carving'
    elif any(key in name for key in ('mast','sail','yard','rigging','pennant','nest')):
        group='Rig and canvas'
    elif any(key in name for key in ('gallery','cabin')):
        group='Quarter gallery'
    else:
        group='Hull and deck'
    groups.setdefault(group,[]).append(obj)
for group,objects in groups.items():
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects:obj.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    bpy.ops.object.join()
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    bpy.context.object.name=group
bpy.ops.export_scene.gltf(filepath=str(Path(__file__).resolve().with_name('sunny.glb')),export_format='GLB',export_yup=True,export_materials='EXPORT',export_normals=True)



