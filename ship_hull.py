"""Shipwright's sections, deck furniture and stern gallery. Blender units, bow toward -Y."""
import math

def build(beam, ball, box, mesh):
    # Sections describe the actual keel depth, deck sheer and half-beam.
    stations = [(-2.85,.045,1.78),(-2.57,.57,1.63),(-2.13,1.07,1.47),
                (-1.55,1.38,1.32),(-.78,1.52,1.28),(.05,1.57,1.28),
                (.82,1.56,1.33),(1.47,1.48,1.49),(2.12,1.26,1.71),(2.57,.91,1.88)]
    levels = [(0,.035),(.09,.40),(.21,.68),(.34,.84),(.47,.94),
              (.56,.98),(.61,.99),(.68,1),(.75,1.01),(.81,1.01),(.91,1.0),(.96,1.0),(1,1.01)]
    colors = ['513227','704332','895039','a36543','9c603b','c79550',
              '733f31','a83c31','ffebc8','ae4133','e8b760','79432f']
    def point(st, level, side):
        y,w,deck=st
        t,flare=level
        keel=-.48+.34*(abs(y)/2.85)**3
        rake=.71*(-y/2.85)**3 if y<0 else -.58*(y/2.57)**3
        return (side*w*flare,y+rake*(1-t),keel+(deck-keel)*t)
    for s in [-1,1]:
        for j,(lower,upper) in enumerate(zip(levels,levels[1:])):
            vertices=[point(st,level,s) for st in stations for level in (lower,upper)]
            faces=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(stations)-1)]
            mesh('Carvel planking',vertices,[f if s==1 else f[::-1] for f in faces],colors[j])
        for i,(a,b) in enumerate(zip(stations,stations[1:])):
            p,q=point(a,levels[-1],s),point(b,levels[-1],s)
            beam('Gunwale',p,q,.063,'f4c780')
            pa=(*p[:2],p[2]+.25);pb=(*q[:2],q[2]+.25)
            beam('Rail',pa,pb,.04,'cb9658')
            beam('Stanchion',p,pa,.035,'895831')
            mesh('Deck planks',[(0,a[0],a[2]),p,q,(0,b[0],b[2])],[(0,1,2,3) if s==1 else (3,2,1,0)],'dba974')
    # Close the keel and carry each timber course across the transom.
    for a,b in zip(stations,stations[1:]):
        mesh('Keel shoe',[point(a,levels[0],-1),point(b,levels[0],-1),
                          point(b,levels[0],1),point(a,levels[0],1)],[(0,1,2,3)],'533729')
    for st in (stations[0],stations[-1]):
        for j,(low,high) in enumerate(zip(levels,levels[1:])):
            mesh('Transom timber',[point(st,low,-1),point(st,high,-1),point(st,high,1),point(st,low,1)],
                 [(0,1,2,3)],colors[j])
    beam('Stern vent collar',(0,2.05,.87),(0,2.59,.87),.51,'805335',.45,sides=20)
    for y,r,col in [(2.60,.45,'885635'),(2.65,.39,'d5ab64'),(2.67,.31,'483e38'),(2.69,.23,'6b6760')]:
        beam('Stern propulsion housing',(0,2.53,.87),(0,y,.87),r,col,sides=20)
    for ang in range(8):
        t=math.tau*ang/8
        beam('Stern vent spoke',(0,2.70,.87),(.22*math.cos(t),2.70,.87+.22*math.sin(t)),.017,'413f3b',sides=5)
    # The broad stern gallery grows from the rising afterbody, following a rounded transom.
    for i in range(14):
        a,b=[-math.pi*.56+j*math.pi*1.12/14 for j in (i,i+1)]
        def gallery(t,z,r):return (1.18*r*math.sin(t),1.68+.87*r*math.cos(t),z)
        for bottom,top,r,rr,color in [(1.66,1.82,1,1.07,'7a4631'),(1.82,1.91,1.07,1.1,'eab86a'),
             (1.91,2.35,1.02,1,'f3d9a1'),(2.35,2.44,1,1.07,'b67d45'),
             (2.44,2.69,1.10,.89,'bd4034' if i%2==0 else 'ffebcc'),
             (2.69,2.76,.89,.73,'bd4034' if i%2==0 else 'ffebcc')]:
            mesh('Quarter gallery', [gallery(t,z,f) for t,z,f in [(a,bottom,r),(b,bottom,r),(b,top,rr),(a,top,rr)]],[(0,3,2,1)],color)
        if 0<i<13:
            mesh('Gallery light',[gallery(t,z,1.033) for t,z in [(a+.018,1.97),(b-.018,1.97),(b-.028,2.26),((a+b)/2,2.32),(a+.028,2.26)]],[(4,3,2,1,0)],'386c72')
        beam('Gallery post',gallery(a,1.91,1.045),gallery(a,2.39,1.025),.036,'906039')
    mesh('Gallery ceiling', [gallery(-math.pi*.56+j*math.pi*1.12/14,2.758,.74) for j in range(15)],[tuple(reversed(range(15)))],'a6744b')
    box('Cabin forward bulkhead',(0,1.58,2.08),(1.09,.08,.34),'e8c490')
    for x in [-.74,-.38,.38,.74]:box('Cabin forward light',(x,1.49,2.08),(.125,.025,.16),'397078')
    for s in [-1,1]:
        x=s*1.57
        for off,r,col in [(.02,.46,'563e32'),(.06,.42,'eabe6a'),(.085,.355,'a63f34'),(.105,.265,'ebd5a2')]:
            beam('Soldier Dock', (s*1.47,.13,.81),(x+s*off,.13,.81),r,col,sides=28)
        for p,q in [((-.085,.1),(0,.17)),((0,.17),(0,-.15)),((-.09,-.15),(.09,-.15))]:
            beam('Dock numeral one',(x+s*.115,.13+p[0],.81+p[1]),(x+s*.115,.13+q[0],.81+q[1]),.029,'633e32',sides=6)
        for y,w,r in [(-1.4,1.38,.16),(-.76,1.51,.14),(.85,1.54,.15),(1.53,1.44,.15)]:
            for off,rad,col in [(0,r,'eac381'),(.025,r*.68,'33474a')]:
                beam('Inset port',(s*(w-.11),y,.85),(s*(w+.08+off),y,.85),rad,col,sides=16)
        # Paw pads and toes sit flush on the bow cheek.
        beam('Anchor shank',(s*1.18,-2.10,1.23),(s*1.20,-2.05,1.60),.042,'806336')
        ball('Anchor paw pad',(s*1.22,-2.08,1.18),(.09,.215,.15),'b27b39')
        ball('Anchor palm',(s*1.29,-2.08,1.18),(.055,.135,.09),'644637')
        for j in [-1,0,1]:
            y=-2.08+j*.16
            z=1.40-abs(j)*.06
            ball('Anchor toe',(s*1.22,y,z),(.087,.078,.094),'cc9648')
            ball('Anchor toe pad',(s*1.29,y,z),(.041,.045,.055),'715039')
    box('Lawn edging',(0,-.42,1.295),(1.13,1.04,.025),'d2ad6a')
    box('Grass lawn',(0,-.42,1.323),(1.08,1,.021),'70a24f')
    # Curved chute with rolled red edges extends from the quarterdeck to the lawn.
    for j in range(10):
        def slide(k,x):
            t=k/10
            return (.68+x+.13*math.sin(math.pi*t),1.52-1.25*t,1.38+.96*(1-t*t*(3-2*t)))
        mesh('Slide bed',[slide(j,-.145),slide(j+1,-.145),slide(j+1,.145),slide(j,.145)],[(0,1,2,3)],'e7af59')
        for x in [-.145,.145]:beam('Slide edge',slide(j,x),slide(j+1,x),.037,'b34b39')
    for y in [-.26,.18]:
        beam('Swing davit',(-1.14,y,1.37),(-1.14,y,2.30),.035,'865a37')
        beam('Swing rope',(-1.13,y,2.28),(-.93,y,1.57),.014,'997b57')
    beam('Swing crossbar',(-1.14,-.32,2.30),(-1.14,.24,2.30),.045,'af7846')
    box('Swing seat',(-.93,-.04,1.56),(.115,.265,.03),'ca9351')




