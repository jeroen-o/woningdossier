/* Rechtermuisknop: een geselecteerd adres op een willekeurige pagina in PandWise openen. */
var api=(typeof browser!=='undefined'&&browser.runtime)?browser:chrome;
function maakMenu(){
  api.contextMenus.removeAll(function(){
    api.contextMenus.create({id:'pandwise-adres',title:'Check "%s" met PandWise',contexts:['selection']});
  });
}
api.runtime.onInstalled.addListener(maakMenu);
if(api.runtime.onStartup) api.runtime.onStartup.addListener(maakMenu);
api.contextMenus.onClicked.addListener(function(info){
  if(info.menuItemId!=='pandwise-adres'||!info.selectionText) return;
  var q=info.selectionText.replace(/\s+/g,' ').trim().slice(0,200);
  if(!q) return;
  api.tabs.create({url:'https://pandwise.nl/#q='+encodeURIComponent(q)});
});
