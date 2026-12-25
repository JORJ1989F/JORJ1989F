import asyncio,sys
from playwright.async_api import async_playwright
JS='''()=>{const g=__g,T={},F=new g.camera.constructor();const m=g.camera.projectionMatrix.clone().multiply(g.camera.matrixWorldInverse);const E=m.elements;let tot=0,sh=0,calls=0;g.scene.traverseVisible(o=>{if(!o.isMesh)return;const G=o.geometry;const n=(G.index?G.index.count:G.attributes.position.count)/3*(o.isInstancedMesh?o.count:(G.instanceCount&&isFinite(G.instanceCount)?G.instanceCount:1));
let vis=true;if(o.frustumCulled){const s=(o.boundingSphere||(G.boundingSphere||(G.computeBoundingSphere(),G.boundingSphere))).clone();if(!o.isInstancedMesh)s.applyMatrix4(o.matrixWorld);const c=s.center,r=s.radius;for(const[k,sg]of[[0,1],[0,-1],[1,1],[1,-1]]){const a=E[3]+sg*E[k],b=E[7]+sg*E[4+k],d=E[11]+sg*E[8+k],w=E[15]+sg*E[12+k],l=Math.hypot(a,b,d);if((a*c.x+b*c.y+d*c.z+w)/l<-r)vis=false}}
if(!vis)return;calls++;const mt=o.material,k=(mt.customProgramCacheKey?mt.customProgramCacheKey():mt.type).slice(0,14)+(o.castShadow?' S':'')+' '+Math.round((G.index?G.index.count:0)/3);T[k]=(T[k]||0)+n;tot+=n;if(o.castShadow)sh+=n});return [calls,Math.round(tot),Math.round(sh),Object.entries(T).sort((a,b)=>b[1]-a[1]).slice(0,22).map(([k,v])=>k+'='+Math.round(v/1000)+'k').join(' | ')]}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); 
        for u in sys.argv[1:]:
            pg=await b.new_page(viewport=dict(width=160,height=90)); pg.on('pageerror',lambda e:print('ERR',str(e)[:900])); pg.on('console',lambda m:print('>',m.text[:900]) if m.type=='error' else None); await pg.goto('http://localhost:5173/dev/scene.html?'+u)
            try: await pg.wait_for_function("document.title==='ready'",timeout=240000); print(u,await pg.evaluate(JS))
            except Exception as e: print(u,str(e)[:200])
            await pg.close()
        await b.close()
asyncio.run(main())
