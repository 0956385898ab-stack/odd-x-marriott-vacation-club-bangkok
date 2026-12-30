// Keep game subscriptions independent of the retired chat UI.
window.memberChanged=(was,id)=>{if(was!==id)window.pullWorld?.(true)}
window.receiveLive=type=>{if(type==='world'||type==='ready')window.pullWorld?.()}
