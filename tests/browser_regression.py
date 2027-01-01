"""Browser regression. Install playwright + Chromium, then run this script.
Uses the real distributed card with synthetic HA states.
"""
import os
import json
import re
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
with sync_playwright() as p:
    browser=p.chromium.launch(channel=os.environ.get("PLAYWRIGHT_CHANNEL"))
    page=browser.new_page(viewport={'width':375,'height':812},has_touch=True,is_mobile=True,ignore_https_errors=True)
    page.on('pageerror',lambda e:print('PAGE ERROR:',e))
    external = []
    def local_only(route):
        if route.request.url.startswith(base + '/'):
            route.continue_()
        else:
            external.append(route.request.url)
            route.abort()
    page.route('**/*', local_only)
    page.goto(base)
    page.evaluate("document.head.insertAdjacentHTML('beforeend','<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">')")
    page.add_script_tag(url=base+'/chores4kids-card.js',type='module')
    page.wait_for_function("customElements.get('chores4kids-card') !== undefined",timeout=60000)
    page.evaluate('''() => {
      const c=document.createElement('chores4kids-card'); c.setConfig({mode:'kid',child:'Test'});
      const tasks=[{id:'task',icon:'mdi:broom',title:'A very long task title that must wrap safely on a small phone',points:5,status:'awaiting_approval',
        bonus_enabled:true,bonus_title:'A follow-up task with a very long description on mobile',bonus_points:2}];
      c.hass={user:{id:'admin',is_admin:true},states:{'sensor.child':{entity_id:'sensor.child',state:'5',attributes:{child_id:'child',slug:'test',name:'Test',tasks}}},language:'en',callService:async()=>{}};
      document.body.replaceChildren(c);
    }''')
    bonus=page.locator('chores4kids-card .bonus-subtask');bonus.wait_for()
    for width in (320,375,700,1024):
        page.set_viewport_size({'width':width,'height':812})
        page.wait_for_timeout(50)
        result=page.evaluate('''() => {
          const root=document.querySelector('chores4kids-card').shadowRoot;
          return ['.task','.bonus-subtask','.bonus-subtask-actions button'].map(sel=>{
            const el=root.querySelector(sel),r=el.getBoundingClientRect();
            return {sel,left:r.left,right:r.right,overflow:el.scrollWidth-el.clientWidth};
          });
        }''')
        for r in result:
            assert r['left']>=0 and r['right']<=width and r['overflow']<=1,(width,result)
        print('PASS: child task/bonus/actions fit viewport',width)
        if width==375: page.screenshot(path=str(ROOT/'tests/chores-mobile-fixed.png'))
    page.evaluate("""() => { const c=document.querySelector('chores4kids-card'); c.setConfig({mode:'admin'}); c.requestUpdate(); }""")
    weekly=page.locator('chores4kids-card label').filter(has_text='Weekly task').first.locator('input')
    weekly.check()
    weekday=page.locator('chores4kids-card select.weekly-day')
    assert weekday.input_value()=='0'
    assert weekday.locator('option').count()==7
    weekday.select_option('4')
    assert page.locator('chores4kids-card').evaluate('c=>c._weeklyDay')==4
    weekly.uncheck()
    print('PASS: weekly tasks default to Monday and allow a different weekday')
    toggle=page.locator('chores4kids-card label').filter(has_text='Enable bonus task').first
    toggle.wait_for()
    toggle.locator('input').check()
    assert page.locator('chores4kids-card input[placeholder="Bonus task title"]').first.is_visible()
    print('PASS: bundled card exposes working bonus controls in parent form')
    assert page.evaluate("""() => {
        const card = document.querySelector('chores4kids-card');
        card._openCustomIconModal();
        return card._availableIcons.includes('mdi:toothbrush');
    }""")
    page.evaluate("""() => {
        const c = document.querySelector('chores4kids-card');
        c._customIconModalOpen = false;
        c.hass = {...c.hass, user:{id:'parent', is_admin:false}, states:{...c.hass.states,
            'sensor.chores4kids_ui':{attributes:{parent_users:['parent']}}}};
    }""")
    page.get_by_text('Shared settings', exact=True).evaluate('s => s.click()')
    page.locator('chores4kids-card-editor #c4k-unit-name').wait_for()
    assert page.locator('chores4kids-card-editor #card-language').count() == 0
    page.evaluate("""() => {
        const c = document.querySelector('chores4kids-card');
        c.hass = {...c.hass, states:{}};
    }""")
    page.get_by_text('This card requires parent access.').wait_for()
    assert page.locator('chores4kids-card-editor').count() == 0
    # Chore order: parents drag a handle; children get no handle.
    page.set_viewport_size({'width':375,'height':812})
    page.evaluate('''() => {
      const c=document.createElement('chores4kids-card'); c.setConfig({mode:'kid',child:'Test'});
      window.calls=[]; window.failOrder=false;
      window.tasks=['A','B','C','D','E','F','G','H','I','J','K','L'].map(id=>({id,order_key:id==='C'?'B':id,title:id,points:1,status:'assigned'}));
      tasks.push({id:'done',order_key:'done',title:'done',points:1,status:'approved'});
      window.setHass=(admin,list=tasks)=>{ c.hass={user:{id:'u',is_admin:admin},language:'en',
        states:{'sensor.child':{entity_id:'sensor.child',state:'5',attributes:{child_id:'child',slug:'test',name:'Test',tasks:list}}},
        callService:async(d,s,data)=>{ calls.push([s,data]); if(failOrder) throw Error('offline'); }}; };
      setHass(true); document.body.replaceChildren(c);
    }''')
    card=page.locator('chores4kids-card')
    titles=lambda:page.locator('chores4kids-card .task .title').all_text_contents()
    handles=page.locator('chores4kids-card .task-handle'); handles.first.wait_for()
    assert handles.count()==12  # not the finished chore
    cdp=page.context.new_cdp_session(page)
    def centre(i):
        b=handles.nth(i).bounding_box(); return b['x']+b['width']/2,b['y']+b['height']/2
    def touch(kind,x=0,y=0):
        cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if kind in('touchEnd','touchCancel') else [{'x':x,'y':y}]})
    def drag(a,b,end='touchEnd',during=None):
        x,y=centre(a); tx,ty=centre(b); touch('touchStart',x,y)
        for n in range(1,9): touch('touchMove',x+(tx-x)*n/8,y+(ty-y)*n/8)
        if during: during()
        touch(end); page.wait_for_timeout(50)
    # A state update that arrives mid-drag must not disturb it.
    drag(0,2,during=lambda:page.evaluate('setHass(true)'))
    assert titles()[:4]==['B','C','A','D'],titles()
    assert page.evaluate('calls')==[['reorder_child_tasks',{'child_id':'child','order':list('BCADEFGHIJKL')}]],page.evaluate('calls')
    page.evaluate("calls.length=0; tasks.splice(0,3,tasks[1],tasks[2],tasks[0]); setHass(true)")
    page.wait_for_timeout(1700)
    assert titles()[:4]==['B','C','A','D']
    # Moving one copy of a chore decides the place that its copies share.
    drag(0,2)
    assert page.evaluate('calls[0][1].order')==list('ABDEFGHIJKL'),page.evaluate('calls')
    page.wait_for_timeout(1700); page.evaluate('calls.length=0')
    before=titles()
    drag(3,1,end='touchCancel')
    assert titles()==before and page.evaluate('calls.length')==0
    page.evaluate('failOrder=true'); drag(3,1)
    assert titles()==before and page.evaluate('calls.length')==1
    page.evaluate('failOrder=false; calls.length=0')
    # Holding near the bottom edge scrolls to chores that are out of view.
    x,y=centre(0); box=page.locator('chores4kids-card .child-tasks-scroll').bounding_box()
    touch('touchStart',x,y); touch('touchMove',x,box['y']+box['height']-10); page.wait_for_timeout(2500); touch('touchEnd')
    page.wait_for_timeout(50)
    assert titles()[-2:]==['B','done'],titles()
    assert card.evaluate("c=>[...c.shadowRoot.querySelectorAll('.chore-occurrence')].every(e=>!e.style.transform&&!e.matches('.dragging,.drop-target'))")
    page.wait_for_timeout(1700); page.evaluate('calls.length=0')
    handles.nth(3).focus(); page.keyboard.press('ArrowUp'); page.wait_for_timeout(50)
    assert titles()[2:4]==['D','A'],titles()
    assert card.evaluate("c=>c.shadowRoot.activeElement.dataset.taskId")=='D'
    # Mouse drag across columns.
    page.wait_for_timeout(1700); page.evaluate('calls.length=0'); page.set_viewport_size({'width':1100,'height':812}); page.wait_for_timeout(50)
    (x,y),(tx,ty)=centre(0),centre(1); assert abs(y-ty)<2 and tx>x
    page.mouse.move(x,y); page.mouse.down(); page.mouse.move(tx,ty,steps=5)
    if os.environ.get('DRAG_SHOT'): page.screenshot(path=os.environ['DRAG_SHOT'])
    page.mouse.up(); page.wait_for_timeout(50)
    assert titles()[:2]==['C','B'],titles()
    page.evaluate('setHass(false)'); page.wait_for_timeout(50)
    assert handles.count()==0
    print('PASS: parents can reorder chores by touch, mouse and keyboard; children cannot')
    # Chores with the confirmation option ask the child first.
    page.set_viewport_size({'width':375,'height':812})
    page.evaluate('''() => {
      const c=document.createElement('chores4kids-card'); c.setConfig({mode:'kid',child:'Test'});
      window.calls=[];
      window.show=(...tasks)=>{ c.hass={user:{id:'u',is_admin:false},language:'en',
        states:{'sensor.child':{entity_id:'sensor.child',state:'5',attributes:{child_id:'child',slug:'test',name:'Test',
          tasks:tasks.map(t=>({id:'t',title:'Feed the dog',points:1,status:'assigned',confirm_done:true,...t}))}}},
        callService:async(d,s,data)=>{ calls.push([s,data.task_id,data.status]); }}; };
      show({quick_complete:true}); document.body.replaceChildren(c);
    }''')
    dialog=page.get_by_role('alertdialog'); yes=page.get_by_role('button',name='Yes, it’s done'); no=page.get_by_role('button',name='Not yet')
    calls=lambda:page.evaluate('calls.splice(0)')
    def ask(name='Task done'):
        page.get_by_role('button',name=name).click(); dialog.wait_for()
    ask(); assert dialog.get_by_text('Feed the dog').is_visible()
    yes.click(); assert dialog.is_visible() and calls()==[]  # double tap
    if os.environ.get('CONFIRM_SHOT'): page.screenshot(path=os.environ['CONFIRM_SHOT'])
    no.click(); dialog.wait_for(state='hidden'); assert calls()==[]
    ask(); page.keyboard.press('Escape'); dialog.wait_for(state='hidden'); assert calls()==[]
    ask(); page.wait_for_timeout(550); page.mouse.click(5,5); dialog.wait_for(state='hidden'); assert calls()==[]
    ask(); page.wait_for_timeout(550); yes.click(); dialog.wait_for(state='hidden')
    assert calls()==[['set_task_status','t','awaiting_approval']]
    # Starting a chore needs no confirmation, but completing it does.
    page.evaluate("show({})"); page.get_by_role('button',name='Start task').click(); page.wait_for_timeout(50)
    assert dialog.count()==0 and calls()==[['set_task_status','t','in_progress']]
    page.evaluate("show({status:'in_progress'})"); ask('Complete task'); assert calls()==[]
    # It closes if the chore is finished elsewhere while the question is open.
    page.evaluate("show({status:'approved'})"); dialog.wait_for(state='hidden')
    page.evaluate("show({status:'assigned'})"); page.wait_for_timeout(50)
    assert dialog.count()==0
    # Their bonus tasks ask too.
    page.evaluate("show({status:'approved',bonus_enabled:true,bonus_title:'Brush the dog',bonus_points:1})")
    page.get_by_role('button',name='Start task').click(); ask('Complete bonus')
    assert dialog.get_by_text('Brush the dog').is_visible() and calls()==[]
    page.wait_for_timeout(550); yes.click(); dialog.wait_for(state='hidden')
    assert calls()==[['complete_bonus_task','t',None]]
    # Without the option, a chore completes in one tap even if it skips approval.
    page.evaluate("show({quick_complete:true,confirm_done:false,skip_approval:true})"); page.get_by_role('button',name='Task done').click(); page.wait_for_timeout(50)
    assert dialog.count()==0 and calls()==[['set_task_status','t','awaiting_approval']]
    # Parents set the option when creating or editing a chore.
    page.evaluate('''() => {
      const c=document.querySelector('chores4kids-card'); c.setConfig({mode:'admin'});
      window.saved=[]; const template={id:'tpl',title:'Tidy',points:1,status:'assigned',confirm_done:true,repeat_days:[],categories:[]};
      c.hass={user:{id:'u',is_admin:true},language:'en',callService:async(d,s,data)=>{ saved.push([s,data]); },
        states:{'sensor.chores4kids_tasks':{entity_id:'sensor.chores4kids_tasks',attributes:{tasks:[template],categories:[]}}}};
    }''')
    option=page.get_by_label('Ask the child to confirm when done').first; option.wait_for(); assert not option.is_checked()
    option.check()
    page.evaluate("async()=>{const c=document.querySelector('chores4kids-card'); c._taskTitle='New'; c._taskPoints='1'; await c._createTask();}")
    assert page.evaluate("saved.find(([s])=>s==='add_task')[1].confirm_done") is True
    page.wait_for_timeout(50); assert not option.is_checked()
    page.evaluate("()=>{const c=document.querySelector('chores4kids-card'); c._editTask(c._store.allTasks[0]);}"); page.wait_for_timeout(50)
    assert option.is_checked()
    option.uncheck(); page.evaluate("async()=>document.querySelector('chores4kids-card')._saveEditedTask()")
    assert page.evaluate("saved.find(([s])=>s==='update_task')[1].confirm_done") is False
    print('PASS: parents can have a child confirm that a chore is done')
    # The custom icon page follows the language, and its icons can be added and edited.
    page.evaluate('''() => {
      localStorage.clear(); window.calls=[]; window.icons={}; window.dialogs=[];
      window.confirm=m=>{dialogs.push(m);return true}; window.alert=m=>dialogs.push(m);
      const c=document.createElement('chores4kids-card'); c.setConfig({mode:'admin'});
      window.setLang=(language)=>{ c.hass={user:{id:'u',is_admin:true},language,
        states:{'sensor.chores4kids_ui':{entity_id:'sensor.chores4kids_ui',attributes:{task_icons:{...icons}}}},
        callService:async(d,s,data,target,notify,wantsResponse)=>{ calls.push([s,data.icon_id||null,data.label||null]);
          if(window.failIcon) throw Error('offline');
          const id='/local/chores4kids/icons/'+'a'.repeat(64)+'.png';
          if(s==='upload_task_icon') icons[id]=data.label;
          if(s==='rename_task_icon') icons[data.icon_id]=data.label;
          if(s==='delete_task_icon') delete icons[data.icon_id];
          setLang(language); return wantsResponse?{response:{icon_id:id}}:undefined; }}; };
      c.style.setProperty('--primary-color','#0878ae');
      document.body.replaceChildren(c); setLang('en-NZ'); window.c=c;
    }''')
    modal=page.locator('chores4kids-card .overlay.open .modal')
    page.evaluate("c._iconModalOpen=true"); modal.get_by_role('button',name='Custom').click()
    modal.get_by_role('heading',name='Choose custom icon').wait_for()
    text=modal.inner_text()
    assert 'Showing 200 of' in text and not re.search('[æøåÆØÅ]|Viser|Ikon ',text),text
    page.evaluate("setLang('da')"); modal.get_by_role('heading',name='Vælg tilpasset ikon').wait_for(); page.evaluate("setLang('en-NZ')")
    name=modal.get_by_label('Name your icon'); save=modal.get_by_role('button',name='Save',exact=True)
    icon_calls=lambda:page.evaluate('calls.splice(0)')
    saved=lambda:page.evaluate("JSON.parse(localStorage.getItem('c4k_custom_icons')||'[]')")
    # Save a built-in icon, which is then used for the task.
    modal.get_by_label('Search icon').fill('zzzz'); modal.get_by_text('No icons found for “zzzz”').wait_for()
    modal.get_by_label('Search icon').fill('food-drumstick'); modal.get_by_title('mdi:food-drumstick',exact=True).click()
    assert name.input_value()=='Food Drumstick'; name.fill('Dinner'); save.click(); modal.wait_for(state='hidden')
    assert saved()==[{'id':'mdi:food-drumstick','label':'Dinner'}] and page.evaluate('c._taskIcon')=='mdi:food-drumstick'
    # Rename it and choose another picture. The task form follows and the page stays open.
    page.evaluate('c._openCustomIconModal()'); modal.get_by_role('button',name='Edit: Dinner').click(); name.fill('Scraps')
    modal.get_by_label('Search icon').fill('mdi:egg'); modal.get_by_title('mdi:egg',exact=True).click()
    selected=modal.get_by_title('mdi:egg',exact=True)
    assert selected.get_attribute('aria-pressed')=='true'
    expect(selected).to_have_css("background-color", "rgb(8, 120, 174)")
    assert name.input_value()=='Scraps'; save.click(); modal.get_by_role('button',name='Edit: Scraps').wait_for()
    assert saved()==[{'id':'mdi:egg','label':'Scraps'}] and page.evaluate('c._taskIcon')=='mdi:egg' and icon_calls()==[]
    # Swapping to an already saved picture must preserve both labels.
    page.evaluate("c._storeCustomIcons([...c._customIcons,{id:'mdi:cat',label:'Cat'}])")
    original=saved()
    modal.get_by_role('button',name='Edit: Scraps').click()
    modal.get_by_label('Search icon').fill('mdi:cat'); modal.get_by_title('mdi:cat',exact=True).click()
    save.click()
    assert saved()==original and page.evaluate('dialogs.splice(0)[0]').startswith('This icon is already saved')
    assert name.input_value()=='Scraps' and page.evaluate('c._taskIcon')=='mdi:egg'
    modal.get_by_role('button',name='Delete: Cat').click()
    # Upload, name and use an image.
    svg=b'<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="red"/></svg>'
    upload=lambda:modal.locator('input[type=file]').set_input_files({'name':'scan 001.svg','mimeType':'image/svg+xml','buffer':svg})
    upload(); name.wait_for(); assert name.input_value()=='scan 001'
    if os.environ.get('ICON_SHOT'): page.screenshot(path=os.environ['ICON_SHOT'])
    name.fill('Chicken scraps'); save.click(); modal.wait_for(state='hidden')
    image='/local/chores4kids/icons/'+'a'*64+'.png'
    assert icon_calls()==[['upload_task_icon',None,'scan 001'],['rename_task_icon',image,'Chicken scraps']]
    assert page.evaluate('c._taskIcon')==image
    # A failed rename keeps the name that was typed.
    page.evaluate('c._openCustomIconModal()'); modal.get_by_role('button',name='Edit: Chicken scraps').click(); name.fill('Hens')
    page.evaluate('window.failIcon=true'); save.click(); page.wait_for_timeout(50)
    assert name.input_value()=='Hens' and page.evaluate('dialogs.splice(0)')==['Could not save the icon']
    page.evaluate('window.failIcon=false'); save.click(); modal.get_by_role('button',name='Edit: Hens').wait_for()
    modal.get_by_role('button',name='Delete: Hens').click(); modal.get_by_role('button',name='Edit: Hens').wait_for(state='detached')
    assert page.evaluate('dialogs.splice(0)')==['Delete “Hens”?'] and icon_calls()[-1]==['delete_task_icon',image,None]
    modal.get_by_role('button',name='Delete: Scraps').click(); page.wait_for_timeout(50); assert saved()==[]
    assert image not in page.evaluate("JSON.parse(localStorage.getItem('c4k_icn_recent'))")
    # Stale history on another device must also hide removed uploads.
    page.evaluate("()=>{c._closeCustomIconModal(); c._iconRecents=[c._taskIcon]; c._iconModalOpen=true;}")
    modal.get_by_role('button',name='Custom').wait_for()
    assert modal.locator('img[src="'+image+'"]').count()==0 and image not in modal.inner_text()
    print('PASS: custom icons can be uploaded and edited, in the card language')
    # Editing a repeating chore assigns today's copy only to children who have none.
    assigned=page.evaluate('''async() => {
      const c=document.createElement('chores4kids-card'); c.setConfig({mode:'admin'});
      const now=new Date(), old=new Date(now-3*864e5), days=[0,1,2,3,4,5,6];
      const template={id:'tpl',title:'Scraps',points:1,status:'assigned',schedule_mode:'repeat',repeat_days:days,
        repeat_child_ids:['approved','awaiting','todo','yesterday','none'],categories:[]};
      const copy=(child,status,created=now)=>({id:child+'1',title:'Scraps',points:1,assigned_to:child,status,
        repeat_template_id:'tpl',created:created.toISOString(),categories:[]});
      const calls=[];
      c.hass={user:{id:'u',is_admin:true},language:'en',callService:async(d,s,data)=>{ if(s==='assign_task') calls.push(data.child_id); },
        states:{'sensor.chores4kids_tasks':{entity_id:'sensor.chores4kids_tasks',attributes:{categories:[],tasks:[template,
          copy('approved','approved'),copy('awaiting','awaiting_approval'),copy('todo','assigned'),copy('yesterday','approved',old)]}}}};
      document.body.replaceChildren(c); await c.updateComplete;
      c._editTask(c._store.allTasks[0]); await c._saveEditedTask(); return calls;
    }''')
    assert assigned==['yesterday','none'],assigned
    print('PASS: editing a repeating chore does not assign it again once finished')
    # A parent can undo a chore that was approved without them.
    page.set_viewport_size({'width':1280,'height':900})
    page.evaluate('''() => {
      const c=document.createElement('chores4kids-card'); c.setConfig({mode:'admin',admin_sections:['assigned','finished']});
      window.c=c; window.undone=[]; window.asked=[]; window.answer=false; window.failUndo=false;
      window.confirm=m=>{ asked.push(m); return answer; }; window.alert=m=>asked.push(m);
      const now=new Date().toISOString();
      const task=(id,status)=>({id,title:id,points:2,status,assigned_to:'izzy',assigned_to_name:'Izzy',skip_approval:true,created:now,categories:[]});
      c.hass={user:{id:'u',is_admin:true},language:'en',
        callService:async(d,s,data)=>{ if(s==='undo_approval'){ undone.push(data.task_id); if(failUndo) throw Error('offline'); } },
        states:{'sensor.chores4kids_tasks':{entity_id:'sensor.chores4kids_tasks',attributes:{categories:[],tasks:[task('Scraps','approved'),task('Dishes','assigned')]}}}};
      document.body.replaceChildren(c);
    }''')
    page.locator('chores4kids-card').get_by_text('Scraps').first.wait_for(state='attached')
    page.evaluate("()=>c.shadowRoot.querySelectorAll('details').forEach(d=>d.open=true)")
    undo=page.locator('chores4kids-card').get_by_role('button',name='Undo',exact=True)
    undo.first.wait_for()
    assert page.locator('chores4kids-card tr').filter(has_text='Dishes').get_by_role('button',name='Undo',exact=True).count()==0
    if os.environ.get('UNDO_SHOT'): page.screenshot(path=os.environ['UNDO_SHOT'])
    undo.first.click(); assert page.evaluate('undone')==[]
    assert page.evaluate('asked.splice(0)')[0].startswith('Undo “Scraps” for Izzy?')
    page.evaluate('answer=true'); undo.first.click(); page.wait_for_timeout(50)
    assert page.evaluate('undone')==['Scraps']
    page.evaluate('asked.length=0; failUndo=true'); undo.first.click(); page.wait_for_timeout(50)
    assert page.evaluate('asked')[-1]=='Could not undo the chore' and undo.first.is_enabled()
    print('PASS: parents can undo an approved chore')
    assert not external, external
    browser.close()
server.shutdown()
