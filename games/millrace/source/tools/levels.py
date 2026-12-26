# Millrace. Produced by Jack Orville Rose Jr. The five workshops.
from arch import *
def bay(L,x,z,yaw=0): # the build bay where your machine comes together
    k=L.k
    with k.at(x,0,z,yaw):
        k.box((0,.02,0),(4.6,.04,3.4),'chequer',b=.01); [k.box((a*2.38,.021,0),(.16,.045,3.4),'hazard',b=.004) for a in(-1,1)]; [k.box((0,.0205,a*1.78),(4.92,.044,.16),'hazard',b=.004) for a in(-1,1)]
        for a in(-1,1): k.box((a*1.15,.13,0),(.34,.20,2.6),'paint',OCHRE,b=.02)
        L.bay=[*np.round(k.w(A(0,.24,0)),3).tolist(),yaw]
def l1(): # the Machine Hall, a spring morning
    L=Level('hall',sun=dict(d=[.42,.62,.66],c=[1,.86,.66],e=5.2),world=dict(z=[.30,.47,.86],h=[.78,.86,.95],e=1.7)); k=L.k; W,Z0,Z1=20,-11,11; H=6.2; dd=(1.25,'soot',(.75,.72,.70))
    k.box((0,-.1,4),(40.6,.2,14.6),'worn',(.80,.76,.72),b=0); L.floors.append([-20.3,20.3,-11.3,11.3,0]); k.box((0,-.1,-7.15),(40.6,.2,7.7),'plank',(.62,.50,.40),b=0,turn=True); k.box((0,.004,-3.28),(40,.012,.24),'steel',b=0)
    wins=[(2.7+i*4.95,3.0,1.35,5.35,'win') for i in range(8)]; wall(L,-20.2,Z1+.2,20.2,Z1+.2,0,H,.42,'brick',wins,dado=dd); wall(L,20.2,Z1+.2,20.2,Z0-.2,0,H,.42,'brick',[(3.9,3.0,1.35,5.35,'win'),(10.0,3.0,1.35,5.35,'win')],dado=dd); wall(L,-20.2,Z0-.2,-20.2,Z1+.2,0,H,.42,'brick',[(14.0,3.4,0,3.6,'gate')],dado=dd); wall(L,20.2,Z0-.2,-20.2,Z0-.2,0,H+.6,.42,'brick',[(5.5+i*7.35,2.4,4.4,6.0,'win') for i in range(5)],dado=dd)
    for i in range(9): x=-20+i*5; k.box((x if abs(x)<19 else x*.985,H/2,Z1-.10),(.55,H,.28),'brick',b=0) if 0<i<8 else None
    # big sliding gate at the west end
    with k.at(-20.0,0,.0+3.0,np.pi/2):
        k.box((0,1.8,-.05),(3.6,3.6,.12),'green',b=.01); [k.box((a,1.8,.04),(.14,3.6,.07),'paint',DGREEN) for a in(-1.7,0,1.7)]; [k.box((0,y,.04),(3.6,.14,.07),'paint',DGREEN) for y in(.1,1.8,3.5)]; k.rod((-1.6,.2,.06),(-.1,1.7,.06),.10,'paint',DGREEN,d=.05); k.rod((1.6,.2,.06),(.1,1.7,.06),.10,'paint',DGREEN,d=.05); k.ibeam((-2.4,3.85,.05),(2.4,3.85,.05),.1,.16,.014,'iron'); k.solid((0,1.8,0),(3.8,3.6,.3))
    # partition behind the hall: three rooms under a gallery
    wall(L,-20,-3.4,20,-3.4,0,3.3,.24,'brick',[(5.5,2.52,0,2.72,'door'),(17.5,2.52,0,2.72,'door'),(31.5,2.52,0,2.72,'door'),(11.2,2.6,1.1,2.5,'win'),(24.4,2.6,1.1,2.5,'win')],dado=dd); wall(L,-8,-11,-8,-3.5,0,3.3,.24,'plaster',tint=(.95,.9,.8)); wall(L,6,-11,6,-3.5,0,3.3,.24,'plaster',tint=(.95,.9,.8))
    L.door(-14.5,-3.4,0,'gears',1,'Tool store'); L.door(-2.5,-3.4,0,'balance',1,'Pattern shop'); L.door(11.5,-3.4,0,'pipes',1,'Gear room')
    # gallery and foreman's office
    deck(L,-20,20,-11,-3.28,3.6,'plank',(.62,.52,.42)); rail(L,[(-20,3.6,-3.36),(14.2,3.6,-3.36)],1.0); stairs(L,16.6,2.9,0,1.8,3.6,6.18); rail(L,[(15.6,3.6,-3.36),(15.6,3.6,-3.36+.01)],1.0) if False else None
    for sx in(14.45,18.75): k.box((sx,4.7,-3.45),(.14,2.2,.14),'paint',OCHRE)
    L.door(16.6,-3.55,0,'gears',2,'Gallery gate',w=2.0,h=2.3,y=3.6,kind='gate'); rail(L,[(14.4,3.6,-3.36),(14.42,3.6,-3.36)],1.0) if False else None; rail(L,[(18.9,3.6,-3.36),(20,3.6,-3.36)],1.0)
    wall(L,-20,-6.4,-6,-6.4,3.6,6.1,.12,'plank',[(2.4,2.6,4.6,5.9,'winwood'),(6.0,2.6,4.6,5.9,'winwood'),(10.6,2.42,3.6,5.95,'door')],tint=(.45,.55,.45)); wall(L,-6,-6.4,-6,-11,3.6,6.1,.12,'plank',[(2.3,2.4,4.6,5.9,'winwood')],tint=(.45,.55,.45)); L.door(-9.4,-6.4,0,'balance',2,"Foreman's office",w=2.1,h=2.2,y=3.6)
    # roof: iron columns carry a saw tooth roof, glazed to the sun
    for i in range(1,8): column(L,-20+i*5,3.6,H-.3)
    for i in range(9): x=-20+i*5; truss(k,(x,H,-11),(x,H,11),.9,12); 
    k.ibeam((-20,H-.18,3.6),(20,H-.18,3.6),.22,.36,.022,'paint',DGREEN)
    for j,(a,b) in enumerate(((11.2,3.7),(3.7,-3.8),(-3.8,-11.3))): # each tooth: tall glazed face to the south, boarded slope behind
        y=H+.95; t=2.2; zf=a-.4; 
        for i in range(8):
            x0=-20+i*5; L.g.quad((x0+.1,y+.3,zf),(4.8,0,0),(0,t-.5,-.5),'plaster',uvo=(x0,j*3)); 
            for q in range(6): xx=x0+.1+q*.96; k.rod((xx,y+.3,zf),(xx,y+t-.2,zf-.5),.035,'paint',BLACK,d=.05)
            for q in(.33,.66): k.rod((x0,y+.3+(t-.5)*q,zf-.5*q),(x0+5,y+.3+(t-.5)*q,zf-.5*q),.03,'paint',BLACK)
        k.box((0,y+.15,zf),(40.4,.3,.16),'weather',(.6,.55,.5),b=0); P=A(-20.2,y+t-.15,zf-.45); Q=A(0,y+.02-(y+t-.15),(b-.4)-(zf-.45)); k.quad(P+A(0,0,0),Q,A(40.4,0,0),'weather',(.72,.66,.58)); k.quad(P+A(0,.12,0),A(40.4,0,0),Q,'corr')
        for i in range(17): xx=-20+i*2.5; k.rod(P+A(xx+20.2,-.09,0),P+Q+A(xx+20.2,-.09,0),.10,'beam',(.7,.62,.55),d=.16)
        for q in(.25,.5,.75): k.rod(P+Q*q+A(0,-.22,0),P+Q*q+A(40.4,-.22,0),.12,'beam',(.6,.52,.45),d=.10)
    for s in(-1,1): 
        for a,b in((11.2,3.7),(3.7,-3.8),(-3.8,-11.3)): k.extrude([(-(a-.4),H+.9),(-(b-.4),H+.9),(-(a-.85),H+3.1),(-(a-.4),H+1.2)] if s<0 else [((a-.4),H+.9),((b-.4),H+.9),((a-.85),H+3.1),((a-.4),H+1.2)],(s*20.2-(.1 if s<0 else -.1),0,0),(0,0,-1) if s<0 else (0,0,1),(0,1,0),.2,'brick',den=.7)
        wall(L,s*20.2,-11,s*20.2,11,H,H+.95,.3,'brick',solid=False)
    wall(L,-20.2,11.1,20.2,11.1,H,H+1.2,.3,'brick',solid=False); wall(L,20.2,-11.2,-20.2,-11.2,H+.55,H+1.2,.3,'brick',solid=False)
    # line shaft, pulleys and belts
    y=5.25; k.cyl((-19.5,y,6.6),(19.5,y,6.6),.045,'steel'); 
    for i in range(1,8): x=-20+i*5; k.box((x,y+.35,6.6),(.16,.9,.10),'paint',DGREEN); k.box((x,y,6.6),(.16,.22,.26),'paint',DGREEN,b=.03); k.ibeam((x,H-.1,3.6),(x,H-.1,11),.14,.24,.016,'paint',DGREEN)
    M=[(-12.6,.0,GREEN),(-6.4,.0,GREEN),(1.8,.0,GREEN)]
    for i,(x,yw,t) in enumerate(M): q=lathe_m(L,x,7.6,0,t); pulley(k,(q[0],y,6.6),(1,0,0),.34); belt(k,(q[0],y,6.6),(q[0],1.10,7.6),.34,.17,(1,0,0))
    for x in(8.4,10.2,12.0): drillpress(L,x,9.2,np.pi,BLUE); pulley(k,(x,y,6.6),(1,0,0),.24)
    pulley(k,(-1.7,y,6.6),(1,0,0),.62,.2); f=Kit('pul'); L.anim.append(dict(part='shaftglint',p=[0,0,0],axis=[1,0,0],speed=0)) if False else None
    flywheel(L,-13.2,1.1,0,1.5)
    bay(L,3.2,2.2)
    for x,s in((15.6,5),(18.3,4)): pass
    bench(L,18.9,8.2,-np.pi/2,3.0,stuff=4); bench(L,-18.6,8.7,np.pi/2,2.8,stuff=4); bench(L,-2.2,10.2,np.pi,2.6,stuff=4); bench(L,5.4,10.2,np.pi,2.4,stuff=3); bench(L,-4.8,-2.6,0,2.4,stuff=4,vise=False)
    L.prop('toolchest',0.2,-2.8,0,0,.048,(.85,.8,.5)); L.prop('chalkboard',6.8,-2.4,0,-.4,.045,(.9,1.6,.5)); L.prop('utility',8.6,-3.0,0,0,.055,(.5,1.1,.4)); L.prop('generator',18.6,-1.0,0,1.57,.055,(.7,.7,1)); L.prop('cart',9.2,4.4,0,.5,.036,(1.1,.85,.7)); L.prop('spinning',-18.9,-2.2,0,1.2,.04,(.6,.9,.9))
    crate_stack(L,-7.6,10.2,3); crate_stack(L,-19.0,5.7,2,3); crate_stack(L,14.6,10.1,3,5); crate_stack(L,13.3,-2.5,2,6); drum(L,16.0,9.9,BLUE); drum(L,16.7,10.2,RED); drum(L,-9.0,10.3,BLUE); drum(L,-6.3,10.3,OCHRE)
    for x,z in((7.6,1.2),(7.9,1.9),(7.5,1.6)): L.prop('tyre',x,z,.0 if z>1.8 else .16*(z<1.5),x,.045)
    k.solid((7.7,.3,1.6),(1.1,.6,1.2)); L.prop('lpg',5.4,-2.7,0,0,.05,(.42,.65,.42)); L.prop('lpg',5.95,-2.75,0,1,.05,(.42,.65,.42)); L.prop('wallclock',2.15,-3.26,2.05,0,.05); L.prop('powerbox',-9.6,-3.1,1.2,0,.045); L.prop('stool',-1.4,9.0,0,.4,.034,(.4,.5,.4)); L.prop('stool',4.4,9.2,0,1.4,.034,(.4,.5,.4)); L.prop('broom',19.6,3.8,0,-1.57,.035); L.prop('bucket',19.4,4.4,0,0,.034)
    k.pipe([(-19.9,3.1,-3.1),(12.6,3.1,-3.1),(12.6,5.8,-3.1)],.07,'paint',RED); k.pipe([(-19.9,2.85,-3.12),(1.4,2.85,-3.12),(1.4,.1,-3.12)],.045,'brass',COPPER); [valve(k,(x,2.85,-3.1),(0,0,1),.11) for x in(-11.8,-1)]
    for x in(-15,-5,5,15): L.lamp(x,4.1,7.6,H,75); L.lamp(x,4.1,.6,H,60)
    # tool store
    [shelfrack(L,x,-10.55,0) for x in(-18.4,-15.9,-13.4)]; shelfrack(L,-9.0,-10.0+1.6,np.pi/2+np.pi,2.0); bench(L,-19.3,-6.6,np.pi/2,2.4,stuff=4); L.prop('drawers',-10.4,-10.4,0,0,.04,(1.5,1,.9)); L.lamp(-14.5,2.55,-7.4,3.3,34); L.prop('radio',-10.5,-10.4,.98,.2,.034)
    # pattern shop: timber and saws
    bench(L,-6.8,-9.9,0,2.6,top='plank',stuff=4); bench(L,3.0,-9.9,0,3.0,top='plank',stuff=3); r=k.rng
    for i in range(7): k.box((5.3-.13*i,1.25+.05*(i%2),-6.6-.05*i),(.05,2.5-.2*(i%3),.26+.05*(i%2)),'plank',(.9,.75,.55)) if False else None
    for i in range(6): 
        with k.at(5.55-.10*i,0,-5.6-.02*i,0,0,.10): k.box((0,1.3,0),(.045,2.6,.24+.04*(i%3)),'oak',(.95,.8,.6),b=.004)
    for i in range(4): 
        for j in range(5-i): k.box((-6.9+.29*j+.14*i,.14+.17*i,-5.0),(.25,.15,2.0),'beam',(1,.85,.65),b=.008)
    k.solid((-6.3,.4,-5.0),(1.5,.8,2.0)); k.gear((-.8,2.0,-10.82),(0,0,1),.62,28,.08,'oak',(.85,.62,.4),spokes=6); k.gear((-2.5,1.8,-10.82),(0,0,1),.40,18,.08,'oak',(.95,.7,.45)); L.prop('sidetable',4.6,-4.4,0,0,.04,(.6,.7,.6)); L.prop('mantel',4.6,-4.4,.71,0,.034); L.lamp(-1,2.55,-7.4,3.3,34)
    # gear room
    for i,(x,yy,rr,t) in enumerate(((8.6,1.75,.85,34),(10.24,1.75,.79,31),(11.6,2.3,.68,27),(13.1,1.9,.88,35),(14.6,2.35,.62,25))): k.gear((x,yy,-10.80),(0,0,1),rr,t,.09,['brass','iron','brass','iron','brass'][i],[(1,1,1),IRON,(1,.8,.7),IRON,(1,1,1)][i],spokes=6)
    [shelfrack(L,19.4,z,-np.pi/2,2.0) for z in(-9.4,-7.0)]; bench(L,8.0,-5.6,np.pi/2,2.4,stuff=4); L.prop('oldcrate',16.4,-10.1,0,.1,.055,(.9,.35,.6)); [k.gear((17+.02*i,.10+.13*i,-5.0),(0,1,0),.5-.06*i,22-2*i,.10,'iron',IRON) for i in range(4)]; k.solid((17,.3,-5),(1,.6,1)); L.lamp(12.6,2.55,-7.4,3.3,34)
    # upstairs
    with k.at(0,3.6,0):
        bench(L,2.6,-10.3,0,2.6,stuff=3); crate_stack(L,6.4,-10.2,2); crate_stack(L,8.6,-10.3,1); crate_stack(L,13.0,-10.2,2,4); shelfrack(L,18.6,-10.6,0); L.prop('spinning',-2.6,-9.6,0,2.2,.04,(.6,.9,.9)); L.prop('chalkboard',-4.6,-7.4,0,2.0,.045,(.5,1.6,.9)); [L.prop('tyre',-1.2,-10.2,.18*i,i,.045) for i in range(3)]; k.solid((-1.2,.3,-10.2),(.7,.6,.7))
        bench(L,-17.2,-10.3,0,2.4,stuff=2,vise=False); L.prop('desklamp',-16.6,-10.4,.86,.4,.030); L.prop('armchair',-17.0,-8.9,0,2.9,.034,(.8,1,.7)); L.prop('grandclock',-19.7,-7.6,.72,np.pi/2,.040,pitch=-1.5708); L.prop('bookshelf',-13.2,-10.7,0,0,.034,(1.4,2.1,.6)); L.prop('drawers',-10.8,-10.4,0,0,.04,(1.5,1,.9)); L.prop('radio',-11.1,-10.4,.98,.3,.034); L.prop('teapot',-10.4,-10.3,.98,1,.034); L.prop('sidetable',-19.3,-9.6,0,0,.04,(.7,.7,.6)); L.prop('oillamp',-19.3,-9.6,.71,0,.034)
        L.lamp(-13,2.0,-8.6,2.5,30); 
    L.lamp(2,5.55,-7,H,40); L.lamp(11,5.55,-7,H,40)
    # what there is to find: zone 0 hall, 1 2 3 rooms, 4 gallery, 5 office
    L.part(-18.9,1.0,3.2,0); L.part(7.2,.9,9.4,0); L.part(19.2,.1,-1.9,0); plinth(L,-18.9,3.2); plinth(L,7.0,7.0) ; L.parts[1]=[7.0,.95,7.0,0]
    L.part(-17.2,1.0,-8.6,1); L.part(-11.2,1.0,-8.8,1); L.part(-4.6,1.0,-8.0,2); L.part(1.4,1.0,-6.0,2); L.part(8.6,1.0,-8.6,3); L.part(15.4,1.0,-7.8,3); [plinth(L,p[0],p[2]) for p in L.parts[3:9]]
    with k.at(0,3.6,0): plinth(L,10.8,-8.6); plinth(L,-12.0,-8.2); plinth(L,-15.4,-8.2)
    L.part(10.8,4.6,-8.6,4); L.part(-12.0,4.6,-8.2,5); L.part(-15.4,4.6,-8.2,5); L.parts[2]=[17.6,.95,.8,0]; plinth(L,17.6,.8) if False else None; L.parts[2]=[11.6,.95,6.2,0]; plinth(L,11.6,6.2)
    L.spawn=[-17.6,0,1.6,np.pi/2]; L.birds=[[[-16,4.6],[-8,4.4],[-1,5.0],[-8,-1.4]],[[6.5,4.6],[14,5.6],[14.2,1.0],[7,-.8]],[[-2,-8,3.6],[9,-6,3.6],[13,-8,3.6],[2,-6,3.6]]]
    L.caps=[[-10,0,4.4],[0,0,6],[5.6,0,8.6],[14,0,7.8],[19,0,3.4],[-3,0,-1.2],[-13,0,-9],[2,0,-9],[13,0,-9],[4,3.6,-5]]; L.notes=[[-15.9,0,4.4],[-1.0,3.6,-4.4],[4.0,0,-1.6]]
    L.zones=[[-20,-3.4,20,11.4,0],[-20,-11,-8,-3.4,1],[-8,-11,6,-3.4,2],[6,-11,20,-3.4,3]]
    return L
def l2(): # the Winding House: a water power hall at noon in summer
    L=Level('wind',sun=dict(d=[.30,.80,.52],c=[1,.93,.80],e=5.6),world=dict(z=[.28,.46,.90],h=[.80,.88,.96],e=1.6),lamps=(1,.80,.55)); k=L.k; W=22; Z=8.4; H=8.2; dd=(1.5,'tile',(.10,.34,.36)); T=(.96,.95,.90)
    k.box((0,-.1,0),(44.6,.2,17.4),'quarry',(.95,.9,.85),b=0); L.floors.append([-22.3,22.3,-8.7,8.7,0]); [k.box((0,.003,z),(28,.010,.30),'stain',(.35,.38,.36),b=0) for z in(-3.9,3.9)]
    wall(L,-22.2,Z+.2,22.2,Z+.2,0,H,.5,'tile',[(5.0+i*5.36,3.0,1.6,6.9,'winwhite') for i in range(7)],tint=T,dado=dd); wall(L,22.2,-Z-.2,-22.2,-Z-.2,0,H,.5,'tile',[(9.6+i*5.0,2.6,4.6,7.3,'winwhite') for i in range(6)],tint=T,dado=dd); wall(L,22.2,Z+.2,22.2,-Z-.2,0,H,.5,'tile',[(4.6,3.0,0,3.4,'gate'),(12.5,2.4,4.6,7.2,'winwhite')],tint=T,dado=dd); wall(L,-22.2,-Z-.2,-22.2,Z+.2,0,H,.5,'tile',[(4.4,2.2,1.4,2.9,'winwhite'),(13,2.2,1.4,2.9,'winwhite'),(4.4,2.6,4.6,7.2,'winwhite'),(13,2.6,4.6,7.2,'winwhite')] if False else [(4.4,2.6,4.6,7.2,'winwhite'),(13,2.6,4.6,7.2,'winwhite')],tint=T,dado=dd)
    for i in range(8): x=-19.9+i*5.36+.22-2.7; [k.box((x,H/2,s*(Z-.10)),(.5,H,.34),'tile',(.10,.34,.36),b=0) for s in(1,)] if -21<x<21 else None
    k.box((0,H-.35,Z-.12),(44,.7,.36),'plaster',CREAM,b=.02); k.box((0,H-.35,-Z+.12),(44,.7,.36),'plaster',CREAM,b=.02)
    with k.at(22.0,0,3.9,-np.pi/2): k.box((0,1.7,-.06),(3.2,3.4,.12),'oak',(.55,.35,.22),b=.02); [k.box((a,b,.02),(1.2,1.2,.05),'oak',(.45,.28,.18),b=.02) for a in(-.78,.78) for b in(.9,2.4)]; k.box((0,1.7,.02),(.05,3.4,.05),'brass'); k.solid((0,1.7,0),(3.4,3.4,.4))
    # end blocks and the gallery
    wall(L,-14,Z,-14,-Z,0,3.3,.3,'tile',[(4.2,2.52,0,2.72,'door'),(12.6,2.52,0,2.72,'door')],tint=T,dado=dd); wall(L,-22,0,-14,0,0,3.3,.25,'tile',tint=T); wall(L,14,-Z,14,1.4,0,3.3,.3,'tile',[(5.4,2.52,0,2.72,'door')],tint=T,dado=dd); wall(L,14,1.4,22,1.4,0,3.3,.3,'tile',tint=T,dado=dd)
    L.door(-14,4.2,np.pi/2,'circuit',1,'Battery room'); L.door(-14,-4.2,np.pi/2,'magnets',1,'Coil store'); L.door(14,-3.0,-np.pi/2,'circuit',2,'Transformer cell')
    deck(L,-22,-13.85,-8.4,8.4,3.6,'quarry',(.8,.8,.75),axis='x'); deck(L,13.85,22,-8.4,1.55,3.6,'quarry',(.8,.8,.75),axis='x'); deck(L,-14,14,-8.4,-5.2,3.6,'chequer',(1,1,1),axis='x',th=.05); [column(L,x,-5.5,3.3,r=.10,tint=TEAL) for x in(-9.4,-4.7,0,4.7,9.4)]
    rail(L,[(-13.85,3.6,-5.25),(13.85,3.6,-5.25)],1.05,'brass'); rail(L,[(-13.9,3.6,-5.25),(-13.9,3.6,8.4)],1.05,'brass') if False else None; rail(L,[(13.9,3.6,-5.25),(13.9,3.6,1.5)],1.05,'brass'); rail(L,[(13.9,3.6,1.5),(17.6,3.6,1.5)],1.05,'brass')
    stairs(L,18.7,7.6,0,1.8,3.6,6.0); L.door(18.7,1.35,0,'magnets',2,'Gallery gate',w=2.0,h=2.2,y=3.6,kind='gate'); rail(L,[(20.3,3.6,1.5),(22,3.6,1.5)],1.05,'brass')
    wall(L,-14,8.4,-14,-8.4,3.6,H,.16,'oak',[(3,2.8,4.7,6.6,'winwood'),(6.6,2.8,4.7,6.6,'winwood'),(10.2,2.8,4.7,6.6,'winwood'),(14.9,2.42,3.6,6.1,'door')],tint=(.55,.38,.26)); L.door(-14,-6.5,np.pi/2,'circuit',3,'Control room',w=2.1,h=2.2,y=3.6)
    # turbine generators, crane, coils
    for x in(-8.6,0,8.6): generator(L,x,.35,0,TEAL,.98)
    for z in(-Z+.75,Z-.75): k.ibeam((-22,6.5,z),(22,6.5,z),.24,.42,.024,'paint',OCHRE); [k.box((x,6.1,z+(.38 if z>0 else -.38)*1),(.3,.6,.5),'paint',OCHRE,b=.02) for x in(-19,-13,-7.8,-2.4,3,8.4,13.8,19)]
    for x in(4.2,5.6): k.ibeam((x,7.0,-Z+.75),(x,7.0,Z-.75),.26,.56,.026,'paint',OCHRE)
    k.box((4.9,7.45,1.2),(1.7,.5,1.1),'paint',OCHRE,b=.03); k.cyl((4.4,7.6,.8),(5.4,7.6,.8),.24,'steel'); [k.cyl((4.9+a,7.3,1.2),(4.9+a,4.4,1.2),.016,'steel') for a in(-.12,.12)]; k.box((4.9,4.25,1.2),(.42,.44,.22),'paint',RED,b=.05); k.tube([(4.9,4.05,1.2),(4.9,3.85,1.2),(5.03,3.74,1.2),(4.95,3.62,1.2),(4.82,3.68,1.2)],.035,'steel')
    for i in range(9): x=-22+i*5.5; truss(k,(x,H,-Z),(x,H,Z),.5,12,rise=2.0,tint=CREAM)
    for s in(-1,1): 
        a,b=A(-22.2,H+.55,s*(Z+.3)),A(-22.2,H+2.25,s*1.5); q=b-a; (k.quad(a,q,A(44.4,0,0),'weather',(.95,.9,.82)) if s>0 else k.quad(a,A(44.4,0,0),q,'weather',(.95,.9,.82))) ; (k.quad(a+A(0,.12,0),A(44.4,0,0),q,'slate') if s>0 else k.quad(a+A(0,.12,0),q,A(44.4,0,0),'slate'))
        for i in range(12): L.g.quad((-22+i*3.68,H+2.3,s*1.5),(3.6,0,0),(0,.75,-s*1.5),'plaster',uvo=(i*3,s)); k.rod((-22+i*3.68,H+2.3,s*1.5),(-22+i*3.68,H+3.05,0),.06,'paint',CREAM)
        for q2 in(.25,.5,.75): k.rod(a+q*q2+A(0,-.12,0),a+q*q2+A(44.4,-.12,0),.12,'beam',(.8,.7,.6),d=.16)
    for s in(-1,1): k.extrude([(-Z-.2,H),(Z+.2,H),(Z+.2,H+.6),(1.5,H+2.3),(0,H+3.05),(-1.5,H+2.3),(-Z-.2,H+.6)],(s*22.2-(.12 if s>0 else -.12),0,0),(0,0,-1) if s<0 else (0,0,1),(0,1,0),.24,'plaster',CREAM,den=.8)
    board(L,-4.6,-8.05,0,5.4,2.3,3.6+.25,n=6) if False else None
    with k.at(0,3.6,0): board(L,-4.8,-7.95,0,5.6,2.2,.35,6); board(L,4.6,-7.95,0,5.6,2.2,.35,6); L.prop('stool',-1.2,-6.6,0,1,.034,(.4,.5,.4)); L.prop('clipboard',0,-7.9,1.0,.4,.03) if False else None
    for x,z in((-12.2,6.9),(12.0,6.9)): coil(L,x,z,3.0,.46)
    k.pipe([(-13.8,3.0,-7.9),(13.8,3.0,-7.9)],.05,'brass',COPPER); k.pipe([(-13.8,2.75,-7.95),(13.8,2.75,-7.95)],.05,'brass',COPPER)
    for x in(-10.6,-2.8,5.2): k.box((x,1.0,-7.9),(1.5,2.0,.7),'paint',GREY,b=.02); [k.box((x+a,1.0,-7.53),(.70,1.9,.03),'paint',GREY,b=.01) for a in(-.36,.36)]; gauge(k,(x-.36,1.6,-7.51),(0,0,1),.11); gauge(k,(x+.36,1.6,-7.51),(0,0,1),.11); k.solid((x,1,-7.9),(1.6,2,.8))
    bay(L,-.2,5.9); L.bay[0]=-4.3; k_=None
    for x in(-17,17): L.lamp(x,2.75,-4.2,3.3,34,shade=WHITE); 
    L.lamp(-17.6,2.75,4.4,3.3,34,shade=WHITE); [L.lamp(x,5.6,.2,H+1.5,60,.30,shade=WHITE) for x in(-11.8,-4.3,4.3,12)]; [L.lamp(x,2.9,-6.8,3.45,18,shade=WHITE) for x in(-7,2.2,8)]
    # battery room
    for i in range(3):
        z=1.4+i*2.6; x=-20.6; k.box((x,.45,z),(1.5,.9,1.6),'oak',(.6,.42,.28),b=.01); k.solid((x,.7,z),(1.6,1.4,1.7))
        for a in range(4): 
            for b in range(4): k.box((x-.54+.36*a,1.12,z-.57+.38*b),(.30,.44,.32),'paint',(.10,.12,.11) if (a+b)%2 else (.12,.18,.16),b=.02); k.cyl((x-.54+.36*a-.07,1.34,z-.57+.38*b),(x-.54+.36*a-.07,1.40,z-.57+.38*b),.02,'brass',(1,.5,.3)); k.cyl((x-.54+.36*a+.07,1.34,z-.57+.38*b),(x-.54+.36*a+.07,1.40,z-.57+.38*b),.02,'steel')
    bench(L,-16.4,7.6,np.pi,2.8,stuff=4); L.prop('utility',-14.6,1.0,0,-np.pi/2,.055,(.4,1.1,.5)); L.prop('meter',-17,7.5,.87,0,.034); shelfrack(L,-18.6,.55,0,2.0)
    # coil store
    for i,(x,z) in enumerate(((-20.8,-7.2),(-19.4,-7.4),(-20.9,-5.6))): coil(L,x,z,1.9+.25*i,.34)
    for i in range(4): k.lathe([(.16,0),(.46,0),(.46,.05),(.24,.06),(.24,.40),(.46,.41),(.46,.46),(.16,.46)],'oak',(.8,.62,.42),28,(-15.6-.0*i,.0+.47*i,-7.4) if i<3 else (-16.9,0,-7.4)); k.cyl((-15.6 if i<3 else -16.9,.06+.47*(i if i<3 else 0),-7.4),(-15.6 if i<3 else -16.9,.40+.47*(i if i<3 else 0),-7.4),.40,'brass',COPPER,caps='')
    k.solid((-15.6,.7,-7.4),(.95,1.4,.95)); k.solid((-16.9,.3,-7.4),(.95,.5,.95)); shelfrack(L,-21.4,-2.2,np.pi/2,2.4); bench(L,-17.4,-.65,np.pi,2.6,stuff=4)
    # transformer cell
    for z in(-6.6,-1.4): 
        k.box((19.4,1.2,z),(2.4,1.9,1.5),'green',b=.04); [k.box((19.4-1.05+.21*i,1.15,z+s*.92),(.05,1.6,.32),'green',b=.01) for i in range(11) for s in(-1,1)]; k.box((19.4,.12,z),(2.6,.24,1.7),'iron',(.4,.4,.42)); k.solid((19.4,1.2,z),(2.7,2.4,2.2))
        for i in(-.7,0,.7): k.lathe([(.16,0),(.18,.05),(.10,.09),(.17,.13),(.09,.18),(.15,.23),(.08,.28),(.12,.33),(.05,.38),(.05,.50),(.001,.52)],'paint',(.5,.22,.12),20,(19.4+i,2.15,z)); cable(k,(19.4+i,2.6,z),(19.4+i,3.2,z-.6),.0,.03)
    L.prop('utility',14.6,-7.4,0,np.pi/2,.055,(.4,1.1,.5)); L.prop('portable' if False else 'generator',15.6,.2,0,0,.05,(.7,.6,.6)); drum(L,21.2,.6,OCHRE); bench(L,16.4,-7.7,0,2.4,stuff=3)
    # control room and the stores above
    with k.at(0,3.6,0):
        board(L,-21.6,-4.6,np.pi/2,5.0,2.2,.35,5); bench(L,-18.4,7.6,np.pi,3.0,stuff=3,vise=False,top='oak'); L.prop('radio',-18.0,7.7,.86,3,.034); L.prop('armchair',-17.4,5.8,0,.2,.034,(.8,1,.7)); L.prop('desklamp',-19.2,7.8,.86,3.0,.030); L.prop('grandclock',-21.6,1.6,.72,np.pi/2,.04,pitch=-1.5708); L.prop('bookshelf',-21.4,4.2,0,np.pi/2,.034,(.6,2.1,1.4)); L.prop('teapot',-17.2,7.6,.86,1,.034); L.lamp(-17.8,2.1,0,4.6+1.2,34,shade=WHITE); L.lamp(-17.8,2.1,-5,4.6+1.2,34,shade=WHITE); shelfrack(L,17.2,-8.05,0); shelfrack(L,19.6,-8.05,0); crate_stack(L,21.2,-4.4,2); crate_stack(L,21.3,-2.9,1); L.lamp(17.6,2.1,-3.4,5.8,30,shade=WHITE); plinth(L,16.4,-4.2); plinth(L,-19.6,-1.4); plinth(L,-16.2,2.6)
    L.prop('toolchest',10.4,7.8,0,np.pi,.048,(.85,.8,.5)); bench(L,4.4,7.7,np.pi,2.8,stuff=4); bench(L,-9.4,7.7,np.pi,2.4,stuff=3); L.prop('cart',2.0,3.4,0,.8,.036,(1.1,.85,.7)); L.prop('chalkboard',-12.6,.9,0,1.3,.045,(.5,1.6,.9)); L.prop('lpg',12.9,2.4,0,0,.05,(.42,.65,.42)); drum(L,12.8,-7.7,TEAL); drum(L,12.1,-7.8,OCHRE); L.prop('wallclock',0,-5.13,3.05,0,.05) if False else None
    L.part(-7.6,.95,-4.6,0); L.part(8.6,.95,4.6,0); L.part(12.4,.95,-1.6,0); L.part(-18.2,.95,2.8,1); L.part(-15.6,.95,5.6,1); L.part(-18.8,.95,-4.0,2); L.part(-16.0,.95,-2.4,2); L.part(16.4,.95,-3.9,3); L.part(20.9,.95,-4.0,3); [plinth(L,p[0],p[2]) for p in L.parts]
    L.part(16.4,4.55,-4.2,4); L.part(-19.6,4.55,-1.4,5); L.part(-16.2,4.55,2.6,5)
    L.spawn=[20.4,0,4.0,-np.pi/2]; L.birds=[[[12,3.4],[4.4,4.0],[4.4,-3.6],[12,-4]],[[-4.4,-3.6],[-12,-3.4],[-12,3.0],[-4.4,3.2]],[[-11,-6.6,3.6],[11,-6.6,3.6],[4,-6.2,3.6],[-5,-6.3,3.6]]]
    L.caps=[[4.4,0,0],[-4.4,0,0],[12.6,0,5],[-12.8,0,-6.6],[-17,0,4],[-20.4,0,-3.6],[18,0,-4],[0,3.6,-6],[-18,3.6,-3],[20.6,3.6,-6]]; L.notes=[[14.8,0,5.8],[10,3.6,-6],[-10.6,0,-4.6]]
    L.zones=[[-14,-8.4,14,8.4,0],[14,1.4,22,8.4,0],[-22,0,-14,8.4,1],[-22,-8.4,-14,0,2],[14,-8.4,22,1.4,3]]; L.bay=[-4.3,.24,5.9,0]; return L
def bay_at(L,x,z,yaw=0): bay(L,x,z,yaw)
def hall_wood(L,x0,x1,z0,z1,eave,ridge,step,tint=(.72,.6,.48)): # timber frame: posts, tie beams, rafters
    k=L.k; n=round((x1-x0)/step); zc=(z0+z1)/2; hw=(z1-z0)/2
    for i in range(n+1):
        x=x0+(x1-x0)*i/n; x=min(max(x,x0+.2),x1-.2)
        for s in(-1,1):
            z=zc+s*(hw-.16); k.box((x,eave/2,z),(.30,eave,.30),'beam',tint,b=.025); k.rod((x,eave-1.5,z),(x,eave,z-s*1.5),.18,'beam',tint,d=.16); k.rod((x,eave+.1,z+s*.2),(x,ridge-.1,zc),.20,'beam',tint,d=.26)
        k.box((x,eave+.12,zc),(.26,.32,hw*2),'beam',tint,b=.02); k.box((x,(eave+ridge)/2,zc),(.22,ridge-eave-.2,.22),'beam',tint,b=.02); [k.rod((x,eave+.3,zc+s*.1),(x,eave+(ridge-eave)*.55,zc+s*hw*.45),.14,'beam',tint,d=.12) for s in(-1,1)]
def l3(): # the Sail Loft, late on an autumn afternoon
    L=Level('loft',sun=dict(d=[-.80,.42,.42],c=[1,.66,.36],e=6.4),world=dict(z=[.34,.42,.62],h=[1.0,.78,.55],e=1.35)); k=L.k; X,Z=18,9; E,R=4.4,9.4; PT=(1.0,.94,.80); BT=(.74,.62,.50)
    k.box((0,-.1,0),(36.6,.2,18.6),'plank',(.80,.66,.50),b=0,turn=True); L.floors.append([-18.3,18.3,-9.3,9.3,0]); dd=(1.1,'oak',(.52,.36,.24))
    wall(L,-18.2,9.2,18.2,9.2,0,E,.4,'plaster',[(4+i*4.6,2.4,1.5,3.6,'winwood') for i in range(4)]+[(26,2.0,1.4,2.8,'winwood'),(32,2.0,1.4,2.8,'winwood')],tint=PT,dado=dd); wall(L,18.2,-9.2,-18.2,-9.2,0,E,.4,'plaster',[(4.6,2.0,1.4,2.8,'winwood'),(10.4,2.0,1.4,2.8,'winwood')]+[(18+i*4.6,2.4,1.5,3.6,'winwood') for i in range(4)],tint=PT,dado=dd)
    # west gable, nearly all glass
    wall(L,-18.2,-9.2,-18.2,9.2,0,E,.4,'plaster',[(3.6,3.0,0,3.4,'gate'),(9.2,4.6,.9,4.3,'winwood'),(14.6,3.6,.9,4.3,'winwood')],tint=PT,dado=dd); wall(L,18.2,9.2,18.2,-9.2,0,E,.4,'plaster',tint=PT,dado=dd)
    for s in(-1,1):
        q=[(-9.2,E),(9.2,E),(0,R+.3)]
        if s<0: # ring of boards round a tall gable window
            k.extrude([(-9.2,E),(-2.6,E),(-2.6,E+3.35)],(-18.1,0,0),(0,0,1),(0,1,0),.2,'plaster',PT) if False else None
            for a in(-1,1): k.extrude([(a*9.2,E),(a*3.0,E),(a*3.0,E+3.5)],(-18.3,0,0),(0,0,-1),(0,1,0),.2,'plaster',PT)
            k.extrude([(-3.0,E+3.5),(3.0,E+3.5),(0,R+.3)],(-18.3,0,0),(0,0,-1),(0,1,0),.2,'plaster',PT)
            with k.at(-18.2,0,0,np.pi/2): window(L,0,E+.15,6.0,3.3,.3,bars=(9,5),frame=(.5,.4,.3),wood=True)
        else: k.extrude(q,(18.1,0,0),(0,0,1),(0,1,0),.2,'plaster',PT)
    with k.at(-18.0,0,-5.6,np.pi/2): 
        for a in(-.76,.76): k.box((a,1.7,0),(1.48,3.4,.09),'weather',(.62,.72,.70),b=.01); [k.box((a,y,.06),(1.4,.16,.05),'beam',BT) for y in(.4,1.7,3.0)]; k.rod((a-.6,.5,.07),(a+.6,1.6,.07),.12,'beam',BT,d=.04)
        k.solid((0,1.7,0),(3.2,3.4,.4))
    hall_wood(L,-18,18,-9,9,E,R,4.5,BT)
    for s in(-1,1):
        a,b=A(-18.4,E+.02,s*9.5),A(-18.4,R+.35,0); q=b-a; Lq=A(36.8,0,0); sky=[(5,1.3),(14,1.3),(23,1.3)] # roof lights
        def pane(u0,u1,x0,x1,m,t,up=0): o=a+q*u0+A(x0,up,0); (k.quad(o,q*(u1-u0),A(x1-x0,0,0),m,t) if (s>0)==(up==0) else k.quad(o,A(x1-x0,0,0),q*(u1-u0),m,t))
        ed=[0]; [ed.extend([c-w,c+w]) for c,w in sky]; ed.append(36.8)
        for i in range(len(ed)-1):
            if i%2==0: pane(0,1,ed[i],ed[i+1],'weather',(.80,.66,.52)); pane(0,1,ed[i],ed[i+1],'slate',(1,1,1),.12)
            else:
                for u0,u1 in((0,.34),(.70,1)): pane(u0,u1,ed[i],ed[i+1],'weather',(.80,.66,.52)); pane(u0,u1,ed[i],ed[i+1],'slate',(1,1,1),.12)
                o=a+q*.34+A(ed[i],.06,0); w=ed[i+1]-ed[i]; L.g.quad(o,A(w,0,0),q*.36,'plaster',uvo=(i*3,s)); [k.rod(o+A(w*j/4,0,0),o+q*.36+A(w*j/4,0,0),.05,'oak',(.5,.4,.3)) for j in range(5)]; [k.rod(o+q*.36*j/3,o+q*.36*j/3+A(w,0,0),.05,'oak',(.5,.4,.3)) for j in range(4)]
        for u in(.2,.45,.72,.93): k.rod(a+q*u+A(0,-.14,0),a+q*u+A(36.8,-.14,0),.16,'beam',BT,d=.14)
        for i in range(28): x=.7+i*1.31; k.rod(a+q*.01+A(x,-.06,0),a+q*.99+A(x,-.06,0),.07,'beam',BT,d=.10) if not any(abs(x-c)<w-.1 for c,w in sky) else None
    # rooms beneath the loft at the east end
    wall(L,5.6,9,5.6,-9,0,3.3,.22,'plaster',[(3.0,2.52,0,2.72,'door'),(9.0,2.52,0,2.72,'door'),(15.0,2.52,0,2.72,'door')],tint=PT,dado=dd); wall(L,5.6,3,18,3,0,3.3,.2,'plaster',tint=PT); wall(L,5.6,-3,18,-3,0,3.3,.2,'plaster',tint=PT)
    L.door(5.6,6,-np.pi/2,'mirrors',1,'Light room'); L.door(5.6,0,-np.pi/2,'energy',1,'Drying room'); L.door(5.6,-6,-np.pi/2,'mirrors',2,'Rope walk')
    deck(L,5.45,18,-9,9,3.6,'plank',(.74,.6,.46),axis='x'); stairs(L,-.7+.0,-7.9,-np.pi/2,1.7,3.6,6.1) ; rail(L,[(5.5,3.6,9),(5.5,3.6,-6.75)],1.05,'oak',(.7,.5,.34)); L.door(5.5,-7.9,-np.pi/2,'energy',2,'Loft gate',w=1.9,h=2.2,y=3.6,kind='gate')
    wall(L,12,9,12,-9,3.6,5.9,.14,'oak',[(3.0,3.0,4.6,5.7,'winwood'),(8.0,2.42,3.6,5.85,'door'),(14,3.0,4.6,5.7,'winwood')],tint=(.62,.46,.32)); L.door(12,1.0,-np.pi/2,'mirrors',3,'Drawing office',w=2.1,h=2.05,y=3.6)
    # wind tunnel
    tx0,tx1=-12.6,-2.2; tz,ty=.9,1.95; oc=lambda r:[(r*math.cos(a+np.pi/8),r*math.sin(a+np.pi/8)) for a in np.arange(8)*np.pi/4]
    for (xa,xb,ra,rb) in((tx0,-11.0,1.95,1.45),(-11.0,-8.6,1.45,1.45),(-5.0,tx1,1.45,1.7)):
        for i in range(8):
            j=(i+1)%8; p=[A(xa,ty+oc(ra)[i][1],tz+oc(ra)[i][0]),A(xa,ty+oc(ra)[j][1],tz+oc(ra)[j][0]),A(xb,ty+oc(rb)[i][1],tz+oc(rb)[i][0]),A(xb,ty+oc(rb)[j][1],tz+oc(rb)[j][0])]; n=np.cross(p[1]-p[0],p[2]-p[0]); n/=np.linalg.norm(n); c=A((xa+xb)/2,ty,tz); sg=1 if n@((p[0]+p[3])/2-c)>0 else -1
            P=np.stack([np.stack([p[0],p[2]]),np.stack([p[1],p[3]])]); uv=np.array([[[0,0],[0,abs(xb-xa)]],[[ra*.76,0],[rb*.76,abs(xb-xa)]]]); k.grid(P,np.tile(n*sg,(2,2,1)),uv,'oak',(.86,.60,.36),(ra*.8,abs(xb-xa)),flip=sg<0); k.grid(P-n*sg*.05,np.tile(-n*sg,(2,2,1)),uv,'oak',(.86,.60,.36),(ra*.8,abs(xb-xa)),flip=sg>0)
        for xx,rr in((xa,ra),(xb,rb)): P=[A(xx,ty+y*1.02,tz+z*1.02) for z,y in oc(rr)]; [k.rod(P[i],P[(i+1)%8],.10,'oak',(.5,.34,.22),d=.10) for i in range(8)]
    for xx in(-12.2,-10.8,-8.8,-4.8,-2.5): [k.box((xx,.42,tz+s*.8),(.14,.84,.14),'beam',BT) for s in(-1,1)]; k.box((xx,.46,tz),(.14,.14,1.9),'beam',BT)
    L.g.quad((-8.6,1.0,tz+1.34),(3.6,0,0),(0,1.9,0),'plaster'); L.g.quad((-8.6,1.0,tz-1.34),(3.6,0,0),(0,1.9,0),'plaster'); [k.rod((-8.6,y,tz+s*1.34),(-5.0,y,tz+s*1.34),.07,'brass') for y in(1.0,2.9) for s in(-1,1)]; k.box((-6.8,.62,tz),(3.7,.10,2.7),'oak',(.5,.34,.22)); k.solid((-7.4,1.8,tz),(10.8,3.6,3.1))
    k.rod((-6.8,.65,tz),(-6.8,1.7,tz),.04,'steel'); k.extrude([(-.75,0),(-.55,.10),(-.2,.15),(.3,.10),(.8,0),(.3,-.03),(-.4,-.05)],(-6.8,1.85,tz-.75),(1,0,0),(0,1,0),1.5,'oak',(.95,.8,.6),smooth=True)
    f=Kit('fan'); f.cyl((0,0,-.18),(0,0,.12),.22,'brass',seg=28); f.lathe([(.22,0),(.18,.12),(.08,.22),(.001,.25)],'brass',(1,1,1),28,(0,0,.12),(0,0,1))
    for i in range(6): a=i*np.pi/3; f.R.append(rotm(0,0,a)); f.O.append(np.zeros(3)); f.R.append(f.R[-1]@rotm(.0,0,0)@np.array([[math.cos(.5),0,math.sin(.5)],[0,1,0],[-math.sin(.5),0,math.cos(.5)]])); f.O.append(np.zeros(3)); f.extrude([(-.10,.2),(.10,.2),(.24,.9),(.20,1.28),(-.14,1.28),(-.20,.9)],(0,0,-.02),(1,0,0),(0,1,0),.04,'oak',(.92,.62,.36)); f.R.pop();f.R.pop();f.O.pop();f.O.pop()
    L.dyn['fan']=f; L.anim.append(dict(part='fan',p=[tx1-.5,ty,tz],axis=[1,0,0],speed=5.0,yaw=1)); k.box((tx1+.4,ty,tz),(1.0,.5,.5),'paint',GREEN,b=.05); k.box((tx1+.4,.85,tz),(.5,1.7,.4),'paint',GREEN,b=.03); k.solid((tx1+.4,1,tz),(1.1,2.4,.6))
    # sails hung to dry, masts, ropes
    r=k.rng
    for (x,z,yw,w,h,y,c) in((-2.6,-3.6,.3,3.4,4.2,3.0,(1.0,.92,.74)),(2.6,4.6,-.2,3.2,4.0,3.2,(.78,.24,.14)),(-9.4,-5.2,.1,3.0,3.6,3.2,(1.0,.90,.72)),(2.0,-3.2,1.1,2.6,3.6,3.6,(.30,.42,.46))):
        nu,nv=13,15; G=np.zeros((nu,nv,3)); 
        for i in range(nu):
            for j in range(nv): u=i/(nu-1)-.5; v=j/(nv-1); G[i,j]=(u*w*(1-.42*v),v*h,.28*math.sin(v*np.pi)*math.cos(u*2.6)+.10*math.sin(u*13+v*3)*(1-v))
        du=np.gradient(G,axis=0); dv=np.gradient(G,axis=1); N=np.cross(du,dv); uv=np.stack([G[...,0],G[...,1]],-1)
        with k.at(x,y,z,yw): k.grid(G,N,uv,'canvas',c,(w,h)); k.grid(G-N/np.linalg.norm(N,axis=-1,keepdims=True)*.008,-N,uv,'canvas',c,(w,h),flip=True); k.rod((-w*.3,h+.04,0),(w*.3,h+.04,0),.07,'oak',(.8,.6,.4)); [cable(k,(q*w*.28,h+.05,0),(q*w*.28,h+1.2,0),0,.012,'canvas',(.8,.7,.5)) for q in(-1,1)]
    for i in range(6): k.cyl((-17.2+.0*i,.18+.0,8.4-.0),(-17.2,.18,8.4),.01) if False else None
    for i in range(5): k.cyl((-14+.1*i,.12+.2*(i//3),8.3-.23*(i%3)),(-5+.1*i,.12+.2*(i//3),8.3-.23*(i%3)),.10,'oak',(.95,.74,.5),r2=.06)
    k.solid((-9.5,.2,8.1),(9.6,.5,.9))
    for i,(x,z) in enumerate(((-15.6,-8.2),(-14.7,-8.3),(4.6,8.2),(-3.0,-8.4))): 
        for j in range(3): t=np.linspace(0,2*np.pi,25); k.tube(np.stack([x+.34*np.cos(t),.06+.10*j+0*t,z+.34*np.sin(t)],1),.055,'canvas',(.85,.68,.42),closed=True)
        k.solid((x,.2,z),(.8,.4,.8))
    bay(L,-13.0,5.4) ; bench(L,-6.4,-8.1,0,3.0,stuff=4,top='oak'); bench(L,-11.0,-8.1,0,2.6,stuff=4); bench(L,3.9,2.9,-np.pi/2,2.4,stuff=3); L.prop('spinning',-1.0,8.0,0,2.6,.045,(.7,.9,.9)); L.prop('chalkboard',-1.2,4.0,0,.5,.045,(.9,1.6,.6)); L.prop('toolchest',4.8,-3.9,0,-np.pi/2,.048,(.5,.8,.85)); L.prop('stool',-7.4,-6.9,0,1,.034,(.4,.5,.4)); L.prop('cart',-16.2,-2.0,0,.4,.036,(1.1,.85,.7)); crate_stack(L,-17.0,2.2,2); crate_stack(L,1.0,8.3,3); L.prop('suitcase',-15.4,-3.4,0,.6,.034); L.prop('lantern',-4.8,-8.0,.87,0,.034)
    for x,z in((-13,-3),(-13,5),(-4,5),(-2.2,-5.8)): L.lamp(x,3.6,z,E,42)
    # light room, drying room, rope walk
    bench(L,9,8.2,np.pi,3.0,stuff=3,top='oak'); shelfrack(L,17.4,6,-np.pi/2,2.6); L.lamp(11,2.6,6,3.3,30); L.prop('drawers',14.0,3.8,0,np.pi,.04,(1.5,1,.9)); [k.lathe([(.02,0),(.16,.02),(.17,.04),(.03,.06),(.025,1.1),(.05,1.14),(.05,1.2)],'brass',(1,1,1),20,(x,0,z)) for x,z in((12.4,8.2),(13.3,8.0))]; [k.lathe([(.001,-.05),(.14,-.03),(.19,0),(.14,.03),(.001,.05)],'steel',(1,1,1),28,(x,1.36,z),(.6,0,-.8)) for x,z in((12.4,8.2),(13.3,8.0))]
    for i in range(3): y=1.9+.0*i; k.rod((7.2,2.2,-1.8+1.6*i),(16.6,2.2,-1.8+1.6*i),.05,'oak',(.7,.5,.34)); [k.box((8.2+1.5*j,1.55,-1.8+1.6*i),(1.2,1.25,.03),'canvas',[(1,.92,.74),(.78,.24,.14),(.3,.42,.46)][(i+j)%3],b=.005) for j in range(5) if (i+j)%4!=1]
    L.prop('oldcrate',16.8,2.0,0,1.5,.055,(.5,.35,.9)); L.lamp(11,2.75,.8,3.3,30); shelfrack(L,17.4,-6,-np.pi/2,2.6); 
    for i in range(4): x=8.4+i*1.9; k.lathe([(.18,0),(.42,0),(.42,.05),(.2,.06),(.2,.62),(.42,.63),(.42,.68),(.18,.68)],'oak',(.85,.62,.4),24,(x,0,-8.2)); [k.tube(np.stack([x+.24*np.cos(t:=np.linspace(0,2*np.pi,21)),.12+.09*j+0*t,-8.2+.24*np.sin(t)],1),.045,'canvas',(.85,.68,.42),closed=True) for j in range(6)]; k.solid((x,.35,-8.2),(.85,.7,.85))
    L.lamp(11,2.6,-6,3.3,30); bench(L,14.6,-3.8,np.pi,2.4,stuff=3)
    with k.at(0,3.6,0):
        bench(L,8.8,8.3,np.pi,2.6,stuff=3); crate_stack(L,7.0,-3.6,1); crate_stack(L,11.0,-8.2,2,3); L.prop('spinning',10.6,5.6,0,2,.045,(.7,.9,.9)); L.prop('chalkboard',16.8,5.2,0,-1.9,.045,(.6,1.6,.9)); bench(L,17.2,-1.0,-np.pi/2,2.8,stuff=2,vise=False); L.prop('desklamp',17.2,-2.0,.86,-1.2,.03); L.prop('armchair',15.6,-1.0,0,1.5,.034,(.7,1,.8)); L.prop('bookshelf',14.0,-8.4,0,0,.034,(1.4,2.1,.6)); L.prop('woodship' if False else 'mantel',17.3,.0,.86,-1.5,.034); L.lamp(15,2.2,0,5.0,30); L.lamp(8.8,2.4,2,5.0,30); plinth(L,9.0,-1.2); plinth(L,14.6,4.0); plinth(L,14.4,-4.4)
    L.part(-15.6,.95,-.4,0); L.part(-.4,.95,-1.4,0); L.part(2.8,.95,7.2,0); L.part(9.4,.95,5.6,1); L.part(15.4,.95,6.4,1); L.part(9.0,.95,-1.0 if False else -2.2,2); L.part(15.2,.95,.0 if False else -2.2,2); L.part(10.0,.95,-5.6,3); L.part(15.4,.95,-6.6,3); [plinth(L,p[0],p[2]) for p in L.parts]
    L.part(9.0,4.55,-1.2,4); L.part(14.6,4.55,4.0,5); L.part(14.4,4.55,-4.4,5)
    L.spawn=[-16.4,0,-5.6,np.pi/2]; L.birds=[[[-15,-3],[-4,-3.4],[1.4,-1],[-3,-6]],[[-15,3.2],[-9,6.4],[1.6,3.4],[-1,6.2]],[[7.4,-6,3.6],[9.8,3,3.6],[7.2,6.6,3.6],[10.6,-2,3.6]]]
    L.caps=[[-14,0,-6.6],[-4,0,-6.2],[3.6,0,.4],[-2.4,0,6.8],[13,0,5],[12,0,0],[13,0,-5],[7.2,3.6,2],[16.6,3.6,-6.4]]; L.notes=[[-13.6,0,-6.4],[7.0,3.6,7.4],[1.8,0,-6.0]]
    L.zones=[[-18,-9,5.6,9,0],[5.6,3,18,9,1],[5.6,-3,18,3,2],[5.6,-9,18,-3,3]]; return L
def l4(): # the Boiler House, a winter dusk
    L=Level('boiler',sun=dict(d=[.55,.30,.78],c=[1,.52,.34],e=2.6),world=dict(z=[.20,.28,.46],h=[.62,.56,.66],e=1.1),lamps=(1,.62,.32)); k=L.k; X,Z0,Z1=17,-11,11; H=7.6; ST=(1.0,.95,.92); dd=(1.4,'paint',(.20,.17,.15))
    k.box((0,-.1,0),(34.6,.2,22.6),'stain',(1.0,.98,.95),b=0); L.floors.append([-17.3,17.3,-11.3,11.3,0]); k.box((0,.006,-1.4),(33,.014,1.0),'grate',b=0); [k.box((0,.008,-1.4+s*.52),(33,.018,.05),'steel',b=0) for s in(-1,1)]
    wall(L,-17.2,Z1+.2,17.2,Z1+.2,0,H,.5,'soot',[(3.2+i*5.6,2.6,4.5,7.0,'win') for i in range(6)],tint=ST,dado=dd); wall(L,17.2,-Z1-.2,-17.2,-Z1-.2,0,H,.5,'soot',[(3.2+i*5.6,2.6,4.6,7.0,'win') for i in range(6)],tint=ST,dado=dd)
    wall(L,-17.2,-11.2,-17.2,11.2,0,H,.5,'soot',[(12.4,3.2,0,3.4,'gate'),(6,2.6,2.0,6.2,'win'),(17.6,2.2,4.6,6.9,'win')],tint=ST,dado=dd); wall(L,17.2,11.2,17.2,-11.2,0,H,.5,'soot',[(11.6,2.6,1.6,6.2,'win'),(4.6,2.2,4.6,6.9,'win')],tint=ST,dado=dd)
    with k.at(-17.0,0,1.2,np.pi/2): k.box((0,1.7,-.06),(3.3,3.4,.12),'rust',b=.01); [k.box((a,1.7,.03),(.12,3.4,.07),'iron',(.5,.5,.52)) for a in(-1.55,0,1.55)]; [k.box((0,y,.03),(3.3,.12,.07),'iron',(.5,.5,.52)) for y in(.1,1.7,3.3)]; k.solid((0,1.7,0),(3.5,3.4,.4))
    for i in range(7): truss(k,(-16.8+i*5.6,H,-11),(-16.8+i*5.6,H,11),.6,12,rise=1.5,tint=BLACK)
    for s in(-1,1):
        a,b=A(-17.4,H+.65,s*11.4),A(-17.4,H+2.2,0); q=b-a; 
        def pane(u0,u1,x0,x1,m,t,up=0): o=a+q*u0+A(x0,up,0); (k.quad(o,q*(u1-u0),A(x1-x0,0,0),m,t) if (s>0)==(up==0) else k.quad(o,A(x1-x0,0,0),q*(u1-u0),m,t))
        pane(0,.62,0,34.8,'corr',(.55,.50,.46)); pane(0,.62,0,34.8,'slate',(1,1,1),.10); pane(.84,1,0,34.8,'corr',(.55,.50,.46)); pane(.84,1,0,34.8,'slate',(1,1,1),.10)
        for i in range(12): o=a+q*.62+A(i*2.9,.02,0); L.g.quad(o,A(2.85,0,0),q*.22,'plaster',uvo=(i*3,s)); k.rod(o,o+q*.22,.05,'paint',BLACK)
        for u in(.02,.3,.6,.86): k.rod(a+q*u+A(0,-.10,0),a+q*u+A(34.8,-.10,0),.12,'iron',(.4,.4,.42),d=.14)
        wall(L,-17.2,s*11.2,17.2,s*11.2,H,H+.75,.4,'soot',solid=False)
    for s in(-1,1): k.extrude([(-11.4,H),(11.4,H),(11.4,H+.65),(0,H+2.2),(-11.4,H+.65)],(s*17.2-(.12 if s>0 else -.12),0,0),(0,0,-1) if s<0 else (0,0,1),(0,1,0),.24,'soot',ST,den=.8)
    # three boilers and the firing floor
    for x in(-9.6,-3.2,3.2): boiler(L,x,-5.6,0,5.2,1.3)
    k.cyl((-16.0,5.9,-9.2),(8.6,5.9,-9.2),.34,'paint',(.75,.72,.66),seg=28); [k.lathe([(.36,-.05),(.38,0),(.36,.05)],'iron',(.4,.4,.42),28,(x,5.9,-9.2),(1,0,0)) for x in np.arange(-15,8.6,2.2)]; k.pipe([(8.6,5.9,-9.2),(12.4,5.9,-9.2),(12.4,.4,-9.2)],.22,'paint',(.75,.72,.66)); [k.pipe([(x,4.6,-7.42),(x,5.9,-7.42),(x,5.9,-9.0)],.13,'paint',CREAM) for x in(-9.6,-3.2,3.2)]
    deck(L,-16.9,12.6,-5.0,-3.6,3.7,'grate',(1.4,1.4,1.4),axis='x',th=.05,under=None); [k.ibeam((-16.9,3.55,z),(12.6,3.55,z),.10,.22,.012,'paint',DGREEN) for z in(-4.95,-3.65)]; rail(L,[(-16.8,3.7,-3.62),(12.6,3.7,-3.62)],1.0,'paint',OCHRE); [k.cyl((x,0,-3.7),(x,3.45,-3.7),.055,'paint',DGREEN) for x in(-16.2,-12.8,-6.4,0,6.4,12.4)]; [k.solid((x,1.7,-3.7),(.14,3.4,.14)) for x in(-12.8,-6.4,0,6.4)]
    # rooms along the south side with a deck above
    wall(L,-17,4.8,17,4.8,0,3.3,.3,'soot',[(5.6,2.52,0,2.72,'door'),(17.0,2.52,0,2.72,'door'),(28.6,2.52,0,2.72,'door'),(11,2.2,1.2,2.5,'win'),(23,2.2,1.2,2.5,'win')],tint=ST,dado=dd); wall(L,-6,4.8,-6,11,0,3.3,.25,'soot',tint=ST); wall(L,6,4.8,6,11,0,3.3,.25,'soot',tint=ST)
    L.door(-11.4,4.8,np.pi,'pipes',2,'Coal store'); L.door(0,4.8,np.pi,'pressure',1,'Pump room'); L.door(11.6,4.8,np.pi,'pipes',2,'Fitters shop')
    deck(L,-17,17,4.65,11,3.6,'chequer',(1,1,1),th=.05); rail(L,[(-17,3.6,4.72),(13.9,3.6,4.72)],1.0,'paint',OCHRE); rail(L,[(16.6,3.6,4.72),(17,3.6,4.72)],1.0,'paint',OCHRE); stairs(L,15.2,-1.45,np.pi,1.8,3.6,6.05); L.door(15.2,4.95,np.pi,'pressure',2,'Upper deck gate',w=2.0,h=2.2,y=3.6,kind='gate')
    wall(L,-7.6,6.6,-7.6,11,3.6,6.1,.14,'weather',[(2.2,2.0,4.6,5.7,'win')],tint=(.9,.8,.7)); wall(L,-17,6.6,-7.6,6.6,3.6,6.1,.14,'weather',[(2.4,2.4,4.6,5.7,'win'),(6.4,2.42,3.6,5.95,'door')],tint=(.9,.8,.7)); L.door(-10.6,6.6,np.pi,'pressure',3,"Engineer's cabin",w=2.1,h=2.2,y=3.6); k.box((-12.3,6.16,8.8),(9.6,.10,4.5),'corr',(.6,.58,.56),b=0)
    # pipework, gauges, pumps, coal
    for j,(y,r,m,t) in enumerate(((4.9,.12,'paint',RED),(5.3,.09,'brass',COPPER),(4.55,.07,'paint',(.12,.22,.34)))): k.pipe([(-16.8,y,3.9-.25*j),(13.2+.3*j,y,3.9-.25*j),(13.2+.3*j,y,-10.4),(13.2+.3*j,.3,-10.4)],r,m,t); [k.box((x,y+.24,3.9-.25*j),(.05,.5,.05),'iron',(.4,.4,.42)) for x in np.arange(-14,13,4.2)]
    [valve(k,(x,1.5,4.62),(0,0,-1),.17) for x in(-14.6,-3.0,3.0,14.4)]; [gauge(k,(x,2.1,4.64),(0,0,-1),.14) for x in(-14.6,-3.0,3.0,14.4)]; [k.pipe([(x,.0,4.55),(x,3.2,4.55)],.05,'brass',COPPER) for x in(-14.6,-3.0,3.0,14.4)]
    for x in(9.4,): 
        k.box((x,.2,-8.2),(2.6,.4,2.4),'conc',b=.02); k.cyl((x-.9,.95,-8.2),(x+.3,.95,-8.2),.42,'paint',GREEN,seg=32); k.lathe([(.44,0),(.5,.04),(.5,.12),(.3,.22),(.12,.26)],'paint',GREEN,32,(x+.3,.95,-8.2),(1,0,0)); k.cyl((x+.5,.95,-8.2),(x+.9,.95,-8.2),.05,'steel'); k.lathe([(.2,0),(.55,.05),(.62,.2),(.55,.35),(.2,.4)],'paint',RED,32,(x+.75,.95,-8.2),(1,0,0)); k.pipe([(x+.95,1.5,-8.2),(x+.95,3.0,-8.2),(x+.95,3.0,-10.6)],.14,'paint',RED); k.solid((x,.9,-8.2),(2.8,1.9,2.4)); gauge(k,(x-.3,1.42,-8.0),(0,.5,.86),.11)
    r=k.rng
    def coal(x,z,R,h,n=130,cx=1.,cz=1.):
        G=np.zeros((25,9,3)); 
        for i in range(25):
            for j in range(9): t=i/24*2*np.pi; q=j/8; G[i,j]=(x+R*cx*q*math.cos(t),h*(1-q**1.35)+.02,z+R*cz*q*math.sin(t))
        N=np.cross(np.gradient(G,axis=1),np.gradient(G,axis=0)); N[...,1]=np.abs(N[...,1])+.01; k.grid(G,N,G[...,[0,2]],'slate',(.5,.5,.52),(2*np.pi*R*.6,R),flip=True)
        for i in range(n): a=r.random()*6.28; q=r.random()**.6; s=.05+.09*r.random(); 
        for i in range(n):
            a=r.random()*6.28; q=min(1.12,r.random()**.6*1.12); s=.05+.10*r.random()
            with k.at(x+R*cx*q*math.cos(a),max(.02,h*(1-min(q,1)**1.35))+s*.2,z+R*cz*q*math.sin(a),r.random()*6,r.random()*6,r.random()*6): k.lathe([(.001,-.9*s),(.8*s,-.5*s),(s,.1*s),(.6*s,.75*s),(.001,.9*s)],'slate',(.55,.55,.58),6,smooth=False)
        k.solid((x,h*.35,z),(R*1.5*cx,h*.7,R*1.5*cz))
    for x in(-6.4,0.,6.5): coal(x,-4.4 if x else -4.5,.62,.42,40); L.prop('sledge' if x else 'broom',x+.8,-4.2,.0,x,.034) if False else None
    coal(-14.4,-8.6,1.7,1.3,220)
    bay(L,3.4,1.9); bench(L,16.4,-7.4,-np.pi/2,3.0,stuff=4); L.prop('toolchest',8.2,3.9,0,np.pi,.048,(.85,.8,.5)); crate_stack(L,-8.2,4.0,2); drum(L,-16.2,-3.0,RED); drum(L,-16.3,-2.2,BLUE); drum(L,6.6,4.1,OCHRE); L.prop('bucket',-12.2,-3.0,0,0,.034); L.prop('bucket',-11.7,-3.3,0,2,.034); L.prop('stool',-15.8,4.0,0,0,.034); L.prop('cart',10.2,1.6,0,1.2,.036,(.9,.85,.9)); L.prop('lpg',16.4,-10.2,0,0,.05,(.42,.65,.42)); L.prop('lpg',15.8,-10.4,0,0,.05,(.42,.65,.42))
    for x in(-12.8,-6.4,0,6.4): L.lamp(x,3.0,-1.2,H+.6,70,.26,shade=BLACK)
    L.lamp(12.8,3.2,-2.5,H+.6,60,.26,shade=BLACK); [L.bulk((x,2.95,4.64),(0,0,-1),26) for x in(-8.4,-13.6,8.4,3.4,-3.4)]
    # coal store, pump room, fitters shop
    coal(-13.8,9.0,1.6,1.2,160,1.3,.9); L.prop('sledge',-8.6,10.6,0,.4,.034,pitch=-1.35); shelfrack(L,-6.5,8.2,-np.pi/2,2.2); L.lamp(-11.5,2.6,7.6,3.3,34,shade=BLACK)
    for x in(-3.6,-.6,2.4): 
        k.box((x,.18,9.8),(1.6,.36,1.3),'conc',b=.02); k.cyl((x,.36,9.8),(x,.8,9.8),.36,'paint',GREEN,seg=28); k.lathe([(.36,.8),(.46,.86),(.46,.98),(.36,1.04),(.30,1.5),(.34,1.56),(.20,1.70),(.001,1.72)],'paint',GREEN,28,(x,0,9.8)); k.pipe([(x+.36,.65,9.8),(x+.95,.65,9.8),(x+.95,2.9,9.8),(x+.95,2.9,10.8)],.09,'brass',COPPER); gauge(k,(x,1.25,9.43),(0,0,-1),.11); valve(k,(x+.95,1.4,9.72),(0,0,-1),.13); k.solid((x,.9,9.8),(1.6,1.8,1.3))
    L.lamp(0,2.6,7.4,3.3,34,shade=BLACK); bench(L,-5.3,6.9,np.pi/2,2.4,stuff=3)
    bench(L,16.2,8.4,-np.pi/2,3.0,stuff=4); shelfrack(L,8.0,10.6,np.pi,2.2); shelfrack(L,10.6,10.6,np.pi,2.2); k.box((13.2,.45,9.8),(.9,.9,.6),'beam',b=.02); k.extrude([(-.30,0),(.30,0),(.18,.10),(.14,.20),(.34,.26),(.34,.34),(-.22,.34),(-.46,.30),(-.16,.20),(-.18,.10)],(13.2,.9,9.98),(1,0,0),(0,1,0),.34,'iron',IRON) if False else L.prop('oldcrate',13.2,9.8,0,0,.055,(.9,.35,.6)); L.lamp(11.6,2.6,7.6,3.3,34,shade=BLACK)
    with k.at(0,3.6,0):
        for x in(-4.6,-1.6,1.4): k.cyl((x,1.05,9.3),(x+2.1,1.05,9.3),.55,'paint',(.16,.22,.28),seg=32); [k.box((x+a,.28,9.3),(.14,.56,.9),'iron',(.4,.4,.42)) for a in(.4,1.7)]; k.solid((x+1.05,.8,9.3),(2.3,1.7,1.2)); gauge(k,(x+1.05,1.3,8.80),(0,.5,-.86),.12); k.pipe([(x+1.05,1.6,9.3),(x+1.05,2.6,9.3),(x+1.05,2.6,10.9)],.07,'brass',COPPER)
        crate_stack(L,7.4,10.0,2); crate_stack(L,9.4,10.2,1,3); drum(L,12.6,10.2,RED); bench(L,-15.8,8.8,np.pi/2,2.6,stuff=2,vise=False); L.prop('oillamp',-15.8,8.0,.86,0,.034); L.prop('armchair',-14.0,8.8,0,-1.4,.034,(.7,1,.8)); L.prop('bookshelf',-10.8,10.6,0,np.pi,.034,(1.4,2.1,.6)); L.prop('grandclock',-8.2,10.4,.72,-2.5,.04,pitch=-1.5708); L.prop('radio',-15.9,9.8,.86,1.2,.034); L.lamp(-12,2.1,8.6,2.5,28,shade=BLACK); [L.bulk((x,2.4,10.9),(0,0,-1),26) for x in(-3,4,12)]; plinth(L,5.0,7.0); plinth(L,-13.6,10.2); plinth(L,-9.2,8.2)
    L.part(-14.2,.95,2.6,0); L.part(12.2,.95,-5.8,0); L.part(7.2,.95,-6.0 if False else 0.2,0); L.part(-15.4,.95,6.6,1); L.part(-8.2,.95,9.6,1); L.part(-3.4,.95,7.2,2); L.part(4.8,.95,7.0,2); L.part(8.0,.95,6.6,3); L.part(14.2,.95,6.6,3); [plinth(L,p[0],p[2]) for p in L.parts]
    L.part(5.0,4.55,7.0,4); L.part(-13.6,4.55,10.2,5); L.part(-9.2,4.55,8.2,5)
    L.spawn=[-15.2,0,1.2,np.pi/2]; L.birds=[[[-14,-.4],[-5,-.6],[-5,2.8],[-13,3.0]],[[6.4,-1.4],[12.4,-1.2],[12.2,3.4],[6.4,3.2]],[[-3,6.2,3.6],[11,6.4,3.6],[11,8.4,3.6],[-4,7.6,3.6]]]
    L.caps=[[-9.6,0,-3.0],[-3.2,0,-2.8],[3.2,0,-3.0],[11,0,3.6],[-1,0,3.6],[-10,0,6.4],[0,0,8.4],[12,0,8.6],[9,3.6,6.6]]; L.notes=[[-12.6,0,1.4],[13.0,3.6,6.4],[-1.4,0,1.4]]
    L.zones=[[-17,-11,17,4.8,0],[-17,4.8,-6,11,1],[-6,4.8,6,11,2],[6,4.8,17,11,3]]; L.steam=[[-9.6,4.8,-7.4],[3.2,4.8,-7.4],[12.4,.6,-9.2],[-3.0,3.0,4.4]]; L.extra=dict(snow=1); return L
def l5(): # the Hangar, first light after the thaw
    L=Level('hangar',sun=dict(d=[-.90,.26,.30],c=[1,.62,.42],e=6.2),world=dict(z=[.30,.36,.62],h=[1.0,.72,.62],e=1.5),lamps=(1,.78,.52)); k=L.k; X=23; Z=14; Hh=11.5; ST=(.9,.92,.9)
    k.box((0,-.1,0),(46.8,.2,28.8),'worn',(.72,.72,.72),b=0); L.floors.append([-23.4,23.4,-14.4,14.4,0]); [k.box((x,.004,0),(.05,.012,28),'iron',(.4,.4,.42),b=0) for x in np.arange(-18,23,6)]; [k.box((-6,.003,s*7.6),(33,.010,.14),'paint',OCHRE,b=0) for s in(-1,1)]; k.box((-6,.003,0),(33,.010,.12),'paint',CREAM,b=0)
    arc=lambda t,r=0:(math.cos(t)*(Z+r)*-1,1.4+(Hh-1.4+r)*math.sin(t)); n=26; T=np.linspace(0,np.pi,n+1)
    # skin: corrugated sheets with a glazed strip along each shoulder
    for i in range(n):
        (z0,y0),(z1,y1)=arc(T[i]),arc(T[i+1]); L_=math.hypot(z1-z0,y1-y0); gl=i in(7,8,17,18)
        nr=A(0,-(y0+y1)/2+1.4,-(z0+z1)/2); nr/=np.linalg.norm(nr)
        for q in range(8):
            xa=-23.2+q*5.8
            if gl: L.g.quad((xa,y0,z0),(5.8,0,0),(0,y1-y0,z1-z0),'plaster',uvo=(q*5,i)); k.rod((xa,y0,z0),(xa,y1,z1),.07,'paint',DGREEN); k.rod((xa+2.9,y0,z0),(xa+2.9,y1,z1),.04,'paint',DGREEN)
        if not gl:
            u,v=A(46.4,0,0),A(0,y1-y0,z1-z0); f=np.cross(u,v); o=A(-23.2,y0,z0); (k.quad(o,v,u,'corr',ST) if f@nr<0 else k.quad(o,u,v,'corr',ST)); o2=o-nr*.06; (k.quad(o2,u,v,'corr',ST) if f@nr<0 else k.quad(o2,v,u,'corr',ST))
        if i%3==0: k.rod((-23.2,y0+nr[1]*.10,z0+nr[2]*.10),(23.2,y0+nr[1]*.10,z0+nr[2]*.10),.09,'paint',GREEN,d=.14)
    for s in(-1,1): wall(L,-23.2 if s>0 else 23.2,s*(Z+.02),23.2 if s>0 else -23.2,s*(Z+.02),0,1.6,.4,'conc',tint=(1.6,1.6,1.5)); k.solid((0,3,s*(Z+.1)),(46,6,.5))
    for q in range(9): # arched lattice ribs
        x=-23+q*5.75; P0=[A(x,y,z) for z,y in(arc(t,-.22) for t in T)]; P1=[A(x,y,z) for z,y in(arc(t,-1.0) for t in T)]
        for i in range(n): k.rod(P0[i],P0[i+1],.12,'paint',GREEN,d=.10); k.rod(P1[i],P1[i+1],.12,'paint',GREEN,d=.10); k.rod(P0[i],P1[i+1],.05,'paint',GREEN); k.rod(P1[i],P0[i],.05,'paint',GREEN)
        [k.box((x,.7,s*(Z-.55)),(.5,1.4,.9),'conc',(1.4,1.4,1.3),b=.02) for s in(-1,1)]; [k.solid((x,.8,s*(Z-.55)),(.6,1.6,1.1)) for s in(-1,1)]
    # west end: great doors, one half slid open to the sunrise
    hy=6.6; g=[(z,y) for z,y in(arc(t) for t in T) if y>=hy]; k.extrude([(-z,y) for z,y in g],(-23.1,0,0),(0,0,1) if False else (0,0,-1),(0,1,0),.2,'corr',ST) ; k.ibeam((-23.0,hy-.2,-13.6),(-23.0,hy-.2,13.6),.3,.5,.03,'paint',GREEN)
    def leaf(zc,w=4.6,x=-22.8):
        with k.at(x,0,zc,np.pi/2):
            k.box((0,hy/2,0),(w,hy-.1,.10),'green',b=.01); [k.box((a,hy/2,.08),(.14,hy-.1,.08),'paint',GREEN) for a in(-w/2+.08,0,w/2-.08)]; [k.box((0,y,.08),(w,.14,.08),'paint',GREEN) for y in(.12,2.2,4.3,hy-.15)]; [k.rod((-w/2+.1,y,.08),(-.05,y+2.0,.08),.09,'paint',GREEN,d=.05) for y in(.2,2.3,4.3)]; [k.rod((w/2-.1,y,.08),(.05,y+2.0,.08),.09,'paint',GREEN,d=.05) for y in(.2,2.3,4.3)]; k.solid((0,hy/2,0),(w,hy,.3))
    leaf(-11.2); leaf(-6.9,x=-22.55); leaf(11.2); leaf(9.6,x=-22.5); leaf(8.2,x=-22.2); k.solid((-23.3,2,1.2),(.3,4,12.4),tag='soft')
    # east end
    ge=[(z,y) for z,y in(arc(t) for t in T)]; k.extrude([(z,y) for z,y in ge]+[(Z,0),(-Z,0)] if ge[0][0]<ge[-1][0] else [(z,y) for z,y in ge],(23.3,0,0),(0,0,1),(0,1,0),.2,'conc',(1.5,1.5,1.4),den=.7); k.solid((23.2,4,0),(.5,8,29))
    wall(L,12,14,12,-14,0,3.3,.25,'plaster',[(4.6,2.52,0,2.72,'door'),(14,2.52,0,2.72,'door'),(23.4,2.52,0,2.72,'door'),(9.2,2.4,1.1,2.5,'win'),(18.8,2.4,1.1,2.5,'win')],tint=(.86,.90,.84),dado=(1.1,'paint',GREEN)); wall(L,12,4.7,23,4.7,0,3.3,.2,'plaster',tint=(.86,.90,.84)); wall(L,12,-4.7,23,-4.7,0,3.3,.2,'plaster',tint=(.86,.90,.84))
    L.door(12,9.4,-np.pi/2,'forces',1,'Fabric shop'); L.door(12,0,-np.pi/2,'balance',3,'Engine shop'); L.door(12,-9.4,-np.pi/2,'forces',2,'Propeller store')
    deck(L,11.85,23,-13.2,13.2,3.6,'plank',(.70,.58,.46),axis='x'); stairs(L,5.7,-11.9,-np.pi/2,1.8,3.6,6.1); rail(L,[(11.92,3.6,13.0),(11.92,3.6,-10.75)],1.05,'paint',OCHRE); L.door(11.95,-11.9,-np.pi/2,'magnets',3,'Mezzanine gate',w=1.9,h=2.2,y=3.6,kind='gate')
    wall(L,16.4,3.2,16.4,13.2,3.6,6.1,.14,'plank',[(2.4,2.2,4.6,5.7,'win'),(5.6,2.42,3.6,5.95,'door')],tint=(.62,.72,.62)) if False else wall(L,16.4,13.2,16.4,3.2,3.6,6.1,.14,'plank',[(2.4,2.2,4.6,5.7,'win'),(6.2,2.42,3.6,5.95,'door')],tint=(.62,.72,.62)); wall(L,16.4,3.2,23,3.2,3.6,6.1,.14,'plank',[(3.2,2.6,4.6,5.7,'win')],tint=(.62,.72,.62)); L.door(16.4,7.0,-np.pi/2,'forces',3,'Chief designer',w=2.1,h=2.2,y=3.6); k.box((19.8,6.16,8.2),(7,.1,10.2),'corr',ST,b=0)
    # a half built airship frame and a glider hang overhead
    ax=[]; cx,cy,cz=-4.5,7.4,-1.2; 
    for q in range(9): 
        u=q/8; R=2.05*math.sin(np.pi*min(max(u*.94+.03,0),1))**.62; xx=cx-7+14*u; t=np.linspace(0,2*np.pi,17); k.tube(np.stack([0*t+xx,cy+R*np.sin(t),cz+R*np.cos(t)],1),.045,'oak',(.95,.72,.46),closed=True); ax.append((xx,R)); [cable(k,(xx,cy+R,cz),(xx,10.6,cz),0,.012,'steel',(1,1,1)) for _ in [0] if q in(2,6)]
    for a in np.arange(8)*np.pi/4: k.tube([(xx,cy+R*math.sin(a),cz+R*math.cos(a)) for xx,R in ax],.035,'oak',(.95,.72,.46))
    for a0 in(0,1,2,3,4): # silver skin on the top half of the nose
        G=np.array([[(xx,cy+(R+.05)*math.sin(a),cz+(R+.05)*math.cos(a)) for a in np.linspace(.2+a0*.55,.2+(a0+1)*.55,5)] for xx,R in ax[:4+a0%3]]); N=G-np.array([[(xx,cy,cz)]*5 for xx,R in ax[:4+a0%3]]); k.grid(G,N,G[...,[0,1]],'canvas',(1.3,1.32,1.36),(3,1),flip=False); k.grid(G-N*.004,-N,G[...,[0,1]],'canvas',(1.3,1.32,1.36),(3,1),flip=True)
    for i,(x,z) in enumerate(((-16.6,-9.6),(-6.6,10.6),(6.2,10.8))): # engine stands
        [k.rod((x+a,0,z+b),(x+a*.6,.95,z+b*.6),.07,'paint',OCHRE) for a in(-.6,.6) for b in(-.5,.5)]; k.box((x,.95,z),(.9,.08,.8),'paint',OCHRE); k.cyl((x,1.45,z-.25),(x,1.45,z+.35),.26,'iron',IRON,seg=28)
        for c in range(7): a=c*2*np.pi/7; d=A(math.cos(a),math.sin(a),0); [k.cyl(A(x,1.45,z)+d*(.24+.05*j),A(x,1.45,z)+d*(.265+.05*j),.12,'steel' if j%2 else 'iron',(1,1,1) if j%2 else IRON,seg=16) for j in range(7)]; k.cyl(A(x,1.45,z)+d*.6,A(x,1.45,z)+d*.68,.09,'brass',COPPER,seg=14); k.pipe([A(x,1.45,z)+d*.62+A(0,0,-.10),A(x,1.45,z)+d*.62+A(0,0,-.34),A(x,1.45,z)+d*.2+A(0,0,-.34)],.028,'brass',COPPER,flanges=False)
        k.cyl((x,1.45,z+.35),(x,1.45,z+.62),.05,'steel'); k.solid((x,1.1,z),(1.4,2.2,1.3))
    for x,z,h in((-13.4,3.2,2.6),(1.6,-6.8,2.2)): # work stands
        with k.at(x,0,z,.3):
            [k.rod((a,0,b),(a,h,b),.05,'paint',OCHRE) for a in(-.8,.8) for b in(-.5,.5)]; k.box((0,h,0),(1.7,.05,1.1),'chequer',b=.005); [k.rod((-.8,y,.5),(.8,y,.5),.03,'steel') for y in np.arange(.3,h,.32)]; rail(L,[(-.8,h,-.5),(.8,h,-.5)],.8,'paint',OCHRE,toe=False,solid=False); [k.rod((s*.8,.1,-.5),(s*.8,h-.1,.5),.03,'paint',OCHRE) for s in(-1,1)]; k.solid((0,h/2,0),(1.8,h,1.2))
    bay(L,-6.4,-9.4+.0); L.bay[2]=-9.4
    for x in(-17,-9,-1,7): [L.lamp(x,6.0,z,Hh-1.2,90,.34,shade=GREEN) for z in(-5.6,5.6)]
    bench(L,-13.6,12.6,np.pi,3.0,stuff=4); bench(L,-1.2,12.7,np.pi,3.0,stuff=4); L.prop('toolchest',2.2,12.8,0,np.pi,.048,(.85,.8,.5)); crate_stack(L,-19.8,-12.2,3); crate_stack(L,-18.6,-12.4,2,4); crate_stack(L,9.8,12.0,3,2); drum(L,10.8,-2.6,RED); drum(L,10.9,-3.4,BLUE); drum(L,-20.6,12.0,OCHRE); drum(L,-19.8,12.3,RED); L.prop('generator',.6,-12.4,0,0,.055,(1,.7,.7)); L.prop('cart',-10.2,6.2,0,.3,.036,(1.1,.85,.7)); L.prop('chalkboard',10.6,2.9,0,-1.2,.045,(.6,1.6,.9)); L.prop('lpg',4.2,12.9,0,0,.05,(.42,.65,.42)); [L.prop('tyre',8.6,-12.6 if False else 12.8,.18*i,i,.045) for i in range(3)]; k.solid((8.6,.3,12.8),(.7,.6,.7))
    for x,z in((13.0,2.9),(-11.0,-13.2)): L.prop('jerrycan',x if x<12 else 11.2,z,0,.3,.034)
    # fabric shop, engine shop, propeller store
    bench(L,17.0,9.4,0,4.4,1.5,stuff=3,vise=False,top='oak'); [k.cyl((13.4+.0*i,.0+.0,12.6-.4*i),(13.4,1.9-.1*i,12.6-.4*i),.13,'canvas',[(1,.92,.74),(.78,.24,.14),(.3,.42,.46)][i%3]) for i in range(3)]; shelfrack(L,22.4,9,-np.pi/2,2.6); L.lamp(17,2.6,9.4,3.3,34); L.lamp(17,2.6,0,3.3,34); L.lamp(17,2.6,-9.4,3.3,34); k.solid((13.4,.9,12.2),(.4,1.8,1.2))
    bench(L,22.3,0,-np.pi/2,3.2,stuff=4); shelfrack(L,14.6,4.2,np.pi,2.2); shelfrack(L,17.4,4.2,np.pi,2.2); drum(L,13.0,-4.0,RED); L.prop('drill',22.2,1,.87,0,.034); lathe_m(L,17.2,-3.7,np.pi,GREEN)
    for i in range(5): 
        with k.at(14.4+1.75*i,1.65,-13.0,0): k.extrude([(-.05,-1.4),(.10,-1.35),(.15,-.7),(.06,-.12),(.06,.12),(.05,.7),(-.05,1.35),(-.12,1.4),(-.17,.7),(-.06,.12),(-.06,-.12),(-.12,-.7)],(0,0,0),(1,0,0),(0,1,0),.07,'oak',[(.9,.55,.3),(1,.75,.5),(.7,.4,.24)][i%3]); k.cyl((0,0,-.02),(0,0,.10),.12,'brass',seg=20)
    k.solid((17.9,1.2,-13.0),(9,2.4,.5)); bench(L,15.4,-5.6,np.pi,2.6,stuff=3); shelfrack(L,22.4,-9,-np.pi/2,2.4)
    with k.at(0,3.6,0):
        crate_stack(L,21.8,-10.4,2); crate_stack(L,20.4,-11.4,1); shelfrack(L,22.4,-4,-np.pi/2,2.4); bench(L,22.2,-.4,-np.pi/2,2.6,stuff=3); L.prop('chalkboard',17.4,.6,0,-.7,.045,(.9,1.6,.6)); bench(L,22.2,8,-np.pi/2,3.0,stuff=2,vise=False); L.prop('desklamp',22.2,9.0,.86,-1.2,.03); L.prop('armchair',20.6,8.0,0,1.5,.034,(.7,1,.8)); L.prop('bookshelf',19.2,12.6,0,np.pi,.034,(1.4,2.1,.6)); L.prop('mantel',22.2,7,.86,-1.5,.034); L.lamp(19.6,2.1,8,2.5,30); L.lamp(17,3.4,-5,6.6,40); plinth(L,18.4,-7.6); plinth(L,18.0,11.0); plinth(L,18.2,4.6)
    L.part(-19.4,.95,6.4,0); L.part(3.6,.95,2.4,0); L.part(8.4,.95,-7.0,0); L.part(13.6,.95,7.2,1); L.part(20.4,.95,5.9,1); L.part(14.2,.95,2.4 if False else -1.8,2); L.part(20.4,.95,-3.4,2); L.part(14.0,.95,-10.8,3); L.part(20.4,.95,-7.0,3); [plinth(L,p[0],p[2]) for p in L.parts]
    L.part(18.4,4.55,-7.6,4); L.part(18.0,4.55,11.0,5); L.part(18.2,4.55,4.6,5)
    L.spawn=[-20.6,0,1.0,np.pi/2]; L.birds=[[[-17,-3.5],[-1,-3.2],[4,-9.5],[-12,-5.4]],[[-15,8.8],[-1,8.6],[8,4.6],[-8,2.6]],[[13.6,-10,3.6],[14,10,3.6],[15,1,3.6],[20,-2,3.6]]]
    L.caps=[[-12,0,0],[-2,0,6.6],[6,0,-2],[-18,0,-6.4],[9,0,8],[17,0,7],[18,0,1],[17,0,-8],[14,3.6,4]]; L.notes=[[-17.4,0,2.6],[13.4,3.6,-9.6],[-3.2,0,-6.8]]; L.zones=[[-23,-14,12,14,0],[12,4.7,23,14,1],[12,-4.7,23,4.7,2],[12,-14,23,-4.7,3]]; L.__dict__['ptop']=11.; L.pstep=[1.6,1.6,1.6]; L.extra=dict(wet=.35); return L
LEVELS=dict(hall=l1,wind=l2,loft=l3,boiler=l4,hangar=l5)
