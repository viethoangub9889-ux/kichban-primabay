/* Khách Ads: nhận thông báo và mở app khi bấm. Không lưu dữ liệu khách trên máy.
   Thông báo đến không kèm nội dung; máy tự hỏi app nội dung mới nhất của đúng người dùng máy này. */
const U=new URL(location.href).searchParams.get('u')||'';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{
  let d={};
  try{if(e.data)d=e.data.json()}catch(x){}
  if(!d.title&&U){try{const s=await self.registration.pushManager.getSubscription();
    if(s)d=await (await fetch(U,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({a:'tin',ep:s.endpoint})})).json()}catch(x){}}
  return self.registration.showNotification(d.title||'Khách Ads',{body:d.body||'Có cập nhật khách mới. Mở app để xem.',tag:'ka-'+(d.id||Date.now()),icon:'icon-192.png',badge:'icon-192.png'});
})()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();const url=self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.startsWith(url)&&'focus' in c)return c.focus()}return self.clients.openWindow(url)}));
});
